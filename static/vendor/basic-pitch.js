(()=>{var mH=Object.create;var Qx=Object.defineProperty;var fH=Object.getOwnPropertyDescriptor;var dH=Object.getOwnPropertyNames;var hH=Object.getPrototypeOf,gH=Object.prototype.hasOwnProperty;var d=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(o){throw e=[o],o}};var Fr=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Vt=(r,t)=>{for(var e in t)Qx(r,e,{get:t[e],enumerable:!0})},xH=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of dH(t))!gH.call(r,n)&&n!==e&&Qx(r,n,{get:()=>t[n],enumerable:!(o=fH(t,n))||o.enumerable});return r};var Jx=(r,t,e)=>(e=r!=null?mH(hH(r)):{},xH(t||!r||!r.__esModule?Qx(e,"default",{value:r,enumerable:!0}):e,r));function _r(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}var jn,Oo,ty=d(()=>{jn=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},Oo=class{refCount(t){return _r("refCount")}incRef(t){return _r("incRef")}timerAvailable(){return!0}time(t){return _r("time")}read(t){return _r("read")}readSync(t){return _r("readSync")}readToGPU(t,e){return _r("readToGPU")}numDataIds(){return _r("numDataIds")}disposeData(t,e){return _r("disposeData")}write(t,e,o){return _r("write")}move(t,e,o,n,s){return _r("move")}memory(){return _r("memory")}floatPrecision(){return _r("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return _r("dispose")}}});function MS(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Nf(r,t,e)}function yH(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,Nf(r,e,o),Nf(t,e,o)}function Tl(r,t,e){return Math.max(r,Math.min(t,e))}function bH(r){return r%2===0?r:r+1}function Nf(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function CH(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function TH(r,t){let e=Math.random();return t*e+(1-e)*r}function wH(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function R(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Jt(r,t,e=""){R(br(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function Or(r){R(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function fo(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||ke(r)&&!e)for(let o=0;o<r.length;++o)fo(r[o],t,e);else t.push(r);return t}function Pt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function SH(r){return r.length===0}function br(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function cn(r){return r%1===0}function IH(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function NH(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function vH(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return MS(t),t}function ba(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function kH(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}o(i,p)};i()})}function EH(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Yn(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),R(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),R(r.every(o=>cn(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function ey(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Yn(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function ry(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function oy(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function ny(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function sy(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function $H(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function ke(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function vf(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function ay(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function ho(r){return typeof r=="string"||r instanceof String}function BS(r){return typeof r=="boolean"}function VS(r){return typeof r=="number"}function wl(r){return Array.isArray(r)?wl(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":VS(r)?"float32":ho(r)?"string":BS(r)?"bool":"float32"}function Po(r){return!!(r&&r.constructor&&r.call&&r.apply)}function Sl(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Lo(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function GS(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((p,l)=>p*l)*(o?2:1);for(let p=0;p<s;p++)n[p]=GS(r+p*i,a,e,o)}return n}function ya(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return GS(0,r,t,e)}function qc(r,t){let e=Il(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Il(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function RH(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return ya(r,new Float32Array(e));if(t==="int32")return ya(r,new Int32Array(e));if(t==="bool")return ya(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Kc(r){r.forEach(t=>{R(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function AH(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function DH(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Xc(r){return r&&r.then&&typeof r.then=="function"}var Ca=d(()=>{});function _H(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(OH(t,o[0],o[1]),o.join("="))),t}function OH(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function PH(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function P(){return kf}function WS(r){kf=r}var zS,Nl,kf,He=d(()=>{Ca();zS="tfjsflags",Nl=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=_H,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(P().getBool("IS_TEST")||P().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];P().getBool("IS_TEST")||P().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Xc(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);zS in t&&t[zS].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=PH(n,s)})}};kf=null});function py(){if(iy==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");iy=r}return iy}function LH(){let r=py();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function jc(r,t){let e=LH();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var iy,Ef=d(()=>{});var Ta,Zn,Qn,un,wa,vl,kl,Sa,Ia,Jn,ts,es,rs,os,Na,Yc,va,Zc,ka,Ea,$a,MH,Ra,mn,ns,ss,Aa,Da,Fa,_a,Oa,Pa,La,Qc,Ma,Ba,as,Va,Ga,za,Wa,Ua,Ha,qa,Ka,Xa,ja,$f,Rf,is,Ya,Za,Jc,Qa,ps,Ja,ti,ls,El,ei,ri,cs,us,oi,ni,si,ms,fs,fn,ai,ii,ds,hs,gs,pi,xs,ys,li,ci,bs,Cs,Ts,ws,BH,VH,GH,$l,tu,Rl,Ss,ui,eu,mi,ru,fi,di,Al,Is,hi,gi,xi,Ns,Dl,vs,yi,bi,Ci,Ti,wi,Si,Ii,zH,Ni,vi,ki,Ei,$i,Ri,Ai,ks,Es,Di,Fi,ou,_i,nu,$s,Oi,Rs,As,Pi,Li,Mi,Ds,Bi,Vi,Fs,_s,Os,Ps,Ls,Fl,Gi,zi,Wi,Ui,Hi,qi,Ki,Xi,Ms,su,ji,Yi,Zi,Qi,Ji,tp,Bs,dn,ep,rp,hn,op,np,sp,WH,ap,Vs,_l,ip,Gs,zs,Ws,X=d(()=>{Ta="Abs",Zn="Acos",Qn="Acosh",un="Add",wa="AddN",vl="All",kl="Any",Sa="ArgMax",Ia="ArgMin",Jn="Asin",ts="Asinh",es="Atan",rs="Atanh",os="Atan2",Na="AvgPool",Yc="AvgPoolGrad",va="AvgPool3D",Zc="AvgPool3DGrad",ka="BatchMatMul",Ea="BatchToSpaceND",$a="Bincount",MH="BroadcastTo",Ra="BroadcastArgs",mn="Cast",ns="Ceil",ss="ClipByValue",Aa="Complex",Da="ComplexAbs",Fa="Concat",_a="Conv2D",Oa="Conv2DBackpropFilter",Pa="Conv2DBackpropInput",La="Conv3D",Qc="Conv3DBackpropFilterV2",Ma="Conv3DBackpropInputV2",Ba="Cos",as="Cosh",Va="Cumprod",Ga="Cumsum",za="CropAndResize",Wa="DenseBincount",Ua="DepthToSpace",Ha="DepthwiseConv2dNative",qa="DepthwiseConv2dNativeBackpropFilter",Ka="DepthwiseConv2dNativeBackpropInput",Xa="Diag",ja="Dilation2D",$f="Dilation2DBackpropInput",Rf="Dilation2DBackpropFilter",is="RealDiv",Ya="Einsum",Za="Elu",Jc="EluGrad",Qa="Erf",ps="Equal",Ja="Exp",ti="ExpandDims",ls="Expm1",El="FFT",ei="Fill",ri="FlipLeftRight",cs="Floor",us="FloorDiv",oi="FusedBatchNorm",ni="GatherV2",si="GatherNd",ms="Greater",fs="GreaterEqual",fn="Identity",ai="IFFT",ii="Imag",ds="IsFinite",hs="IsInf",gs="IsNan",pi="LeakyRelu",xs="Less",ys="LessEqual",li="LinSpace",ci="Log",bs="Log1p",Cs="LogicalAnd",Ts="LogicalNot",ws="LogicalOr",BH="LogicalXor",VH="LogSoftmax",GH="LowerBound",$l="LRN",tu="LRNGrad",Rl="Max",Ss="Maximum",ui="MaxPool",eu="MaxPoolGrad",mi="MaxPool3D",ru="MaxPool3DGrad",fi="MaxPoolWithArgmax",di="Mean",Al="Min",Is="Minimum",hi="MirrorPad",gi="Mod",xi="Multinomial",Ns="Multiply",Dl="Neg",vs="NotEqual",yi="NonMaxSuppressionV3",bi="NonMaxSuppressionV4",Ci="NonMaxSuppressionV5",Ti="OnesLike",wi="OneHot",Si="Pack",Ii="PadV2",zH="Pool",Ni="Pow",vi="Prelu",ki="Prod",Ei="RaggedGather",$i="RaggedTensorToTensor",Ri="Range",Ai="Real",ks="Reciprocal",Es="Relu",Di="Reshape",Fi="ResizeNearestNeighbor",ou="ResizeNearestNeighborGrad",_i="ResizeBilinear",nu="ResizeBilinearGrad",$s="Relu6",Oi="Reverse",Rs="Round",As="Rsqrt",Pi="ScatterNd",Li="SearchSorted",Mi="Select",Ds="Selu",Bi="Slice",Vi="Sin",Fs="Sinh",_s="Sign",Os="Sigmoid",Ps="Softplus",Ls="Sqrt",Fl="Sum",Gi="SpaceToBatchND",zi="SplitV",Wi="Softmax",Ui="SparseFillEmptyRows",Hi="SparseReshape",qi="SparseSegmentMean",Ki="SparseSegmentSum",Xi="SparseToDense",Ms="SquaredDifference",su="Square",ji="StridedSlice",Yi="StringNGrams",Zi="StringSplit",Qi="StringToHashBucketFast",Ji="Sub",tp="Tan",Bs="Tanh",dn="Tile",ep="TopK",rp="Transform",hn="Transpose",op="Unique",np="Unpack",sp="UnsortedSegmentSum",WH="UpperBound",ap="ZerosLike",Vs="Step",_l="FromPixels",ip="RotateWithOffset",Gs="_FusedMatMul",zs="FusedConv2D",Ws="FusedDepthwiseConv2D"});function Mo(...r){P().getBool("IS_TEST")||P().getBool("PROD")||console.warn(...r)}function UH(...r){P().getBool("IS_TEST")||P().getBool("PROD")||console.log(...r)}var Af=d(()=>{He();});function Pl(r,t){let e=ly(r,t);return Ol.get(e)}function Df(r){return au.get(r)}function iu(r){let t=Ol.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function Ll(r){let{kernelName:t,backendName:e}=r,o=ly(t,e);Ol.has(o)&&Mo(`The kernel '${t}' for backend '${e}' is already registered`),Ol.set(o,r)}function HH(r){let{kernelName:t}=r;au.has(t)&&P().getBool("DEBUG")&&Mo(`Overriding the gradient for '${t}'`),au.set(t,r)}function qH(r,t){let e=ly(r,t);if(!Ol.has(e))throw new Error(`The kernel '${r}' for backend '${t}' is not registered`);Ol.delete(e)}function KH(r){if(!au.has(r))throw new Error(`The gradient '${r}' for backend is not registered`);au.delete(r)}function XH(r,t){iu(r).forEach(o=>{let n=Object.assign({},o,{backendName:t});Ll(n)})}function ly(r,t){return`${t}_${r}`}var Ol,au,Ff=d(()=>{He();Ef();Af();Ol=jc("kernelRegistry",()=>new Map),au=jc("gradRegistry",()=>new Map)});var eI=Fr((fnt,tI)=>{tI.exports=pe;var Ur=null;try{Ur=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function pe(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}pe.prototype.__isLong__;Object.defineProperty(pe.prototype,"__isLong__",{value:!0});function Tr(r){return(r&&r.__isLong__)===!0}pe.isLong=Tr;var HS={},qS={};function lp(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=qS[r],o)?o:(e=le(r,(r|0)<0?-1:0,!0),n&&(qS[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=HS[r],o)?o:(e=le(r,r<0?-1:0,!1),n&&(HS[r]=e),e))}pe.fromInt=lp;function Hr(r,t){if(isNaN(r))return t?pp:qr;if(t){if(r<0)return pp;if(r>=YS)return JS}else{if(r<=-XS)return Cr;if(r+1>=XS)return QS}return r<0?Hr(-r,t).neg():le(r%Bl|0,r/Bl|0,t)}pe.fromNumber=Hr;function le(r,t,e){return new pe(r,t,e)}pe.fromBits=le;var _f=Math.pow;function uy(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return qr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return uy(r.substring(1),t,e).neg();for(var n=Hr(_f(e,8)),s=qr,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+i),e);if(i<8){var l=Hr(_f(e,i));s=s.mul(l).add(Hr(p))}else s=s.mul(n),s=s.add(Hr(p))}return s.unsigned=t,s}pe.fromString=uy;function go(r,t){return typeof r=="number"?Hr(r,t):typeof r=="string"?uy(r,t):le(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}pe.fromValue=go;var KS=65536,jH=1<<24,Bl=KS*KS,YS=Bl*Bl,XS=YS/2,jS=lp(jH),qr=lp(0);pe.ZERO=qr;var pp=lp(0,!0);pe.UZERO=pp;var Ml=lp(1);pe.ONE=Ml;var ZS=lp(1,!0);pe.UONE=ZS;var cy=lp(-1);pe.NEG_ONE=cy;var QS=le(-1,2147483647,!1);pe.MAX_VALUE=QS;var JS=le(-1,-1,!0);pe.MAX_UNSIGNED_VALUE=JS;var Cr=le(0,-2147483648,!1);pe.MIN_VALUE=Cr;var pt=pe.prototype;pt.toInt=function(){return this.unsigned?this.low>>>0:this.low};pt.toNumber=function(){return this.unsigned?(this.high>>>0)*Bl+(this.low>>>0):this.high*Bl+(this.low>>>0)};pt.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Cr)){var e=Hr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Hr(_f(t,6),this.unsigned),a=this,i="";;){var p=a.div(s),l=a.sub(p.mul(s)).toInt()>>>0,c=l.toString(t);if(a=p,a.isZero())return c+i;for(;c.length<6;)c="0"+c;i=""+c+i}};pt.getHighBits=function(){return this.high};pt.getHighBitsUnsigned=function(){return this.high>>>0};pt.getLowBits=function(){return this.low};pt.getLowBitsUnsigned=function(){return this.low>>>0};pt.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Cr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};pt.isZero=function(){return this.high===0&&this.low===0};pt.eqz=pt.isZero;pt.isNegative=function(){return!this.unsigned&&this.high<0};pt.isPositive=function(){return this.unsigned||this.high>=0};pt.isOdd=function(){return(this.low&1)===1};pt.isEven=function(){return(this.low&1)===0};pt.equals=function(t){return Tr(t)||(t=go(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};pt.eq=pt.equals;pt.notEquals=function(t){return!this.eq(t)};pt.neq=pt.notEquals;pt.ne=pt.notEquals;pt.lessThan=function(t){return this.comp(t)<0};pt.lt=pt.lessThan;pt.lessThanOrEqual=function(t){return this.comp(t)<=0};pt.lte=pt.lessThanOrEqual;pt.le=pt.lessThanOrEqual;pt.greaterThan=function(t){return this.comp(t)>0};pt.gt=pt.greaterThan;pt.greaterThanOrEqual=function(t){return this.comp(t)>=0};pt.gte=pt.greaterThanOrEqual;pt.ge=pt.greaterThanOrEqual;pt.compare=function(t){if(Tr(t)||(t=go(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};pt.comp=pt.compare;pt.negate=function(){return!this.unsigned&&this.eq(Cr)?Cr:this.not().add(Ml)};pt.neg=pt.negate;pt.add=function(t){Tr(t)||(t=go(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,p=t.low>>>16,l=t.low&65535,c=0,u=0,m=0,f=0;return f+=s+l,m+=f>>>16,f&=65535,m+=n+p,u+=m>>>16,m&=65535,u+=o+i,c+=u>>>16,u&=65535,c+=e+a,c&=65535,le(m<<16|f,c<<16|u,this.unsigned)};pt.subtract=function(t){return Tr(t)||(t=go(t)),this.add(t.neg())};pt.sub=pt.subtract;pt.multiply=function(t){if(this.isZero())return qr;if(Tr(t)||(t=go(t)),Ur){var e=Ur.mul(this.low,this.high,t.low,t.high);return le(e,Ur.get_high(),this.unsigned)}if(t.isZero())return qr;if(this.eq(Cr))return t.isOdd()?Cr:qr;if(t.eq(Cr))return this.isOdd()?Cr:qr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(jS)&&t.lt(jS))return Hr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,p=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,m=0,f=0,h=0;return h+=a*c,f+=h>>>16,h&=65535,f+=s*c,m+=f>>>16,f&=65535,f+=a*l,m+=f>>>16,f&=65535,m+=n*c,u+=m>>>16,m&=65535,m+=s*l,u+=m>>>16,m&=65535,m+=a*p,u+=m>>>16,m&=65535,u+=o*c+n*l+s*p+a*i,u&=65535,le(f<<16|h,u<<16|m,this.unsigned)};pt.mul=pt.multiply;pt.divide=function(t){if(Tr(t)||(t=go(t)),t.isZero())throw Error("division by zero");if(Ur){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Ur.div_u:Ur.div_s)(this.low,this.high,t.low,t.high);return le(e,Ur.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?pp:qr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return pp;if(t.gt(this.shru(1)))return ZS;s=pp}else{if(this.eq(Cr)){if(t.eq(Ml)||t.eq(cy))return Cr;if(t.eq(Cr))return Ml;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(qr)?t.isNegative()?Ml:cy:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Cr))return this.unsigned?pp:qr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=qr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),p=i<=48?1:_f(2,i-48),l=Hr(o),c=l.mul(t);c.isNegative()||c.gt(n);)o-=p,l=Hr(o,this.unsigned),c=l.mul(t);l.isZero()&&(l=Ml),s=s.add(l),n=n.sub(c)}return s};pt.div=pt.divide;pt.modulo=function(t){if(Tr(t)||(t=go(t)),Ur){var e=(this.unsigned?Ur.rem_u:Ur.rem_s)(this.low,this.high,t.low,t.high);return le(e,Ur.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};pt.mod=pt.modulo;pt.rem=pt.modulo;pt.not=function(){return le(~this.low,~this.high,this.unsigned)};pt.and=function(t){return Tr(t)||(t=go(t)),le(this.low&t.low,this.high&t.high,this.unsigned)};pt.or=function(t){return Tr(t)||(t=go(t)),le(this.low|t.low,this.high|t.high,this.unsigned)};pt.xor=function(t){return Tr(t)||(t=go(t)),le(this.low^t.low,this.high^t.high,this.unsigned)};pt.shiftLeft=function(t){return Tr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?le(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):le(0,this.low<<t-32,this.unsigned)};pt.shl=pt.shiftLeft;pt.shiftRight=function(t){return Tr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?le(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):le(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};pt.shr=pt.shiftRight;pt.shiftRightUnsigned=function(t){if(Tr(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return le(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?le(e,0,this.unsigned):le(e>>>t-32,0,this.unsigned)};pt.shru=pt.shiftRightUnsigned;pt.shr_u=pt.shiftRightUnsigned;pt.toSigned=function(){return this.unsigned?le(this.low,this.high,!1):this};pt.toUnsigned=function(){return this.unsigned?this:le(this.low,this.high,!0)};pt.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};pt.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};pt.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};pe.fromBytes=function(t,e,o){return o?pe.fromBytesLE(t,e):pe.fromBytesBE(t,e)};pe.fromBytesLE=function(t,e){return new pe(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};pe.fromBytesBE=function(t,e){return new pe(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});function pu(r){return up.fromString(r,!0,16)}function my(r){return r.xor(r.shru(47))}function nI(r,t,e){let o=r.slice(t,t+e);return up.fromBytes(Array.from(o),!0,!0)}function oe(r,t){return nI(r,t,8)}function rI(r,t){return nI(r,t,4)}function Oe(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function Us(r,t,e=pu("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function YH(r,t,e,o,n,s){n=n.add(r),s=Oe(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(Oe(n,44)),[n.add(o),s.add(a)]}function Of(r,t,e,o){return YH(oe(r,t),oe(r,t+8),oe(r,t+16),oe(r,t+24),e,o)}function ZH(r,t=r.length){if(t>=8){let e=sr.add(t*2),o=oe(r,0).add(sr),n=oe(r,t-8),s=Oe(n,37).mul(e).add(o),a=Oe(o,25).add(n).mul(e);return Us(s,a,e)}if(t>=4){let e=sr.add(t*2),o=rI(r,0);return Us(o.shl(3).add(t),rI(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return my(sr.mul(s).xor(oI.mul(a))).mul(sr)}return sr}function QH(r,t=r.length){let e=sr.add(t*2),o=oe(r,0).mul(cp),n=oe(r,8),s=oe(r,t-8).mul(e),a=oe(r,t-16).mul(sr);return Us(Oe(o.add(n),43).add(Oe(s,30)).add(a),o.add(Oe(n.add(sr),18)).add(s),e)}function JH(r,t=r.length){let e=sr.add(t*2),o=oe(r,0).mul(sr),n=oe(r,8),s=oe(r,t-8).mul(e),a=oe(r,t-16).mul(sr),i=Oe(o.add(n),43).add(Oe(s,30)).add(a),p=Us(i,o.add(Oe(n.add(sr),18)).add(s),e),l=oe(r,16).mul(e),c=oe(r,24),u=i.add(oe(r,t-32)).mul(e),m=p.add(oe(r,t-24)).mul(e);return Us(Oe(l.add(c),43).add(Oe(u,30)).add(m),l.add(Oe(c.add(o),18)).add(u),e)}function tq(r,t=r.length){let e=up.fromNumber(81,!0);if(t<=32)return t<=16?ZH(r,t):QH(r,t);if(t<=64)return JH(r,t);let o=e,n=e.mul(cp).add(113),s=my(n.mul(sr).add(113)).mul(sr),a=[up.UZERO,up.UZERO],i=[up.UZERO,up.UZERO];o=o.mul(sr).add(oe(r,0));let p=0,l=(t-1>>6)*64,c=l+(t-1&63)-63;do o=Oe(o.add(n).add(a[0]).add(oe(r,p+8)),37).mul(cp),n=Oe(n.add(a[1]).add(oe(r,p+48)),42).mul(cp),o=o.xor(i[1]),n=n.add(a[0]).add(oe(r,p+40)),s=Oe(s.add(i[0]),33).mul(cp),a=Of(r,p,a[1].mul(cp),o.add(i[0])),i=Of(r,p+32,s.add(i[1]),n.add(oe(r,p+16))),[s,o]=[o,s],p+=64;while(p!==l);let u=cp.add(s.and(255).shl(1));return p=c,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=Oe(o.add(n).add(a[0]).add(oe(r,p+8)),37).mul(u),n=Oe(n.add(a[1]).add(oe(r,p+48)),42).mul(u),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(oe(r,p+40))),s=Oe(s.add(i[0]),33).mul(u),a=Of(r,p,a[1].mul(u),o.add(i[0])),i=Of(r,p+32,s.add(i[1]),n.add(oe(r,p+16))),[s,o]=[o,s],Us(Us(a[0],i[0],u).add(my(n).mul(oI)).add(s),Us(a[1],i[1],u).add(o),u)}var fy,up,oI,cp,sr,sI=d(()=>{fy=Jx(eI());up=fy.default||fy;oI=pu("c3a5c85c97cb3127"),cp=pu("b492b66fbe98f273"),sr=pu("9ae16a3b2f90404f")});var b={};Vt(b,{arraysEqual:()=>br,assert:()=>R,assertNonNegativeIntegerDimensions:()=>Kc,assertNonNull:()=>Or,assertShapesMatch:()=>Jt,bytesFromStringArray:()=>ay,bytesPerElement:()=>vf,checkConversionForErrors:()=>ny,clamp:()=>Tl,computeStrides:()=>Lo,createScalarValue:()=>eq,createShuffledIndices:()=>vH,decodeString:()=>Gl,distSquared:()=>wH,encodeString:()=>Hs,fetch:()=>oq,fingerPrint64:()=>tq,flatten:()=>fo,getArrayFromDType:()=>oy,getTypedArrayFromDType:()=>ry,hasEncodingLoss:()=>$H,hexToLong:()=>pu,indexToLoc:()=>DH,inferDtype:()=>wl,inferFromImplicitShape:()=>EH,isBoolean:()=>BS,isFunction:()=>Po,isInt:()=>cn,isNumber:()=>VS,isPromise:()=>Xc,isScalarShape:()=>SH,isString:()=>ho,isTypedArray:()=>ke,isValidDtype:()=>sy,locToIndex:()=>AH,makeOnesTypedArray:()=>qc,makeZerosNestedTypedArray:()=>RH,makeZerosTypedArray:()=>Il,nearestDivisor:()=>Sl,nearestLargerEven:()=>bH,now:()=>mp,parseAxisParam:()=>Yn,randUniform:()=>TH,repeatedTry:()=>kH,rightPad:()=>ba,shuffle:()=>MS,shuffleCombo:()=>yH,sizeFromShape:()=>Pt,sizeToSquarishShape:()=>NH,squeezeShape:()=>ey,sum:()=>CH,swap:()=>Nf,tanh:()=>IH,toNestedArray:()=>ya,toTypedArray:()=>Vl});function eq(r,t){return t==="string"?Hs(r):Vl([r],t)}function rq(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Vl(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=fo(r)),P().getBool("DEBUG")&&ny(r,t),rq(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function mp(){return P().platform.now()}function oq(r,t){return P().platform.fetch(r,t)}function Hs(r,t="utf-8"){return t=t||"utf-8",P().platform.encode(r,t)}function Gl(r,t="utf-8"){return t=t||"utf-8",P().platform.decode(r,t)}var j=d(()=>{He();Ca();Ca();sI();});function nq(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Pf,dy,aI=d(()=>{He();j();Pf=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new dy)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=mp();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let l of n)l.dataSync();a=Promise.resolve({kernelMs:mp()-i})}if(P().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<n.length;l++){let c=n[l];c.data().then(u=>{nq(u,c.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(l=>l.kernelMs),extraInfo:a.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(p=>{this.logger.logKernelProfile(e,i,p[0],p[1],s,p[2])})})}};dy=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?ba(`${n}ms`,9):n.error,p=ba(t,25),l=e.rank,c=e.size,u=ba(e.shape.toString(),14),m="";for(let f in s){let h=s[f];if(h!=null){let g=h.shape||e.shape,x=g.length;m+=`${f}: ${x}D ${x>0?g:""} `}}console.log(`%c${p}	%c${i}	%c${l}D ${u}	%c${c}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}}});function iI(r,t,e){let o={},n={};for(let p=0;p<t.length;p++)o[t[p].id]=!0;for(let p=0;p<r.length;p++){let l=r[p],c=l.inputs;for(let u in c){let m=c[u],f=!1;for(let h=0;h<t.length;h++)if(o[m.id]){l.outputs.forEach(g=>o[g.id]=!0),f=!0,n[l.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let l=r[p],c=l.inputs;for(let u=0;u<l.outputs.length;u++)if(s[l.outputs[u].id]){for(let m in c)s[c[m].id]=!0,a[l.id]=!0;break}}let i=[];for(let p=0;p<r.length;p++){let l=r[p];if(n[l.id]&&a[l.id]){let c={};for(let m in l.inputs){let f=l.inputs[m];o[f.id]&&(c[m]=f)}let u=Object.assign({},l);u.inputs=c,u.outputs=l.outputs,i.push(u)}}return i}function pI(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(p=>{let l=r[p.id];l!=null?a.push(l):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let p in s.inputs){if(!(p in i))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(i)}.`);let l=e(()=>i[p]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${l.dtype}'`);let c=s.inputs[p];if(!br(l.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${l.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=l;else{let u=r[c.id];r[c.id]=o(u,l),u.dispose()}}}}var lI=d(()=>{j();});function uI(r,t,e,o){let n=Lo(t),s=sq(r,t,e,n),a=t.length,i=Lf(r,t,e,n,s),p=["Tensor"];return o&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(i.map(l=>"    "+l).join(`
`)),p.join(`
`)}function sq(r,t,e,o){let n=Pt(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,p=e==="complex64"?uu(r):r;if(i>1)for(let l=0;l<n/s;l++){let c=l*s;for(let u=0;u<s;u++)a[u]=Math.max(a[u],cu(p[c+u],0,e).length)}return a}function cu(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(hy))} + ${parseFloat(r[1].toFixed(hy))}j`:ho(r)?o=`'${r}'`:e==="bool"?o=mI(r):o=parseFloat(r.toFixed(hy)).toString(),ba(o,t)}function mI(r){return r===0?"false":"true"}function Lf(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],p=t.length;if(p===0){if(e==="complex64"){let g=uu(r);return[cu(g[0],0,e)]}return e==="bool"?[mI(r[0])]:[r[0].toString()]}if(p===1){if(i>cI){let x=lu*a,y=Array.from(r.slice(0,x)),C=Array.from(r.slice((i-lu)*a,i*a));return e==="complex64"&&(y=uu(y),C=uu(C)),["["+y.map((S,I)=>cu(S,n[I],e)).join(", ")+", ..., "+C.map((S,I)=>cu(S,n[i-lu+I],e)).join(", ")+"]"]}return["["+(e==="complex64"?uu(r):Array.from(r)).map((x,y)=>cu(x,n[y],e)).join(", ")+"]"]}let l=t.slice(1),c=o.slice(1),u=o[0]*a,m=[];if(i>cI){for(let g=0;g<lu;g++){let x=g*u,y=x+u;m.push(...Lf(r.slice(x,y),l,e,c,n,!1))}m.push("...");for(let g=i-lu;g<i;g++){let x=g*u,y=x+u;m.push(...Lf(r.slice(x,y),l,e,c,n,g===i-1))}}else for(let g=0;g<i;g++){let x=g*u,y=x+u;m.push(...Lf(r.slice(x,y),l,e,c,n,g===i-1))}let f=p===2?",":"";m[0]="["+m[0]+f;for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let h=`,
`;for(let g=2;g<p;g++)h+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":h),m}function uu(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var cI,lu,hy,fI=d(()=>{j();cI=20,lu=3,hy=7});function dI(r){xo=r}function hI(r){zl=r}function gI(r){aq=r}function D(){return jc("Tensor",()=>Gt)}var Ht,xo,zl,aq,Gt,Bo,U=d(()=>{Ef();fI();j();j();Ht=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=Pt(t),o!=null){let n=o.length;R(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||oy(e,this.size),this.strides=Lo(t)}set(t,...e){e.length===0&&(e=[0]),R(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return xo().makeTensor(this.values,this.shape,this.dtype)}},xo=null,zl=null,aq=null;Gt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=Pt(t),this.strides=Lo(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return zl.buffer(this.shape,this.dtype,t)}bufferSync(){return zl.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return ya(this.shape,t,this.dtype==="complex64")}arraySync(){return ya(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=xo().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>Gl(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),xo().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=xo().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>Gl(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await xo().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(xo().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return zl.print(this,t)}clone(){return this.throwIfDisposed(),zl.clone(this)}toString(t=!1){let e=this.dataSync();return uI(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),zl.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),xo().makeVariable(this,t,e,o)}};Object.defineProperty(Gt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});D();Bo=class extends Gt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!br(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);xo().disposeTensor(this),this.dataId=t.dataId,xo().incRef(this,null)}dispose(){xo().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Bo,Symbol.hasInstance,{value:r=>r instanceof Gt&&r.assign!=null&&r.assign instanceof Function})});function de(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return iq[r][t]}function qs(r){return de(r,"int32")}var Mf,gy,xy,yy,by,iq,Bf=d(()=>{(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Mf||(Mf={}));(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(gy||(gy={}));(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(xy||(xy={}));(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(yy||(yy={}));(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(by||(by={}));iq={float32:yy,int32:gy,bool:xy,complex64:by}});var Ty={};Vt(Ty,{assertTypesMatch:()=>Cy,getTensorsInContainer:()=>mu,isTensorInList:()=>pq,makeTypesMatch:()=>Rt});function Rt(r,t){if(r.dtype===t.dtype)return[r,t];let e=de(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function Cy(r,t){R(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function pq(r,t){return t.some(e=>e.id===r.id)}function mu(r){let t=[];return xI(r,t,new Set),t}function xI(r,t,e){if(r==null)return;if(r instanceof Gt){t.push(r);return}if(!lq(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),xI(s,t,e))}}function lq(r){return Array.isArray(r)||typeof r=="object"}var ne=d(()=>{U();Bf();j();});function wy(r){return r.kernelName!=null}function cq(r){let t=qc(Pt(r),"float32");return E.makeTensor(t,r,"float32")}function Sy(){let r=py();if(r._tfengine==null){let t=new Nl(r);r._tfengine=new fu(t)}return WS(r._tfengine.ENV),dI(()=>r._tfengine),r._tfengine}function uq(r,t){let e={a:r,b:t};return E.runKernel("Add",e)}var Vf,fu,E,G=d(()=>{ty();He();Ef();X();Ff();Af();aI();lI();U();ne();j();j();Vf=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},fu=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new Vf}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Mo(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Pf(this.backendInstance),!0}setupRegisteredKernels(){iu(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){iu(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof Oo)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Mo(`Initialization of backend ${t} failed`),Mo(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Mo(`Initialization of backend ${t} failed`),Mo(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=E.runKernel(fn,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",p={x:a},l={dtype:i};return E.runKernel(mn,p,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(Pl(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let p,l=wy(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(wy(t)){let{kernelName:h,inputs:g,attrs:x}=t;this.backendName==null&&this.backend;let y=Pl(h,this.backendName);R(y!=null,()=>`Cannot find registered kernel '${h}' for backend '${this.backendName}'`),i=()=>{let C=this.backend.numDataIds();p=y.kernelFunc({inputs:g,attrs:x,backend:this.backend});let S=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(h,C,S);let I=S.map($=>$.rank!=null?$:this.makeTensorFromTensorInfo($));if(n){let $=this.getTensorsForGradient(h,g,I);o=this.saveTensorsForBackwardMode($)}return I}}else{let{forwardFunc:h}=t,g=x=>{n&&(o=x.map(y=>this.keep(this.clone(y))))};i=()=>{let x=this.backend.numDataIds();p=this.tidy(()=>h(this.backend,g));let y=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,x,y),y}}let{inputs:c,attrs:u}=t,m=wy(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(l,c,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(l,c,e,m,o,u),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(h=>c[h]!=null?c[h].shape:null),outputShapes:e.map(h=>h.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=Df(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(R(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(l=>e[l])):i=s.map(l=>e[l]);let p=o.filter((l,c)=>a[c]);return i.concat(p)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&ho(t[0])&&(s=t.map(p=>Hs(p)));let a=n.write(s,e,o),i=new Gt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let p=this.state.tensorInfo.get(a),l=ay(s);this.state.numBytes+=l-p.bytes,p.bytes=l}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Gt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Bo(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*vf(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof Bo||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*vf(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},p=Df(t);p!=null&&(n=p.gradFunc),n!=null&&(i.gradient=l=>(l=l.map((c,u)=>{if(c==null){let m=o[u],f=Il(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return c}),n(l.length>1?l:l[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=mu(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(R(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));R(s instanceof Gt,()=>"The result y returned by f() must be a tensor.");let a=iI(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??cq(s.shape),pI(i,a,l=>this.tidy(l),uq);let p=e.map(l=>i[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(let c of l.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return R(Po(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{R(e.every(i=>i instanceof Gt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,p)=>{n[p]=i});let s=(i,p)=>(o=t(...e,p),R(o.value instanceof Gt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),R(Po(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,p)=>{let l=o.gradFunc(i,p),c=Array.isArray(l)?l:[l];R(c.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),R(c.every(m=>m instanceof Gt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let u={};return c.forEach((m,f)=>{u[f]=()=>m}),u};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=mp(),o=await this.backend.time(t);return o.wallMs=mp()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new Vf;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};fu.nextTensorId=0;fu.nextVariableId=0;E=Sy()});function qe(r,t){let e=r;if(ke(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||ke(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&P().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&bI(r,o,[]),o}function bI(r,t,e){if(e=e||[],!Array.isArray(r)&&!ke(r)){R(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}R(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),R(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)bI(r[n],o,e.concat(n))}function yI(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function w(r,t,e,o="numeric"){if(r instanceof Gt)return yI(o,r.dtype,t,e),r;let n=wl(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),yI(o,n,t,e),r==null||!ke(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=qe(r,n);!ke(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?Vl(r,n):fo(r,[],!0);return E.makeTensor(i,s,n)}function gn(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>w(s,`${t}[${a}]`,e,o))}var L=d(()=>{G();He();U();j();});function N(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Gf;let n=(...s)=>{E.startScope(e);try{let a=o(...s);return Xc(a)&&console.error("Cannot return a Promise inside of tidy."),E.endScope(a),a}catch(a){throw E.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}var Gf,O=d(()=>{G();j();Gf="__op"});function mq(r){let t=w(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return E.runKernel(Da,e)}else{let e={x:t};return E.runKernel("Abs",e)}}var we,fp=d(()=>{G();X();L();O();we=N({abs_:mq})});function fq(r){let e={x:w(r,"x","acos")};return E.runKernel(Zn,e)}var du,CI=d(()=>{G();X();L();O();du=N({acos_:fq})});function dq(r){let e={x:w(r,"x","acosh")};return E.runKernel(Qn,e)}var hu,TI=d(()=>{G();X();L();O();hu=N({acosh_:dq})});function hq(r,t){let e=w(r,"a","add"),o=w(t,"b","add");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel("Add",n)}var ut,Se=d(()=>{G();ne();L();O();ut=N({add_:hq})});function gq(r){R(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),R(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>w(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!br(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return E.runKernel(wa,o)}var Iy,wI=d(()=>{G();X();L();j();O();Iy=N({addN_:gq})});function xq(r,t=null,e=!1){let n={x:w(r,"x","all","bool")},s={axis:t,keepDims:e};return E.runKernel("All",n,s)}var gu,Ny=d(()=>{G();L();O();gu=N({all_:xq})});function yq(r,t=null,e=!1){let n={x:w(r,"x","any","bool")},s={axis:t,keepDims:e};return E.runKernel("Any",n,s)}var xu,vy=d(()=>{G();L();O();xu=N({any_:yq})});function bq(r,t=0){let o={x:w(r,"x","argMax")},n={axis:t};return E.runKernel(Sa,o,n)}var yu,ky=d(()=>{G();X();L();O();yu=N({argMax_:bq})});function Cq(r,t=0){let o={x:w(r,"x","argMin")},n={axis:t};return E.runKernel(Ia,o,n)}var bu,Ey=d(()=>{G();X();L();O();bu=N({argMin_:Cq})});function Tq(r){let e={x:w(r,"x","asin")};return E.runKernel(Jn,e)}var Cu,SI=d(()=>{G();X();L();O();Cu=N({asin_:Tq})});function wq(r){let e={x:w(r,"x","asinh")};return E.runKernel(ts,e)}var Tu,II=d(()=>{G();X();L();O();Tu=N({asinh_:wq})});function Sq(r){let e={x:w(r,"x","atan")};return E.runKernel(es,e)}var wu,NI=d(()=>{G();X();L();O();wu=N({atan_:Sq})});function Iq(r,t){let e=w(r,"a","atan2"),o=w(t,"b","atan2");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel(os,n)}var Su,$y=d(()=>{G();X();ne();L();O();Su=N({atan2_:Iq})});function Nq(r){let e={x:w(r,"x","atanh")};return E.runKernel(rs,e)}var Iu,vI=d(()=>{G();X();L();O();Iu=N({atanh_:Nq})});function vq(r,t){let e=w(r,"x","cast");if(!sy(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return E.runKernel(mn,o,n)}var vt,Je=d(()=>{G();X();L();j();O();vt=N({cast_:vq})});function kq(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],p=EI(n);return gp(r,i,e,s,o,null,null,p)}function Ay(r,t,e,o,n,s,a="channelsLast"){let[i,p]=zf(t),l;if(a==="channelsLast")l=[i,p,r[3],r[3]];else if(a==="channelsFirst")l=[i,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return gp(r,l,e,o,n,s,!1,a)}function Eq(r,t,e,o,n,s,a="NDHWC"){let[i,p,l]=Ry(t),c,u;if(a==="NDHWC")u="channelsLast",c=[i,p,l,r[4],r[4]];else if(a==="NCDHW")u="channelsFirst",c=[i,p,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return kI(r,c,e,o,n,!1,u,s)}function gp(r,t,e,o,n,s,a=!1,i="channelsLast"){let[p,l,c,u]=[-1,-1,-1,-1];if(i==="channelsLast")[p,l,c,u]=r;else if(i==="channelsFirst")[p,u,l,c]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,h]=t,[g,x]=zf(e),[y,C]=zf(o),S=Wl(m,y),I=Wl(f,C),{padInfo:$,outHeight:A,outWidth:F}=Aq(n,l,c,g,x,S,I,s,i),_=a?h*u:h,M;return i==="channelsFirst"?M=[p,_,A,F]:i==="channelsLast"&&(M=[p,A,F,_]),{batchSize:p,dataFormat:i,inHeight:l,inWidth:c,inChannels:u,outHeight:A,outWidth:F,outChannels:_,padInfo:$,strideHeight:g,strideWidth:x,filterHeight:m,filterWidth:f,effectiveFilterHeight:S,effectiveFilterWidth:I,dilationHeight:y,dilationWidth:C,inShape:r,outShape:M,filterShape:t}}function kI(r,t,e,o,n,s=!1,a="channelsLast",i){let[p,l,c,u,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,l,c,u,m]=r;else if(a==="channelsFirst")[p,m,l,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,h,g,,x]=t,[y,C,S]=Ry(e),[I,$,A]=Ry(o),F=Wl(f,I),_=Wl(h,$),M=Wl(g,A),{padInfo:B,outDepth:z,outHeight:W,outWidth:H}=Dq(n,l,c,u,y,C,S,F,_,M,i),K=s?x*m:x,q;return a==="channelsFirst"?q=[p,K,z,W,H]:a==="channelsLast"&&(q=[p,z,W,H,K]),{batchSize:p,dataFormat:a,inDepth:l,inHeight:c,inWidth:u,inChannels:m,outDepth:z,outHeight:W,outWidth:H,outChannels:K,padInfo:B,strideDepth:y,strideHeight:C,strideWidth:S,filterDepth:f,filterHeight:h,filterWidth:g,effectiveFilterDepth:F,effectiveFilterHeight:_,effectiveFilterWidth:M,dilationDepth:I,dilationHeight:$,dilationWidth:A,inShape:r,outShape:q,filterShape:t}}function $q(r,t,e,o,n){o==null&&(o=Dy(r,t,e));let s=r[0],a=r[1],i=dp((s-t+2*o)/e+1,n),p=dp((a-t+2*o)/e+1,n);return[i,p]}function Rq(r,t,e,o,n,s){n==null&&(n=Dy(r,t,o));let a=r[0],i=r[1],p=r[2],l=dp((a-t+2*n)/o+1,s),c=dp((i-t+2*n)/o+1,s),u=dp((p-t+2*n)/o+1,s);return[l,c,u,e]}function Dy(r,t,e,o=1){let n=Wl(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function zf(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Ry(r){return typeof r=="number"?[r,r,r]:r}function Wl(r,t){return t<=1?r:r+(r-1)*(t-1)}function Aq(r,t,e,o,n,s,a,i,p){let l,c,u;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=$q([t,e],s,o,r,i);c=f[0],u=f[1]}else if(r==="same"){c=Math.ceil(t/o),u=Math.ceil(e/n);let m=Math.max(0,(c-1)*o+s-t),f=Math.max(0,(u-1)*n+a-e),h=Math.floor(m/2),g=m-h,x=Math.floor(f/2),y=f-x;l={top:h,bottom:g,left:x,right:y,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((t-s+1)/o),u=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],h=p==="channelsLast"?r[2][0]:r[3][0],g=p==="channelsLast"?r[2][1]:r[3][1];l={top:m,bottom:f,left:h,right:g,type:m===0&&f===0&&h===0&&g===0?"VALID":"EXPLICIT"},c=dp((t-s+m+f)/o+1,i),u=dp((e-a+h+g)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outHeight:c,outWidth:u}}function Dq(r,t,e,o,n,s,a,i,p,l,c){let u,m,f,h;if(typeof r=="number"){u={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let x=Rq([t,e,o,1],i,1,n,r,c);m=x[0],f=x[1],h=x[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),h=Math.ceil(o/a);let g=(m-1)*n+i-t,x=(f-1)*s+p-e,y=(h-1)*a+l-o,C=Math.floor(g/2),S=g-C,I=Math.floor(x/2),$=x-I,A=Math.floor(y/2),F=y-A;u={top:I,bottom:$,left:A,right:F,front:C,back:S,type:"SAME"}}else if(r==="valid")u={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-p+1)/s),h=Math.ceil((o-l+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:u,outDepth:m,outHeight:f,outWidth:h}}function dp(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function hp(r){let[t,e,o]=zf(r);return t===1&&e===1&&o===1}function tr(r,t){return hp(r)||hp(t)}function EI(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function be(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")R(cn(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{R(cn(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}var fr=d(()=>{j();});function Fq(r,t){let o={x:w(r,"x","reshape","string_or_numeric")},n={shape:t};return E.runKernel(Di,o,n)}var V,It=d(()=>{G();X();L();O();V=N({reshape_:Fq})});function _q(r,t,e,o,n){let s=w(r,"x","avgPool","float32"),a=1;R(tr(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,p=!1;s.rank===3&&(p=!0,i=V(s,[1,s.shape[0],s.shape[1],s.shape[2]])),R(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),be("avgPool",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},u=E.runKernel(Na,l,c);return u=vt(u,s.dtype),p?V(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var xp,Wf=d(()=>{G();X();L();j();Je();fr();O();It();xp=N({avgPool_:_q})});function Oq(r,t,e,o,n,s="NDHWC"){let a=w(r,"x","avgPool3d","float32"),i=a,p=!1;a.rank===4&&(p=!0,i=V(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),R(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),R(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),be("avgPool3d",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},u=E.runKernel(va,l,c);return u=vt(u,i.dtype),p?V(u,[u.shape[1],u.shape[2],u.shape[3],u.shape[4]]):u}var Fy,$I=d(()=>{G();X();L();j();fr();Je();O();It();Fy=N({avgPool3d_:Oq})});function Pq(r){let e={x:w(r,"x","clone","string_or_numeric")};return E.runKernel(fn,e)}var dr,Ul=d(()=>{G();X();L();O();dr=N({clone_:Pq})});function Lq(r,t=0){R(r.length>=1,()=>"Pass at least one tensor to concat");let e=gn(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return dr(e[0]);let o=e,n={axis:t};return E.runKernel(Fa,o,n)}var Yt,Kr=d(()=>{G();X();L();j();Ul();O();Yt=N({concat_:Lq})});function Mq(r,t,e=!1,o=!1){let n=w(r,"a","matMul"),s=w(t,"b","matMul");[n,s]=Rt(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return E.runKernel(ka,a,i)}var Lt,Go=d(()=>{G();X();ne();L();O();Lt=N({matMul_:Mq})});function Bq(r,t){let e=w(r,"a","mul"),o=w(t,"b","mul");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel(Ns,n)}var rt,te=d(()=>{G();X();ne();L();O();rt=N({mul_:Bq})});function Vq(r){let e={x:w(r,"x","sigmoid","float32")};return E.runKernel(Os,e)}var Pr,Nu=d(()=>{G();X();L();O();Pr=N({sigmoid_:Vq})});function Gq(r,t,e){let o=w(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return E.runKernel(Bi,n,s)}var At,Xr=d(()=>{G();X();L();O();At=N({slice_:Gq})});function zq(r){let e={x:w(r,"x","tanh","float32")};return E.runKernel(Bs,e)}var Ks,_y=d(()=>{G();X();L();O();Ks=N({tanh_:zq})});function Wq(r,t,e,o,n,s){let a=w(r,"forgetBias","basicLSTMCell"),i=w(t,"lstmKernel","basicLSTMCell"),p=w(e,"lstmBias","basicLSTMCell"),l=w(o,"data","basicLSTMCell"),c=w(n,"c","basicLSTMCell"),u=w(s,"h","basicLSTMCell"),m=Yt([l,u],1),f=Lt(m,i),h=ut(f,p),g=h.shape[0],x=h.shape[1]/4,y=[g,x],C=At(h,[0,0],y),S=At(h,[0,x],y),I=At(h,[0,x*2],y),$=At(h,[0,x*3],y),A=ut(rt(Pr(C),Ks(S)),rt(c,Pr(ut(a,I)))),F=rt(Ks(A),Pr($));return[A,F]}var Oy,RI=d(()=>{L();Se();Kr();Go();te();O();Nu();Xr();_y();Oy=N({basicLSTMCell_:Wq})});function Uq(r,t,e){let o=w(r,"x","batchToSpaceND"),n=t.reduce((i,p)=>i*p);R(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),R(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),R(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return E.runKernel(Ea,s,a)}var yp,Uf=d(()=>{G();X();L();j();O();yp=N({batchToSpaceND_:Uq})});function AI(r){let t;return r.rank===0||r.rank===1?t=V(r,[1,1,1,r.size]):r.rank===2?t=V(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=V(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}var DI=d(()=>{It()});function Hq(r,t,e,o,n,s){s==null&&(s=.001);let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let c;o!=null&&(c=w(o,"offset","batchNorm")),R(i.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),R(c==null||i.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),R(l==null||i.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:AI(a),scale:l,offset:c,mean:i,variance:p},f={varianceEpsilon:s},h=E.runKernel(oi,m,f);return V(h,a.shape)}var yo,Hl=d(()=>{G();X();L();j();DI();O();It();yo=N({batchNorm_:Hq})});function qq(r,t,e,o,n,s){let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let c;return o!=null&&(c=w(o,"offset","batchNorm")),R(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),R(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),R(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),l!=null&&R(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),c!=null&&R(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),yo(a,i,p,c,l,s)}var Py,FI=d(()=>{L();j();Hl();O();Py=N({batchNorm2d_:qq})});function Kq(r,t,e,o,n,s){let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let c;return o!=null&&(c=w(o,"offset","batchNorm")),R(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),R(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),R(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),l!=null&&R(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),c!=null&&R(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),yo(a,i,p,c,l,s)}var Ly,_I=d(()=>{L();j();Hl();O();Ly=N({batchNorm3d_:Kq})});function Xq(r,t,e,o,n,s){let a=w(r,"x","batchNorm"),i=w(t,"mean","batchNorm"),p=w(e,"variance","batchNorm"),l;n!=null&&(l=w(n,"scale","batchNorm"));let c;return o!=null&&(c=w(o,"offset","batchNorm")),R(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),R(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),R(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),l!=null&&R(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),c!=null&&R(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),yo(a,i,p,c,l,s)}var My,OI=d(()=>{L();j();Hl();O();My=N({batchNorm4d_:Xq})});function jq(r,t,e){let o=w(r,"x","bincount"),n=w(t,"weights","bincount");R(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),R(e>=0,()=>`size must be non-negative, but got ${e}.`),R(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return E.runKernel($a,s,a)}var vu,By=d(()=>{G();X();L();j();O();vu=N({bincount_:jq})});function Yq(r,t){let e=w(r,"s0","broadcastArgs","int32"),o=w(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return E.runKernel(Ra,n)}var Vy,PI=d(()=>{G();X();L();O();Vy=N({broadcastArgs_:Yq})});function Zq(r,t){let e=w(r,"broadcastTo","x"),o=e.shape;if(t.some(l=>!(l>0)||l%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=V(e,l)}let n=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(n[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((l,c)=>l>1?c:-1).filter(l=>l>=0).length===0)return dr(e);let i={x:e},p={reps:s};return E.runKernel(dn,i,p)}var bo,Hf=d(()=>{G();X();L();Ul();O();It();bo=N({broadcastTo_:Zq})});function ct(r,t="float32",e){return t=t||"float32",Kc(r),new Ht(r,t,e)}var xn=d(()=>{U();j();});function Qq(r){let e={x:w(r,"x","ceil","float32")};return E.runKernel(ns,e)}var ku,LI=d(()=>{G();X();L();O();ku=N({ceil_:Qq})});function Co(r,t,e){let o={shape:r,value:t,dtype:e};return E.runKernel(ei,{},o)}var ql=d(()=>{G();X();});function Jq(r,t,e){let o=w(r,"x","clipByValue");if(R(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Co(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return E.runKernel(ss,n,s)}var Eu,MI=d(()=>{G();X();L();j();ql();O();Eu=N({clipByValue_:Jq})});function tK(r,t){let e=w(r,"real","complex"),o=w(t,"imag","complex");Jt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return E.runKernel(Aa,n)}var ar,Xs=d(()=>{G();X();L();j();O();ar=N({complex_:tK})});function eK(r){return Yt(r,0)}var $u,BI=d(()=>{Kr();O();$u=N({concat1d_:eK})});function rK(r,t){return Yt(r,t)}var Gy,VI=d(()=>{Kr();O();Gy=N({concat2d_:rK})});function oK(r,t){return Yt(r,t)}var zy,GI=d(()=>{Kr();O();zy=N({concat3d_:oK})});function nK(r,t){return Yt(r,t)}var Wy,zI=d(()=>{Kr();O();Wy=N({concat4d_:nK})});function sK(r,t,e,o,n="NHWC",s=[1,1],a){let i=w(r,"x","conv2d","float32"),p=w(t,"filter","conv2d","float32"),l=i,c=!1;i.rank===3&&(c=!0,l=V(i,[1,i.shape[0],i.shape[1],i.shape[2]])),R(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),R(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),be("conv2d",o,a);let u=n==="NHWC"?l.shape[3]:l.shape[1];R(u===p.shape[2],()=>`Error in conv2d: depth of input (${u}) must match input depth for filter ${p.shape[2]}.`),R(tr(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:l,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},h=E.runKernel(_a,m,f);return c?V(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var To,Kl=d(()=>{G();X();L();j();fr();O();It();To=N({conv2d_:sK})});function aK(r,t,e,o,n="NWC",s=1,a){let i=w(r,"x","conv1d"),p=w(t,"filter","conv1d"),l=i,c=!1;i.rank===2&&(c=!0,l=V(i,[1,i.shape[0],i.shape[1]])),R(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),R(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),be("conv1d",o,a),R(l.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${p.shape[1]}.`),R(tr(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),R(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let u=V(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=V(l,[l.shape[0],1,l.shape[1],l.shape[2]]),x=To(m,u,[1,e],o,"NHWC",[1,s],a);return c?V(x,[x.shape[2],x.shape[3]]):V(x,[x.shape[0],x.shape[2],x.shape[3]])}var Ru,Uy=d(()=>{L();j();Kl();fr();O();It();Ru=N({conv1d_:aK})});function iK(r,t,e,o,n,s="NHWC",a){R(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,p=t,l=!1;t.rank===3&&(l=!0,p=V(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),R(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),R(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),R(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let c=s==="NHWC"?i[3]:i[1],u=s==="NHWC"?p.shape[3]:p.shape[1];R(c===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[2]}.`),R(u===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${u}) must match output depth for filter ${e.shape[3]}.`),be("conv2dDerInput",n,a);let m={dy:p,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},h=E.runKernel(Pa,m,f);return l?V(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var qf,Hy=d(()=>{G();X();j();fr();O();It();qf=N({conv2DBackpropInput_:iK})});function pK(r,t,e,o,n,s){let a=w(r,"x","conv2dTranspose"),i=w(t,"filter","conv2dTranspose");return qf(e,a,i,o,n,"NHWC",s)}var Au,qy=d(()=>{L();Hy();O();Au=N({conv2dTranspose_:pK})});function lK(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=w(r,"x","conv3d"),i=w(t,"filter","conv3d"),p=a,l=!1;a.rank===4&&(l=!0,p=V(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),R(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),R(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),R(p.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${i.shape[3]}.`),R(tr(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),R(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let c={x:p,filter:i},u={strides:e,pad:o,dataFormat:n,dilations:s},m=E.runKernel(La,c,u);return l?V(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Ky,WI=d(()=>{G();X();L();j();fr();O();It();Ky=N({conv3d_:lK})});function cK(r,t,e,o,n){R(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=V(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],l=a.shape[4];R(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),R(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),R(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),R(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),R(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);let c={dy:a,filter:e},u={pad:n,strides:o,inputShape:s},m=E.runKernel(Ma,c,u);return i?V(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var UI,HI=d(()=>{G();X();j();O();It();UI=N({conv3DBackpropInput_:cK})});function uK(r,t,e,o,n){let s=w(r,"x","conv3dTranspose"),a=w(t,"filter","conv3dTranspose");return UI(e,s,a,o,n)}var Xy,qI=d(()=>{L();HI();O();Xy=N({conv3dTranspose_:uK})});function mK(r){let e={x:w(r,"x","cos","float32")};return E.runKernel("Cos",e)}var Du,KI=d(()=>{G();L();O();Du=N({cos_:mK})});function fK(r){let e={x:w(r,"x","cosh","float32")};return E.runKernel(as,e)}var Fu,XI=d(()=>{G();X();L();O();Fu=N({cosh_:fK})});function dK(r,t=0,e=!1,o=!1){let s={x:w(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return E.runKernel(Va,s,a)}var _u,jy=d(()=>{G();X();L();O();_u=N({cumprod_:dK})});function hK(r,t=0,e=!1,o=!1){let s={x:w(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return E.runKernel(Ga,s,a)}var Ou,Yy=d(()=>{G();X();L();O();Ou=N({cumsum_:hK})});function gK(r,t,e,o=!1){let n=w(r,"x","denseBincount"),s=w(t,"weights","denseBincount");R(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),R(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),R(e>=0,()=>`size must be non-negative, but got ${e}.`),R(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return E.runKernel(Wa,a,i)}var Zy,jI=d(()=>{G();X();L();j();O();Zy=N({denseBincount_:gK})});function xK(r,t,e="NHWC"){let o=w(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];R(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),R(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),R(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),R(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},p={blockSize:t,dataFormat:e};return E.runKernel(Ua,i,p)}var Pu,Qy=d(()=>{G();X();L();j();O();Pu=N({depthToSpace_:xK})});function yK(r,t,e,o,n="NHWC",s=[1,1],a){let i=w(r,"x","depthwiseConv2d","float32"),p=w(t,"filter","depthwiseConv2d","float32"),l=i,c=!1;i.rank===3&&(c=!0,l=V(i,[1,i.shape[0],i.shape[1],i.shape[2]])),R(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),R(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let u=n==="NHWC"?l.shape[3]:l.shape[1];R(u===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${u}) must match the inChannels dimension in filter ${p.shape[2]}.`),be("depthwiseConv2d",o,a);let m={x:l,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},h=E.runKernel(Ha,m,f);return c?V(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var yn,Lu=d(()=>{G();X();L();j();fr();O();It();yn=N({depthwiseConv2d_:yK})});function bK(r){let e={x:w(r,"x","diag")};return E.runKernel(Xa,e)}var Jy,YI=d(()=>{G();X();L();O();Jy=N({diag_:bK})});function CK(r,t,e,o,n=[1,1],s="NHWC"){let a=w(r,"x","dilation2d"),i=w(t,"filter","dilation2d");R(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),R(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),R(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,l=!1;a.rank===3&&(p=V(a,[1,a.shape[0],a.shape[1],a.shape[2]]),l=!0);let c={x:p,filter:i},u={strides:e,pad:o,dilations:n},m=E.runKernel(ja,c,u);return l?V(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Mu,tb=d(()=>{G();X();L();j();O();It();Mu=N({dilation2d_:CK})});function TK(r,t){let e=w(r,"a","floorDiv"),o=w(t,"b","floorDiv");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel(us,n)}var bp,Kf=d(()=>{G();X();ne();L();O();bp=N({floorDiv_:TK})});function wK(r,t){let e=w(r,"a","div"),o=w(t,"b","div");if([e,o]=Rt(e,o),e.dtype==="int32"&&o.dtype==="int32")return bp(e,o);let n={a:e,b:o},s={};return E.runKernel(is,n,s)}var Ft,ir=d(()=>{G();X();ne();L();Kf();O();Ft=N({div_:wK})});var wo={};Vt(wo,{assertAndGetBroadcastShape:()=>Wt,getBroadcastDims:()=>ZI,getReductionAxes:()=>Xf});function ZI(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function Xf(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Wt(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}var De=d(()=>{});function SK(r,t){let e=w(r,"a","equal","string_or_numeric"),o=w(t,"b","equal","string_or_numeric");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(ps,n)}var Cp,jf=d(()=>{G();X();ne();L();De();O();Cp=N({equal_:SK})});function IK(r,t,e){let o=w(t,"a","where"),n=w(e,"b","where"),s=w(r,"condition","where","bool"),a=Wt(Wt(s.shape,o.shape),n.shape),i=bo(s,a),p=bo(o,a),l=bo(n,a),c={condition:i,t:p,e:l};return E.runKernel(Mi,c)}var wr,Tp=d(()=>{G();X();L();Hf();De();O();wr=N({where_:IK})});function NK(r){let e={x:w(r,"x","zerosLike")};return E.runKernel(ap,e)}var he,bn=d(()=>{G();X();L();O();he=N({zerosLike_:NK})});function vK(r,t){let e=w(r,"a","div"),o=w(t,"b","div");[e,o]=Rt(e,o);let n=Ft(e,o),s=he(n),a=Cp(o,s);return wr(a,s,n)}var Bu,eb=d(()=>{ne();L();ir();jf();O();Tp();bn();Bu=N({divNoNan_:vK})});function kK(r,t){let e=w(r,"t1","dot"),o=w(t,"t2","dot");R((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(R(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=V(e,[1,-1]),i=V(o,[-1,1]),p=Lt(a,i);return V(p,[])}else if(e.rank===1&&o.rank===2){let a=V(e,[1,-1]),i=V(o,[o.shape[0],o.shape[1]]),p=Lt(a,i);return V(p,[p.size])}else if(e.rank===2&&o.rank===1){let a=V(o,[-1,1]),i=Lt(e,a);return V(i,[i.size])}else{let a=V(o,[o.shape[0],o.shape[1]]);return Lt(e,a)}}var Vu,rb=d(()=>{L();j();Go();O();It();Vu=N({dot_:kK})});function EK(r,...t){let e=t.map((n,s)=>w(n,`tensors${s}`,"einsum")),o={equation:r};return E.runKernel(Ya,e,o)}var ob,QI=d(()=>{G();X();L();O();ob=N({einsum_:EK})});function $K(r){let e={x:w(r,"x","elu","float32")};return E.runKernel("Elu",e)}var wp,Yf=d(()=>{G();L();O();wp=N({elu_:$K})});function RK(r){let t=w(r,"x","erf");R(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=vt(t,"float32"));let e={x:t};return E.runKernel("Erf",e)}var Gu,JI=d(()=>{G();L();j();Je();O();Gu=N({erf_:RK})});function nb(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function tN(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function AK(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Cn(r,t){let e=t.map(o=>1);return tN(r,e,t)}function DK(r,t,e){R(nb(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function FK(r,t){if(nb(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function _K(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function OK(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}var Xl=d(()=>{j();});function LK(r,t=null,e=!1){let n={x:w(r,"x","max")},s={reductionIndices:t,keepDims:e};return E.runKernel("Max",n,s)}var Lr,jl=d(()=>{G();L();O();Lr=N({max_:LK})});function MK(r,t=null,e=!1){let n={x:w(r,"x","min")},s={axis:t,keepDims:e};return E.runKernel("Min",n,s)}var js,Zf=d(()=>{G();L();O();js=N({min_:MK})});function BK(r,t){let e=w(r,"base","pow"),o=w(t,"exp","pow");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel("Pow",n)}var jr,Yl=d(()=>{G();ne();L();O();jr=N({pow_:BK})});function pr(r,t,e,o){if(o==null&&(o=wl(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!ke(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Kc(t);let n=Pt(t),s=Pt(e);R(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],p=a===e.length-1?i!==Pt(t.slice(a)):!0;R(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!ke(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Vl(r,o):fo(r,[],!0),E.makeTensor(r,t,o)}var Tn=d(()=>{G();j();});function gt(r,t){if((ke(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&ke(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return pr(r,[],[],t)}var Ke=d(()=>{j();Tn();});function VK(r){let e={x:w(r,"x","sqrt","float32")};return E.runKernel(Ls,e)}var Xe,Zl=d(()=>{G();X();L();O();Xe=N({sqrt_:VK})});function GK(r){let t=w(r,"x","square"),e={};return E.runKernel("Square",{x:t},e)}var Ie,wn=d(()=>{G();L();O();Ie=N({square_:GK})});function zK(r,t=null,e=!1){let o=w(r,"x","sum");o.dtype==="bool"&&(o=vt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return E.runKernel("Sum",n,s)}var Mt,Yr=d(()=>{G();L();Je();O();Mt=N({sum_:zK})});function WK(r,t="euclidean",e=null,o=!1){r=w(r,"x","norm");let n=eN(r,t,e),s=n.shape;if(o){let a=Yn(e,r.shape);s=Cn(n.shape,a)}return V(n,s)}function eN(r,t,e=null){if(r.rank===0)return we(r);if(r.rank!==1&&e===null)return eN(V(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return Mt(we(r),e);if(t===1/0)return Lr(we(r),e);if(t===-1/0)return js(we(r),e);if(t==="euclidean"||t===2)return Xe(Mt(jr(we(r),gt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Lr(Mt(we(r),e[0]),e[1]-1);if(t===1/0)return Lr(Mt(we(r),e[1]),e[0]);if(t===-1/0)return js(Mt(we(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Xe(Mt(Ie(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var zo,zu=d(()=>{L();j();fp();Xl();jl();Zf();O();Yl();It();Ke();Zl();wn();Yr();zo=N({norm_:WK})});function UK(r,t=null,e=!1){return zo(r,"euclidean",t,e)}var Wu,sb=d(()=>{zu();O();Wu=N({euclideanNorm_:UK})});function HK(r){let e={x:w(r,"x","exp")};return E.runKernel("Exp",e)}var hr,Ql=d(()=>{G();L();O();hr=N({exp_:HK})});function qK(r,t=0){let e=w(r,"x","expandDims","string_or_numeric");R(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return E.runKernel(ti,o,n)}var Sr,Qf=d(()=>{G();X();L();j();O();Sr=N({expandDims_:qK})});function KK(r){let e={x:w(r,"x","expm1")};return E.runKernel(ls,e)}var Uu,rN=d(()=>{G();X();L();O();Uu=N({expm1_:KK})});function XK(r,t){let e=w(r,"x","tile","string_or_numeric");R(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return E.runKernel(dn,o,n)}var So,Hu=d(()=>{G();X();L();j();O();So=N({tile_:XK})});function jK(r,t,e,o="float32"){t==null&&(t=r);let n=ct([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=V(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return So(Sr(a,0),[e[0],1,1]);if(e.length===2)return So(Sr(Sr(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return So(Sr(Sr(Sr(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var qu,ab=d(()=>{xn();Qf();O();It();Hu();qu=N({eye_:jK})});function YK(r){let e={x:w(r,"x","floor","float32")};return E.runKernel(cs,e)}var Sp,ib=d(()=>{G();X();L();O();Sp=N({floor_:YK})});function ZK(r,t,e=0,o=0){let n=w(r,"x","gather"),s=w(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return E.runKernel(ni,a,i)}var Ip,Jf=d(()=>{G();X();L();O();Ip=N({gather_:ZK})});function QK(r,t){let e=w(r,"a","greater","string_or_numeric"),o=w(t,"b","greater","string_or_numeric");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(ms,n)}var Wo,Ku=d(()=>{G();X();ne();L();De();O();Wo=N({greater_:QK})});function JK(r,t){let e=w(r,"a","greaterEqual","string_or_numeric"),o=w(t,"b","greaterEqual","string_or_numeric");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(fs,n)}var Np,td=d(()=>{G();X();ne();L();De();O();Np=N({greaterEqual_:JK})});function t6(r){let e={input:w(r,"input","imag")};return E.runKernel(ii,e)}var Sn,Xu=d(()=>{G();X();L();O();Sn=N({imag_:t6})});function e6(r){let e={x:w(r,"x","isFinite")};return E.runKernel(ds,e)}var ju,oN=d(()=>{G();X();L();O();ju=N({isFinite_:e6})});function r6(r){let e={x:w(r,"x","isInf")};return E.runKernel(hs,e)}var Yu,nN=d(()=>{G();X();L();O();Yu=N({isInf_:r6})});function o6(r){let e={x:w(r,"x","isNaN")};return E.runKernel(gs,e)}var Zu,sN=d(()=>{G();X();L();O();Zu=N({isNaN_:o6})});function n6(r,t=.2){let o={x:w(r,"x","leakyRelu")},n={alpha:t};return E.runKernel(pi,o,n)}var vp,ed=d(()=>{G();X();L();O();vp=N({leakyRelu_:n6})});function s6(r,t){let e=w(r,"a","less","string_or_numeric"),o=w(t,"b","less","string_or_numeric");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(xs,n)}var Qu,pb=d(()=>{G();X();ne();L();De();O();Qu=N({less_:s6})});function a6(r,t){let e=w(r,"a","lessEqual","string_or_numeric"),o=w(t,"b","lessEqual","string_or_numeric");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(ys,n)}var In,Ju=d(()=>{G();X();ne();L();De();O();In=N({lessEqual_:a6})});function lb(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return E.runKernel(li,{},o)}var aN=d(()=>{G();X();});function i6(r,t=5,e=1,o=1,n=.5){let s=w(r,"x","localResponseNormalization");R(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),R(cn(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=V(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},l={depthRadius:t,bias:e,alpha:o,beta:n},c=E.runKernel("LRN",p,l);return i?V(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var tm,cb=d(()=>{G();L();j();O();It();tm=N({localResponseNormalization_:i6})});function p6(r){let e={x:w(r,"x","log","float32")};return E.runKernel("Log",e)}var Zr,em=d(()=>{G();L();O();Zr=N({log_:p6})});function l6(r){let e={x:w(r,"x","log1p")};return E.runKernel(bs,e)}var kp,ub=d(()=>{G();X();L();O();kp=N({log1p_:l6})});function iN(r){return R(Po(r),()=>"The f passed in grad(f) must be a function"),(t,e)=>{let o=w(t,"x","tf.grad","string_or_numeric"),n=e!=null?w(e,"dy","tf.grad"):null;return E.tidy(()=>{let{value:s,grads:a}=E.gradients(()=>r(o),[o],n);return n!=null&&Jt(s.shape,n.shape,"The shape of dy passed in grad(f)(x, dy) must match the shape returned by f(x)"),od(a),a[0]})}}function pN(r){return R(Po(r),()=>"The f passed in grads(f) must be a function"),(t,e)=>{R(Array.isArray(t),()=>"The args passed in grads(f)(args) must be an array of `Tensor`s or `TensorLike`s");let o=gn(t,"args","tf.grads","string_or_numeric"),n=e!=null?w(e,"dy","tf.grads"):null;return E.tidy(()=>{let{value:s,grads:a}=E.gradients(()=>r(...o),o,n);return n!=null&&Jt(s.shape,n.shape,"The shape of dy passed in grads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),od(a),a})}}function lN(r){return R(Po(r),()=>"The f passed in valueAndGrad(f) must be a function"),(t,e)=>{R(t instanceof Gt,()=>"The x passed in valueAndGrad(f)(x) must be a tensor"),R(e==null||e instanceof Gt,()=>"The dy passed in valueAndGrad(f)(x, dy) must be a tensor");let{grads:o,value:n}=E.gradients(()=>r(t),[t],e);return od(o),{grad:o[0],value:n}}}function cN(r){return R(Po(r),()=>"The f passed in valueAndGrads(f) must be a function"),(t,e)=>{R(Array.isArray(t)&&t.every(n=>n instanceof Gt),()=>"The args passed in valueAndGrads(f)(args) must be array of tensors"),R(e==null||e instanceof Gt,()=>"The dy passed in valueAndGrads(f)(args, dy) must be a tensor");let o=E.gradients(()=>r(...t),t,e);return e!=null&&Jt(o.value.shape,e.shape,"The shape of dy passed in valueAndGrads(f)([x1,...], dy) must match the shape returned by f([x1,...])"),od(o.grads),o}}function rd(r,t){R(Po(r),()=>"The f passed in variableGrads(f) must be a function"),R(t==null||Array.isArray(t)&&t.every(l=>l instanceof Bo),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let l in E.registeredVariables)t.push(E.registeredVariables[l])}let o=e?t.filter(l=>!l.trainable):null,n=t.length;t=t.filter(l=>l.trainable),R(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:a,grads:i}=E.gradients(r,t,null,s);R(i.some(l=>l!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),R(a.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${a.rank} tensor`);let p={};return t.forEach((l,c)=>{i[c]!=null&&(p[l.name]=i[c])}),o?.forEach(l=>p[l.name]=null),{value:a,grads:p}}function er(r){return E.customGrad(r)}function od(r){if(r.filter(e=>e==null).length>0)throw new Error(`Cannot compute gradient of y=f(x) with respect to x. Make sure that
    the f you passed encloses all operations that lead from x to y.`)}var Nn=d(()=>{G();U();L();j();});function c6(r){let e={x:w(r,"x","neg")};return E.runKernel("Neg",e)}var Pe,Ys=d(()=>{G();L();O();Pe=N({neg_:c6})});function u6(r){let e={x:w(r,"x","softplus")};return E.runKernel(Ps,e)}var Ep,mb=d(()=>{G();X();L();O();Ep=N({softplus_:u6})});function m6(r){let t=w(r,"x","logSigmoid");return er(o=>({value:Pe(Ep(Pe(o))),gradFunc:a=>rt(a,Pr(Pe(o)))}))(t)}var rm,uN=d(()=>{Nn();L();te();Ys();O();Nu();mb();rm=N({logSigmoid_:m6})});function f6(r,t){let e=w(r,"a","sub"),o=w(t,"b","sub");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel("Sub",n)}var yt,Ee=d(()=>{G();ne();L();O();yt=N({sub_:f6})});function d6(r,t=-1){let e=w(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return er((n,s)=>{let i=Lr(n,t,!0),p=yt(n,i),l=yt(vt(p,"float32"),Zr(Mt(hr(p),t,!0)));return s([l]),{value:l,gradFunc:(u,m)=>{let[f]=m,h=!0,g=hr(f);return yt(u,rt(Mt(u,t,h),g))}}})(e)}var om,mN=d(()=>{Nn();L();Je();Ql();em();jl();te();O();Ee();Yr();om=N({logSoftmax_:d6})});function h6(r,t=null,e=!1){let o=w(r,"x","logSumExp"),n=Yn(t,o.shape),s=Lr(o,n,!0),a=yt(o,s),i=hr(a),p=Mt(i,n),l=Zr(p),c=ut(V(s,l.shape),l);if(e){let u=Cn(c.shape,n);return V(c,u)}return c}var $p,nd=d(()=>{L();j();Se();Xl();Ql();em();jl();O();It();Ee();Yr();$p=N({logSumExp_:h6})});function g6(r,t){let e=w(r,"a","logicalAnd","bool"),o=w(t,"b","logicalAnd","bool");Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(Cs,n)}var Uo,nm=d(()=>{G();X();L();De();O();Uo=N({logicalAnd_:g6})});function x6(r){let e={x:w(r,"x","logicalNot","bool")};return E.runKernel(Ts,e)}var Rp,sd=d(()=>{G();X();L();O();Rp=N({logicalNot_:x6})});function y6(r,t){let e=w(r,"a","logicalOr","bool"),o=w(t,"b","logicalOr","bool");Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(ws,n)}var Ap,ad=d(()=>{G();X();L();De();O();Ap=N({logicalOr_:y6})});function b6(r,t){let e=w(r,"a","logicalXor","bool"),o=w(t,"b","logicalXor","bool");return Wt(e.shape,o.shape),Uo(Ap(r,t),Rp(Uo(r,t)))}var sm,fb=d(()=>{L();De();nm();sd();ad();O();sm=N({logicalXor_:b6})});function C6(r,t,e="left"){let o=w(r,"sortedSequence","searchSorted"),n=w(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=V(o,[-1,s]),p=V(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(Pt(p.shape)>=id)throw new Error(`values tensor size must less than ${id}`);if(i.shape[1]>=id)throw new Error(`trailing dim_size must less than ${id} for int32 output type, was ${i.shape[1]}`);let l={sortedSequence:i,values:p},c={side:e};return E.runKernel(Li,l,c)}var id,Jl,pd=d(()=>{G();X();L();Ca();O();It();id=2147483648;Jl=N({searchSorted_:C6})});function db(r,t){return Jl(r,t,"left")}var fN=d(()=>{pd();});function T6(r,t,e,o,n){let s=w(r,"x","maxPool"),a=1,i=s,p=!1;s.rank===3&&(p=!0,i=V(s,[1,s.shape[0],s.shape[1],s.shape[2]])),R(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),R(tr(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),be("maxPool",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},u=E.runKernel(ui,l,c);return p?V(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var Dp,ld=d(()=>{G();X();L();j();fr();O();It();Dp=N({maxPool_:T6})});function w6(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=w(r,"x","maxPool3d"),i=a,p=!1;a.rank===4&&(p=!0,i=V(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),R(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),R(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),be("maxPool3d",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},u=E.runKernel(mi,l,c);return p?V(u,[u.shape[1],u.shape[2],u.shape[3],u.shape[4]]):u}var hb,dN=d(()=>{G();X();L();j();fr();O();It();hb=N({maxPool3d_:w6})});function S6(r,t,e,o,n=!1){let a={x:w(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},p=E.runKernel(fi,a,i);return{result:p[0],indexes:p[1]}}var gb,hN=d(()=>{G();X();L();O();gb=N({maxPoolWithArgmax_:S6})});function I6(r,t){let e=w(r,"a","maximum"),o=w(t,"b","maximum");[e,o]=Rt(e,o),e.dtype==="bool"&&(e=vt(e,"int32"),o=vt(o,"int32")),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(Ss,n)}var Fp,cd=d(()=>{G();X();ne();L();De();Je();O();Fp=N({maximum_:I6})});function N6(r,t=null,e=!1){let n={x:w(r,"x","mean")},s={axis:t,keepDims:e};return E.runKernel(di,n,s)}var Ho,am=d(()=>{G();X();L();O();Ho=N({mean_:N6})});function gr(r,t="float32"){if(t==="complex64"){let o=gr(r,"float32"),n=gr(r,"float32");return ar(o,n)}let e=Il(Pt(r),t);return E.makeTensor(e,r,t)}var im=d(()=>{G();j();Xs();});function Io(r,t="float32"){if(t==="complex64"){let o=Io(r,"float32"),n=gr(r,"float32");return ar(o,n)}let e=qc(Pt(r),t);return E.makeTensor(e,r,t)}var ud=d(()=>{G();j();Xs();im();});function xb(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=w(r,"x","meshgrid",r instanceof Gt?r.dtype:"float32");if(t===void 0)return[o];let n=w(t,"y","meshgrid",t instanceof Gt?t.dtype:"float32"),s=Pt(o.shape),a=Pt(n.shape);return e==="xy"?(o=V(o,[1,-1]),n=V(n,[-1,1]),[Lt(Io([a,1],o.dtype),o),Lt(n,Io([1,s],n.dtype))]):(o=V(o,[-1,1]),n=V(n,[1,-1]),[Lt(o,Io([1,a],o.dtype)),Lt(Io([s,1],n.dtype),n)])}var gN=d(()=>{Go();ud();It();U();L();Ca();});function v6(r,t){let e=w(r,"a","minimum"),o=w(t,"b","minimum");[e,o]=Rt(e,o),e.dtype==="bool"&&(e=vt(e,"int32"),o=vt(o,"int32")),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(Is,n)}var _p,md=d(()=>{G();X();ne();L();De();Je();O();_p=N({minimum_:v6})});function k6(r,t,e){R(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=w(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");R(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)R(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),R(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return E.runKernel(hi,a,s)}var pm,yb=d(()=>{G();X();L();j();O();pm=N({mirrorPad_:k6})});function E6(r,t){let e=w(r,"a","mod"),o=w(t,"b","mod");[e,o]=Rt(e,o);let n={a:e,b:o};return E.runKernel("Mod",n)}var lm,bb=d(()=>{G();ne();L();O();lm=N({mod_:E6})});function $6(r,t=null,e=!1){r=w(r,"x","moments");let o=Yn(t,r.shape),n=Ho(r,o,e),s=n.shape;e||(s=Cn(n.shape,o));let a=Ie(yt(vt(r,"float32"),V(n,s))),i=Ho(a,o,e);return{mean:n,variance:i}}var Cb,xN=d(()=>{L();j();Xl();Je();am();O();It();wn();Ee();Cb=N({moments_:$6})});function R6(r,t,e,o){let n=w(t,"data","multiRNNCell"),s=gn(e,"c","multiRNNCell"),a=gn(o,"h","multiRNNCell"),i=n,p=[];for(let u=0;u<r.length;u++){let m=r[u](i,s[u],a[u]);p.push(m[0]),p.push(m[1]),i=m[1]}let l=[],c=[];for(let u=0;u<p.length;u+=2)l.push(p[u]),c.push(p[u+1]);return[l,c]}var Tb,yN=d(()=>{L();O();Tb=N({multiRNNCell_:R6})});function A6(r,t,e,o=!1){let n=w(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?V(n,[1,-1]):n},l={numSamples:t,seed:e,normalized:o},c=E.runKernel(xi,p,l);return a===1?V(c,[c.size]):c}var wb,bN=d(()=>{G();X();L();O();It();wb=N({multinomial_:A6})});function D6(r,t){let e=w(r,"a","notEqual","string_or_numeric"),o=w(t,"b","notEqual","string_or_numeric");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o};return E.runKernel(vs,n)}var Op,fd=d(()=>{G();X();ne();L();De();O();Op=N({notEqual_:D6})});function F6(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:w(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return E.runKernel(wi,a,i)}var Zs,dd=d(()=>{G();X();L();O();Zs=N({oneHot_:F6})});function _6(r){let e={x:w(r,"x","onesLike")};return E.runKernel(Ti,e)}var cm,CN=d(()=>{G();X();L();O();cm=N({onesLike_:_6})});function O6(r,t){let e=w(r,"v1","outerProduct"),o=w(t,"v2","outerProduct");R(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=V(e,[-1,1]),s=V(o,[1,-1]);return Lt(n,s)}var Sb,TN=d(()=>{L();j();Go();O();It();Sb=N({outerProduct_:O6})});function P6(r,t,e=0){let o=w(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return E.runKernel(Ii,s,n)}var Mr,Pp=d(()=>{G();X();L();O();Mr=N({pad_:P6})});function L6(r,t,e=0){return R(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),Mr(r,[t],e)}var Ib,wN=d(()=>{j();O();Pp();Ib=N({pad1d_:L6})});function M6(r,t,e=0){return R(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Mr(r,t,e)}var Nb,SN=d(()=>{j();O();Pp();Nb=N({pad2d_:M6})});function B6(r,t,e=0){return R(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Mr(r,t,e)}var vb,IN=d(()=>{j();O();Pp();vb=N({pad3d_:B6})});function V6(r,t,e=0){return R(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Mr(r,t,e)}var kb,NN=d(()=>{j();O();Pp();kb=N({pad4d_:V6})});function G6(r,t,e){let o=w(r,"x","spaceToBatchND");R(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),R(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),R(o.shape.reduce((a,i,p)=>p>0&&p<=t.length?a&&(i+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return E.runKernel(Gi,n,s)}var Lp,hd=d(()=>{G();X();L();j();O();Lp=N({spaceToBatchND_:G6})});function z6(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=w(r,"x","maxPool"),p=i,l=!1;i.rank===3&&(l=!0,p=V(i,[1,i.shape[0],i.shape[1],i.shape[2]])),R(tr(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let c=Ay(p.shape,t,s,n,o),u=[c.dilationHeight,c.dilationWidth],m;o==="same"?m=U6([c.filterHeight,c.filterWidth],u):m=[[0,0],[0,0]];let f=u[0]===1&&u[1]===1,[h,g]=W6([c.inHeight,c.inWidth],u,m),x=f?o:"valid",y=f?p:Lp(p,u,h),S=(e==="avg"?()=>xp(y,t,s,x,a):()=>Dp(y,t,s,x,a))(),I=f?S:yp(S,u,g);return l?V(I,[I.shape[1],I.shape[2],I.shape[3]]):I}function W6(r,t,e){let o=e.map(c=>c[0]),n=e.map(c=>c[1]),s=r.concat(o,n),a=t.map((c,u)=>(c-s[u]%c)%c),i=n.map((c,u)=>c+a[u]),p=t.map((c,u)=>[o[u],i[u]]),l=t.map((c,u)=>[0,a[u]]);return[p,l]}function U6(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var um,Eb=d(()=>{L();j();Wf();Uf();fr();ld();O();It();hd();um=N({pool_:z6})});function H6(r,t){let e=w(r,"x","prelu"),o=w(t,"alpha","prelu"),n={x:e,alpha:o};return E.runKernel(vi,n)}var Mp,gd=d(()=>{G();X();L();O();Mp=N({prelu_:H6})});function mm(r,t=!1){console.log(r.toString(t))}var $b=d(()=>{});function q6(r,t=null,e=!1){let o=w(r,"x","prod");o.dtype==="bool"&&(o=vt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return E.runKernel(ki,n,s)}var fm,Rb=d(()=>{G();X();L();Je();O();fm=N({prod_:q6})});function K6(r,t,e,o){let n=r.map((c,u)=>w(c,`tensors${u}`,"raggedGather","int32")),s=w(t,"paramsDenseValues","raggedGather"),a=w(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},p={outputRaggedRank:o},l=E.runKernel(Ei,i,p);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}var Ab,vN=d(()=>{G();X();L();O();Ab=N({raggedGather_:K6})});function X6(r,t,e,o,n){let s=w(r,"shape","raggedTensorToTensor","int32"),a=w(t,"values","raggedTensorToTensor"),i=w(e,"defaultValue","raggedTensorToTensor",a.dtype),p=o.map((u,m)=>w(u,`tensors${m}`,"raggedTensorToTensor","int32")),l={shape:s,values:a,defaultValue:i,rowPartitionTensors:p},c={rowPartitionTypes:n};return E.runKernel($i,l,c)}var Db,kN=d(()=>{G();X();L();O();Db=N({raggedTensorToTensor_:X6})});function j6(r,t,e){let o=Pt(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return E.makeTensor(n,r,e)}var Fb,EN=d(()=>{G();j();O();Fb=N({rand_:j6})});var RN=Fr(($N,_b)=>{(function(r,t,e){function o(i){var p=this,l=a();p.next=function(){var c=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=c-(p.c=c|0)},p.c=1,p.s0=l(" "),p.s1=l(" "),p.s2=l(" "),p.s0-=l(i),p.s0<0&&(p.s0+=1),p.s1-=l(i),p.s1<0&&(p.s1+=1),p.s2-=l(i),p.s2<0&&(p.s2+=1),l=null}function n(i,p){return p.c=i.c,p.s0=i.s0,p.s1=i.s1,p.s2=i.s2,p}function s(i,p){var l=new o(i),c=p&&p.state,u=l.next;return u.int32=function(){return l.next()*4294967296|0},u.double=function(){return u()+(u()*2097152|0)*11102230246251565e-32},u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}function a(){var i=4022871197,p=function(l){l=String(l);for(var c=0;c<l.length;c++){i+=l.charCodeAt(c);var u=.02519603282416938*i;i=u>>>0,u-=i,u*=i,i=u>>>0,u-=i,i+=u*4294967296}return(i>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})($N,typeof _b=="object"&&_b,typeof define=="function"&&define)});var DN=Fr((AN,Ob)=>{(function(r,t,e){function o(a){var i=this,p="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var c=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^c^c>>>8},a===(a|0)?i.x=a:p+=a;for(var l=0;l<p.length+64;l++)i.x^=p.charCodeAt(l)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(AN,typeof Ob=="object"&&Ob,typeof define=="function"&&define)});var _N=Fr((FN,Pb)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(c^c<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:p+=a;for(var l=0;l<p.length+64;l++)i.x^=p.charCodeAt(l)|0,l==p.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(FN,typeof Pb=="object"&&Pb,typeof define=="function"&&define)});var PN=Fr((ON,Lb)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.x,c=i.i,u,m,f;return u=l[c],u^=u>>>7,m=u^u<<24,u=l[c+1&7],m^=u^u>>>10,u=l[c+3&7],m^=u^u>>>3,u=l[c+4&7],m^=u^u<<7,u=l[c+7&7],u=u^u<<13,m^=u^u<<9,l[c]=m,i.i=c+1&7,m};function p(l,c){var u,m,f=[];if(c===(c|0))m=f[0]=c;else for(c=""+c,u=0;u<c.length;++u)f[u&7]=f[u&7]<<15^c.charCodeAt(u)+f[u+1&7]<<13;for(;f.length<8;)f.push(0);for(u=0;u<8&&f[u]===0;++u);for(u==8?m=f[7]=-1:m=f[u],l.x=f,l.i=0,u=256;u>0;--u)l.next()}p(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(l.x&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(ON,typeof Lb=="object"&&Lb,typeof define=="function"&&define)});var MN=Fr((LN,Mb)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.w,c=i.X,u=i.i,m,f;return i.w=l=l+1640531527|0,f=c[u+34&127],m=c[u=u+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=c[u]=f^m,i.i=u,f+(l^l>>>16)|0};function p(l,c){var u,m,f,h,g,x=[],y=128;for(c===(c|0)?(m=c,c=null):(c=c+"\0",m=0,y=Math.max(y,c.length)),f=0,h=-32;h<y;++h)c&&(m^=c.charCodeAt((h+32)%c.length)),h===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,h>=0&&(g=g+1640531527|0,u=x[h&127]^=m+g,f=u==0?f+1:0);for(f>=128&&(x[(c&&c.length||0)&127]=-1),f=127,h=512;h>0;--h)m=x[f+34&127],u=x[f=f+1&127],m^=m<<13,u^=u<<17,m^=m>>>15,u^=u>>>12,x[f]=m^u;l.w=g,l.X=x,l.i=f}p(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(l.X&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(LN,typeof Mb=="object"&&Mb,typeof define=="function"&&define)});var VN=Fr((BN,Bb)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.b,u=i.c,m=i.d,f=i.a;return c=c<<25^c>>>7^u,u=u-m|0,m=m<<24^m>>>8^f,f=f-c|0,i.b=c=c<<20^c>>>12^u,i.c=u=u-m|0,i.d=m<<16^u>>>16^f,i.a=f-c|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):p+=a;for(var l=0;l<p.length+20;l++)i.b^=p.charCodeAt(l)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(BN,typeof Bb=="object"&&Bb,typeof define=="function"&&define)});var GN=Fr(()=>{});var WN=Fr((zN,xd)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),p=e.pow(2,s),l=p*2,c=o-1,u;function m(S,I,$){var A=[];I=I==!0?{entropy:!0}:I||{};var F=x(g(I.entropy?[S,C(t)]:S??y(),3),A),_=new f(A),M=function(){for(var B=_.g(n),z=i,W=0;B<p;)B=(B+W)*o,z*=o,W=_.g(1);for(;B>=l;)B/=2,z/=2,W>>>=1;return(B+W)/z};return M.int32=function(){return _.g(4)|0},M.quick=function(){return _.g(4)/4294967296},M.double=M,x(C(_.S),t),(I.pass||$||function(B,z,W,H){return H&&(H.S&&h(H,_),B.state=function(){return h(_,{})}),W?(e[a]=B,z):B})(M,F,"global"in I?I.global:this==e,I.state)}function f(S){var I,$=S.length,A=this,F=0,_=A.i=A.j=0,M=A.S=[];for($||(S=[$++]);F<o;)M[F]=F++;for(F=0;F<o;F++)M[F]=M[_=c&_+S[F%$]+(I=M[F])],M[_]=I;(A.g=function(B){for(var z,W=0,H=A.i,K=A.j,q=A.S;B--;)z=q[H=c&H+1],W=W*o+q[c&(q[H]=q[K=c&K+z])+(q[K]=z)];return A.i=H,A.j=K,W})(o)}function h(S,I){return I.i=S.i,I.j=S.j,I.S=S.S.slice(),I}function g(S,I){var $=[],A=typeof S,F;if(I&&A=="object")for(F in S)try{$.push(g(S[F],I-1))}catch{}return $.length?$:A=="string"?S:S+"\0"}function x(S,I){for(var $=S+"",A,F=0;F<$.length;)I[c&F]=c&(A^=I[c&F]*19)+$.charCodeAt(F++);return C(I)}function y(){try{var S;return u&&(S=u.randomBytes)?S=S(o):(S=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(S)),C(S)}catch{var I=r.navigator,$=I&&I.plugins;return[+new Date,r,$,r.screen,C(t)]}}function C(S){return String.fromCharCode.apply(0,S)}if(x(e.random(),t),typeof xd=="object"&&xd.exports){xd.exports=m;try{u=GN()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:zN,[],Math)});var Vb=Fr((nbt,UN)=>{var Y6=RN(),Z6=DN(),Q6=_N(),J6=PN(),tX=MN(),eX=VN(),Bp=WN();Bp.alea=Y6;Bp.xor128=Z6;Bp.xorwow=Q6;Bp.xorshift7=J6;Bp.xor4096=tX;Bp.tychei=eX;UN.exports=Bp});var Ub={};Vt(Ub,{TEST_EPSILON_FLOAT16:()=>HN,createVideoElement:()=>lX,encodeStrings:()=>qN,expectArrayBuffersEqual:()=>pX,expectArraysClose:()=>oX,expectArraysEqual:()=>sX,expectNumbersClose:()=>aX,expectPromiseToFail:()=>nX,expectValuesInRange:()=>iX,play:()=>cX,testEpsilon:()=>zb});function oX(r,t,e){return e==null&&(e=zb()),Gb(r,t,(o,n)=>Wb(o,n,e))}function zb(){return E.backend.floatPrecision()===32?rX:HN}function Gb(r,t,e){let o=!0;if((ke(r)||ke(t))&&(o=!1),ke(r)&&ke(t)&&(o=!0),o){let a=r.constructor.name,i=t.constructor.name;if(a!==i)throw new Error(`Arrays are of different type. Actual: ${a}. Expected: ${i}`)}if(Array.isArray(r)&&Array.isArray(t)){let a=qe(r),i=qe(t);if(!br(a,i))throw new Error(`Arrays have different shapes. Actual: [${a}]. Expected: [${i}]`)}let n=ke(r)?r:fo(r),s=ke(t)?t:fo(t);if(n.length!==s.length)throw new Error(`Arrays have different lengths actual: ${n.length} vs expected: ${s.length}.
Actual:   ${n}.
Expected: ${s}.`);for(let a=0;a<s.length;++a){let i=n[a],p=s[a];if(!e(i,p))throw new Error(`Arrays differ: actual[${a}] = ${i}, expected[${a}] = ${p}.
Actual:   ${n}.
Expected: ${s}.`)}typeof expect<"u"&&expect().nothing()}function nX(r,t){r().then(()=>t.fail(),()=>t()),typeof expect<"u"&&expect().nothing()}function sX(r,t){let e=typeof t=="string"||typeof t=="number"||typeof t=="boolean"?[t]:t;return ho(r)||ho(r[0])||ho(t)||ho(t[0])?Gb(r,e,(o,n)=>o==n):Gb(r,t,(o,n)=>Wb(o,n,0))}function aX(r,t,e){if(e==null&&(e=zb()),!Wb(r,t,e))throw new Error(`Numbers differ: actual === ${r}, expected === ${t}`);typeof expect<"u"&&expect().nothing()}function Wb(r,t,e){return!isFinite(r)&&!isFinite(t)?!0:!(isNaN(r)||isNaN(t)||Math.abs(r-t)>e)}function iX(r,t,e){for(let o=0;o<r.length;o++)if(r[o]<t||r[o]>e)throw new Error(`Value out of range:${r[o]} low: ${t}, high: ${e}`)}function pX(r,t){let e=new Float32Array(r),o=new Float32Array(t);if(e.length!==o.length)throw new Error(`Expected ArrayBuffer to be of length ${o.length}, but it was ${e.length}`);for(let n=0;n<o.length;n++)if(e[n]!==o[n])throw new Error(`Expected ArrayBuffer value at ${n} to be ${o[n]} but got ${e[n]} instead`)}function qN(r){for(let t=0;t<r.length;t++){let e=r[t];Array.isArray(e)?qN(e):r[t]=Hs(e)}return r}function lX(r){let t=document.createElement("video");return"playsInline"in t&&(t.playsInline=!0),t.muted=!0,t.loop=!0,t.style.position="fixed",t.style.left="0px",t.style.top="0px",t.preload="auto",t.appendChild(r),new Promise(e=>{t.addEventListener("loadeddata",o=>e(t)),t.load()})}async function cX(r){await r.play(),"requestVideoFrameCallback"in r&&await new Promise(t=>{r.requestVideoFrameCallback(t)})}var rX,HN,KN=d(()=>{G();L();j();rX=.001,HN=.1});var Cd,Vp,yd,bd,dm=d(()=>{Cd=Jx(Vb());Vp=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Cd.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},yd=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=Cd.alea(s.toString()),this.randn=new Vp(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},bd=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Cd.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}}});function uX(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new yd(t,e,o,n),a=ct(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Hb,XN=d(()=>{xn();O();dm();Hb=N({randomGamma_:uX})});function mX(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Vp(t,e,o,!1,n),a=ct(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var hm,qb=d(()=>{xn();O();dm();hm=N({randomNormal_:mX})});function fX(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return hm(r,0,1,t,e)}var Kb,jN=d(()=>{O();qb();Kb=N({randomStandardNormal_:fX})});function dX(r,t=0,e=1,o="float32",n){let s=ct(r,o),a=new bd(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var gm,Xb=d(()=>{xn();O();dm();gm=N({randomUniform_:dX})});function vn(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return E.runKernel(Ri,{},n)}var Td=d(()=>{G();X();});function hX(r){let e={input:w(r,"input","real")};return E.runKernel(Ai,e)}var qo,xm=d(()=>{G();X();L();O();qo=N({real_:hX})});function gX(r){let e={x:w(r,"x","reciprocal")};return E.runKernel(ks,e)}var ym,YN=d(()=>{G();X();L();O();ym=N({reciprocal_:gX})});function xX(r){let e={x:w(r,"x","relu")};return E.runKernel(Es,e)}var No,tc=d(()=>{G();X();L();O();No=N({relu_:xX})});function yX(r){let e={x:w(r,"x","relu6")};return E.runKernel($s,e)}var Gp,wd=d(()=>{G();X();L();O();Gp=N({relu6_:yX})});function bX(r,t){let o={x:w(r,"x","reverse")},n={dims:t};return E.runKernel(Oi,o,n)}var lr,Qs=d(()=>{G();X();L();O();lr=N({reverse_:bX})});function CX(r){let t=w(r,"x","reverse");return R(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),lr(t,0)}var jb,ZN=d(()=>{L();j();O();Qs();jb=N({reverse1d_:CX})});function TX(r,t){let e=w(r,"x","reverse");return R(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),lr(e,t)}var Yb,QN=d(()=>{L();j();O();Qs();Yb=N({reverse2d_:TX})});function wX(r,t){let e=w(r,"x","reverse");return R(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),lr(e,t)}var Zb,JN=d(()=>{L();j();O();Qs();Zb=N({reverse3d_:wX})});function SX(r,t){let e=w(r,"x","reverse");return R(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),lr(e,t)}var Qb,t1=d(()=>{L();j();O();Qs();Qb=N({reverse4d_:SX})});function IX(r){let e={x:w(r,"x","round")};return E.runKernel(Rs,e)}var zp,Jb=d(()=>{G();X();L();O();zp=N({round_:IX})});function NX(r){let e={x:w(r,"x","rsqrt","float32")};return E.runKernel(As,e)}var bm,e1=d(()=>{G();X();L();O();bm=N({rsqrt_:NX})});function vX(r){let e={x:w(r,"x","selu")};return E.runKernel(Ds,e)}var Cm,t0=d(()=>{G();X();L();O();Cm=N({selu_:vX})});function kX(r,t,e,o,n,s=[1,1],a="NHWC"){let i=w(r,"x","separableConv2d"),p=w(t,"depthwiseFilter","separableConv2d"),l=w(e,"pointwiseFilter","separableConv2d"),c=i,u=!1;if(i.rank===3&&(u=!0,c=V(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");R(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),R(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),R(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),R(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),R(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let m=p.shape[2],f=p.shape[3];R(l.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${l.shape[2]}.`);let h=yn(c,p,o,n,a,s),x=To(h,l,1,"valid",a);return u?V(x,[x.shape[1],x.shape[2],x.shape[3]]):x}var Tm,e0=d(()=>{L();j();Kl();Lu();O();It();Tm=N({separableConv2d_:kX})});async function EX(r,t){let e=w(r,"x","setdiff1d"),o=w(t,"y","setdiff1d");R(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),R(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),R(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let c=0;c<n.length;c++)a.has(n[c])||i++;let p=new Ht([i],e.dtype),l=new Ht([i],"int32");for(let c=0,u=0;c<n.length;c++)a.has(n[c])||(p.values[u]=n[c],l.values[u]=c,u++);return[p.toTensor(),l.toTensor()]}var r0,r1=d(()=>{U();L();j();r0=EX});function $X(r){let e={x:w(r,"x","sign")};return E.runKernel(_s,e)}var wm,o1=d(()=>{G();X();L();O();wm=N({sign_:$X})});function RX(r){let e={x:w(r,"x","sin","float32")};return E.runKernel("Sin",e)}var Sm,n1=d(()=>{G();L();O();Sm=N({sin_:RX})});function AX(r){let e={x:w(r,"x","sinh")};return E.runKernel(Fs,e)}var Im,s1=d(()=>{G();X();L();O();Im=N({sinh_:AX})});function DX(r,t,e){let o=w(r,"x","slice1d");return R(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),At(o,[t],[e])}var o0,a1=d(()=>{L();j();O();Xr();o0=N({slice1d_:DX})});function FX(r,t,e){let o=w(r,"x","slice2d");return R(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),At(o,t,e)}var n0,i1=d(()=>{L();j();O();Xr();n0=N({slice2d_:FX})});function _X(r,t,e){let o=w(r,"x","slice3d");return R(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),At(o,t,e)}var s0,p1=d(()=>{L();j();O();Xr();s0=N({slice3d_:_X})});function OX(r,t,e){let o=w(r,"x","slice4d");return R(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),At(o,t,e)}var a0,l1=d(()=>{L();j();O();Xr();a0=N({slice4d_:OX})});function PX(r,t=-1){let e=w(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return E.runKernel(Wi,o,n)}var Nm,c1=d(()=>{G();X();L();O();Nm=N({softmax_:PX})});function LX(r){R(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return E.runKernel("FFT",t)}var kn,Sd=d(()=>{G();j();O();kn=N({fft_:LX})});function MX(r){R(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return E.runKernel(ai,t)}var Ko,Id=d(()=>{G();X();j();O();Ko=N({ifft_:MX})});function BX(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=V(r,[e,t]);o=Ko(n)}else{let n=[e,2*(t-1)],s=V(qo(r),[e,t]),a=V(Sn(r),[e,t]),i=lr(At(s,[0,1],[e,t-2]),1),p=rt(lr(At(a,[0,1],[e,t-2]),1),gt(-1)),l=Yt([s,i],1),c=Yt([a,p],1),u=V(ar(l,c),[n[0],n[1]]);o=Ko(u)}if(o=qo(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=V(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Wp,i0=d(()=>{Xs();Kr();Xu();te();O();xm();It();Qs();Ke();Xr();Id();Wp=N({irfft_:BX})});function VX(r,t,e=0){let n={x:w(r,"x","split")},s={numOrSizeSplits:t,axis:e};return E.runKernel(zi,n,s)}var Qr,ec=d(()=>{G();X();L();O();Qr=N({split_:VX})});function GX(r,t){R(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let h=r.shape.map(x=>0),g=r.shape.map(x=>x);g[r.shape.length-1]=t,n=At(r,h,g),e=t}else if(t!=null&&t>e){let h=r.shape.map(g=>g);h[r.shape.length-1]=t-e,n=Yt([r,gr(h)],r.shape.length-1),e=t}else n=r;let s=he(n),a=V(ar(n,s),[o,e]),i=kn(a),p=Math.floor(e/2)+1,l=qo(i),c=Sn(i),u=Qr(l,[p,e-p],l.shape.length-1),m=Qr(c,[p,e-p],c.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=p,V(ar(u[0],m[0]),f)}var En,Nd=d(()=>{j();Xs();Kr();Xu();O();xm();It();Xr();ec();im();bn();Sd();En=N({rfft_:GX})});function zX(r,t){let e=w(r,"a","squaredDifference"),o=w(t,"b","squaredDifference");[e,o]=Rt(e,o),Wt(e.shape,o.shape);let n={a:e,b:o},s={};return E.runKernel(Ms,n,s)}var Up,vd=d(()=>{G();X();ne();L();De();O();Up=N({squaredDifference_:zX})});function WX(r,t){let e=w(r,"x","squeeze","string_or_numeric");return V(e,ey(e.shape,t).newShape)}var $n,vm=d(()=>{L();j();O();It();$n=N({squeeze_:WX})});function UX(r,t=0){let e=gn(r,"tensors","stack","string_or_numeric");R(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&R(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return E.runKernel(Si,o,n)}var Le,rc=d(()=>{G();X();L();j();O();Le=N({stack_:UX})});function HX(r,t=0){let o={x:w(r,"x","step")},n={alpha:t};return E.runKernel(Vs,o,n)}var Hp,p0=d(()=>{G();X();L();O();Hp=N({step_:HX})});function qX(r,t,e,o,n=0,s=0,a=0,i=0,p=0){let c={x:w(r,"x","stridedSlice","string_or_numeric")},u={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};return E.runKernel(ji,c,u)}var km,u1=d(()=>{G();X();L();O();km=N({stridedSlice_:qX})});function KX(r){let e={x:w(r,"x","tan","float32")};return E.runKernel("Tan",e)}var Em,m1=d(()=>{G();L();O();Em=N({tan_:KX})});function Me(r,t,e){let o=qe(r,e);return pr(r,t,o,e)}var $m=d(()=>{L();Tn();});function je(r,t){Or(r);let e=qe(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return pr(r,null,e,t)}var qp=d(()=>{L();j();Tn();});function Rn(r,t,e){if(Or(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=qe(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return pr(r,t,o,e)}var kd=d(()=>{L();j();Tn();});function Rm(r,t,e){if(Or(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=qe(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return pr(r,t,o,e)}var l0=d(()=>{L();j();Tn();});function c0(r,t,e){if(Or(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=qe(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return pr(r,t,o,e)}var f1=d(()=>{L();j();Tn();});function u0(r,t,e){if(Or(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=qe(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return pr(r,t,o,e)}var d1=d(()=>{L();j();Tn();});function m0(r,t,e){if(Or(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=qe(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,pr(r,t,o,e)}var h1=d(()=>{L();j();Tn();});function XX(r,t=1,e=!0){let o=w(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,p]=E.runKernel(ep,s,a);return{values:i,indices:p}}var Am,f0=d(()=>{G();X();L();O();Am=N({topk_:XX})});function jX(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Vp(t,e,o,!0,n),a=ct(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var d0,g1=d(()=>{xn();O();dm();d0=N({truncatedNormal_:jX})});function YX(r,t=0){let e=w(r,"x","unique","string_or_numeric");R(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=E.runKernel(op,o,n);return{values:s,indices:a}}var Dm,h0=d(()=>{G();X();L();j();O();Dm=N({unique_:YX})});function ZX(r,t,e){let o=w(r,"x","unsortedSegmentSum"),n=w(t,"segmentIds","unsortedSegmentSum","int32");R(cn(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return E.runKernel(sp,s,a)}var Fm,g0=d(()=>{G();X();L();j();O();Fm=N({unsortedSegmentSum_:ZX})});function QX(r,t=0){let e=w(r,"x","unstack","string_or_numeric");R(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return E.runKernel(np,o,n)}var cr,_m=d(()=>{G();X();L();j();O();cr=N({unstack_:QX})});function x0(r,t){return Jl(r,t,"right")}var x1=d(()=>{pd();});function y0(r,t=!0,e,o){return E.makeVariable(r,t,e,o)}var y1=d(()=>{G();});function Ed(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=ct(r,"int32"),n=ct([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}var b0=d(()=>{xn();});async function JX(r){let t=w(r,"condition","whereAsync","bool"),e=await t.data(),o=Ed(t.shape,e);return r!==t&&t.dispose(),o}var Om,C0=d(()=>{b0();L();Om=JX});async function tj(r,t,e){let o=w(r,"tensor","boolMask"),n=w(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;R(a>0,()=>"mask cannot be scalar"),Jt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let g=s;g<s+a;g++)p*=i[g];let l=i.slice(0,s).concat([p],i.slice(s+a)),c=V(o,l),u=V(n,[-1]),m=await Om(u),f=$n(m,[1]),h=Ip(c,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),c.dispose(),u.dispose(),m.dispose(),h}var b1,C1=d(()=>{L();j();Jf();It();vm();C0();b1=tj});function ej(){P().set("PROD",!0)}function rj(){P().set("DEBUG",!0)}function oj(){P().set("DEPRECATION_WARNINGS_ENABLED",!1),console.warn("TensorFlow.js deprecation warnings have been disabled.")}function T1(r){P().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}function nj(){E.disposeVariables()}function vo(){return E}function sj(){return E.memory()}function aj(r){return E.profile(r)}function kt(r,t){return E.tidy(r,t)}function Ce(r){mu(r).forEach(e=>e.dispose())}function Ir(r){return E.keep(r)}function ij(r){return E.time(r)}function pj(r){return E.setBackend(r)}function lj(){return E.ready()}function cj(){return E.backendName}function uj(r){E.removeBackend(r)}function mj(r){return E.findBackend(r)}function fj(r){return E.findBackendFactory(r)}function Pm(r,t,e=1){return E.registerBackend(r,t,e)}function dj(){return E.backend}function hj(r,t){P().setPlatform(r,t)}var Jr=d(()=>{G();He();U();ne();gI(T1)});function gj(r,t,e){let o=w(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),R(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{R(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?kt(()=>{let a=qo(o),i=Sn(o);return a=E.runKernel(hn,{x:a},s),i=E.runKernel(hn,{x:i},s),e&&(i=Pe(i)),ar(a,i)}):E.runKernel(hn,n,s)}var An,Lm=d(()=>{G();Jr();X();L();j();Xs();Xu();Ys();O();xm();An=N({transpose_:gj})});function xj(r,t,e,o,n=!0){let s=w(r,"v","movingAverage"),a=w(t,"x","movingAverage"),i=w(e,"decay","movingAverage");Cy(s,a),R(br(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=gt(1),l=yt(p,i),c=rt(yt(a,s),l);if(n){R(o!=null,()=>"When using zeroDebias: true, step is required.");let u=w(o,"step","movingAverage");c=Ft(c,yt(p,jr(i,u)))}return ut(s,c)}var w1,S1=d(()=>{ne();L();j();Se();ir();te();O();Yl();Ke();Ee();w1=N({movingAverage_:xj})});var Rd={};Vt(Rd,{calculateShapes:()=>I1,validateInput:()=>$d,validateUpdateShape:()=>T0});function T0(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function $d(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}T0(e,t,r)}function I1(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let u=n;u<s;++u)a*=e[u];let i=n<1?1:n,p=Pt(t.shape)/i,l=[...Lo(e.slice(0,n)),1],c=Pt(e);return{sliceRank:n,numUpdates:p,sliceSize:a,strides:l,outputSize:c}}var Ad=d(()=>{j()});function yj(r,t,e){let o=w(r,"indices","scatterND","int32"),n=w(t,"updates","scatterND");$d(n,o,e);let s={indices:o,updates:n},a={shape:e};return E.runKernel(Pi,s,a)}var N1,v1=d(()=>{G();X();L();O();Ad();N1=N({scatterND_:yj})});function k1(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}var E1=d(()=>{});function Cj(r,t,e,o=0){let n=w(r,"sparseIndices","sparseToDense","int32"),s=w(t,"sparseValues","sparseToDense","string_or_numeric"),a=w(o,"defaultValue","sparseToDense",s.dtype);k1(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},p={outputShape:e};return E.runKernel(Xi,i,p)}var $1,R1=d(()=>{G();X();E1();L();O();$1=N({sparseToDense_:Cj})});function Tj(r,t){let e=w(t,"indices","gatherND","int32"),n={params:w(r,"x","gatherND","string_or_numeric"),indices:e};return E.runKernel(si,n)}var A1,D1=d(()=>{G();X();L();O();A1=N({gatherND_:Tj})});function F1(r,t){if(t==null)return r.shape.slice();if(br(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}var _1=d(()=>{j();});function wj(r,t,e,o){let n=w(r,"x","dropout");if(R(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),R(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Gt?n.clone():n;let s=F1(n,e),a=1-t,i=Ft(Sp(ut(gm(s,0,1,"float32",o),a)),a);return rt(n,i)}var O1,P1=d(()=>{U();L();j();Se();ir();_1();ib();te();O();Xb();O1=N({dropout_:wj})});function Dd(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function oc(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return je(n,"float32")}var Mm=d(()=>{qp();});async function Sj(r,t,e=1){let o=w(r,"predictions","inTopK"),n=w(t,"targets","inTopK");R(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),R(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Jt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];R(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[p,l]=[a.length/s,s],c=ry("bool",p);for(let u=0;u<p;u++){let m=u*l,f=a.subarray(m,m+l),h=[];for(let g=0;g<f.length;g++)h.push({value:f[g],index:g});h.sort((g,x)=>x.value-g.value),c[u]=0;for(let g=0;g<e;g++)if(h[g].index===i[u]){c[u]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),Me(c,n.shape,"bool")}var L1,M1=d(()=>{L();j();$m();L1=Sj});function Ij(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=V(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=V(t,[1,t.shape[0],t.shape[1],t.shape[2]])),R(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),R(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),R(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let l=s==="NHWC"?i.shape[3]:i.shape[1],c=s==="NHWC"?p.shape[3]:p.shape[1];R(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),R(c===e[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${e[3]}).`),be("conv2dDerFilter",n,a);let u={x:i,dy:p},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return E.runKernel(Oa,u,m)}var B1,V1=d(()=>{G();X();j();fr();O();It();B1=N({conv2DBackpropFilter_:Ij})});function Kp(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return rt(r,Hp(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Xp(r,t){let e=t,o=Xf(r.shape,t.shape);return o.length>0&&(e=Mt(e,o)),V(e,r.shape)}function jp(r,t,e,o){if(t==="linear")return r;if(t==="relu")return No(r);if(t==="elu")return wp(r);if(t==="relu6")return Gp(r);if(t==="prelu")return Mp(r,e);if(t==="leakyrelu")return vp(r,o);if(t==="sigmoid")return Pr(r);throw new Error(`Unknown fused activation ${t}.`)}var Yp,nc=d(()=>{De();Yf();ed();te();gd();tc();wd();It();Nu();p0();Yr();Yp=(r,t)=>!(r>0)||t==="linear"});function Nj({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:l,leakyreluAlpha:c}){if(p=p||"linear",Yp(E.state.gradientDepth,p)===!1){R(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let A=To(r,t,e,o,n,s,a);return i!=null&&(A=ut(A,i)),jp(A,p,l,c)}let u=w(r,"x","conv2d","float32"),m=w(t,"filter","conv2d","float32"),f=u,h=!1;u.rank===3&&(h=!0,f=V(u,[1,u.shape[0],u.shape[1],u.shape[2]])),R(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),R(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),be("fused conv2d",o,a);let g=n==="NHWC"?f.shape[3]:f.shape[1];R(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),R(tr(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let x=gp(f.shape,m.shape,e,s,o,a),y;i!=null&&(y=w(i,"bias","fused conv2d"),[y]=Rt(y,u),n==="NHWC"?Wt(x.outShape,y.shape):(R(y.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${y.shape.length}.`),R(y.shape.length===0||y.shape[0]===x.outChannels||y.shape[0]===1,()=>`Error in fused conv2d: bias shape (${y.shape}) is not compatible with the number of output channels (${x.outChannels})`)));let C;if(l!=null){let A=l.shape;if(R(A.length<=1||A.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${A.length}.`),A.length===1)R(A[0]===1||A[0]===x.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the number of output channels (${x.outChannels}).`);else if(A.length===3)try{Wt(A,x.outShape)}catch{let _=`Error in fused conv2d: PReLU activation weights (${A}) is not compatible with the output shape of the conv2d (${x.outShape}).`;throw Error(_)}C=w(l,"prelu weights","fused conv2d")}let S=(A,F)=>{R(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[_,M,B,z]=F,W=Kp(A,B,p);R(hp(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let H=qf(M.shape,W,_,e,o),K=B1(M,W,_.shape,e,o),q=[H,K];if(z!=null){let Q=Xp(z,W);q.push(Q)}return q},I={x:f,filter:m,bias:y,preluActivationWeights:C},$={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?er((F,_,M)=>{let B=E.runKernel(zs,I,$);return M([_,F,B]),h&&(B=V(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:S}})(f,m):er((F,_,M,B)=>{let z=E.runKernel(zs,I,$);return B([_,F,z,M]),h&&(z=V(z,[z.shape[1],z.shape[2],z.shape[3]])),{value:z,gradFunc:S}})(f,m,y)}var G1,z1=d(()=>{G();Nn();X();ne();L();j();Se();De();Kl();V1();Hy();fr();nc();O();It();G1=N({fusedConv2d_:Nj})});function vj(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=V(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=V(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:i,dy:p},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return E.runKernel(qa,l,c)}var W1,U1=d(()=>{G();X();O();It();W1=N({depthwiseConv2dNativeBackpropFilter_:vj})});function kj(r,t,e,o,n,s=[1,1],a){let i=t,p=!1;t.rank===3&&(p=!0,i=V(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:i,filter:e},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},u=E.runKernel(Ka,l,c);return p?V(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var H1,q1=d(()=>{G();X();O();It();H1=N({depthwiseConv2dNativeBackpropInput_:kj})});function Ej({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:l,leakyreluAlpha:c}){if(Yp(E.state.gradientDepth,p)===!1){let $=yn(r,t,e,o,n,s,a);return i!=null&&($=ut($,i)),jp($,p,l,c)}let u=w(r,"x","depthwiseConv2d","float32"),m=w(t,"filter","depthwiseConv2d","float32"),f=u,h=!1;u.rank===3&&(h=!0,f=V(u,[1,u.shape[0],u.shape[1],u.shape[2]])),R(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),R(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),R(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),R(tr(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),be("fused depthwiseConv2d",o,a);let g=gp(f.shape,m.shape,e,s,o,a,!0),x;i!=null&&(x=w(i,"bias","fused conv2d"),[x]=Rt(x,u),Wt(g.outShape,x.shape));let y;l!=null&&(y=w(l,"prelu weights","fused depthwiseConv2d"));let C=($,A)=>{R(hp(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[F,_,M,B]=A,z=Kp($,M,p),W=H1(_.shape,z,F,e,o,s,a),H=W1(_,z,F.shape,e,o,s,a);if(B!=null){let K=Xp(x,z);return[W,H,K]}return[W,H]},S={x:f,filter:m,bias:x,preluActivationWeights:y},I={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?er((A,F,_)=>{let M=E.runKernel(Ws,S,I);return _([F,A,M]),h&&(M=V(M,[M.shape[1],M.shape[2],M.shape[3]])),{value:M,gradFunc:C}})(f,m):er((A,F,_,M)=>{let B=E.runKernel(Ws,S,I);return M([F,A,B,_]),h&&(B=V(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:C}})(f,m,x)}var K1,X1=d(()=>{G();Nn();X();ne();L();j();Se();De();fr();Lu();U1();q1();nc();O();It();K1=N({fusedDepthwiseConv2d_:Ej})});function $j({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(Yp(E.state.gradientDepth,s)===!1){let z=Lt(r,t,e,o);return n!=null&&(z=ut(z,n)),jp(z,s,a,i)}let p=w(r,"a","fused matMul"),l=w(t,"b","fused matMul");[p,l]=Rt(p,l);let c=e?p.shape[p.rank-2]:p.shape[p.rank-1],u=o?l.shape[l.rank-1]:l.shape[l.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=o?l.shape[l.rank-2]:l.shape[l.rank-1],h=p.shape.slice(0,-2),g=l.shape.slice(0,-2),x=Pt(h),y=Pt(g);R(c===u,()=>`Error in fused matMul: inner shapes (${c}) and (${u}) of Tensors with shapes ${p.shape} and ${l.shape} and transposeA=${e} and transposeB=${o} must match.`);let S=Wt(p.shape.slice(0,-2),l.shape.slice(0,-2)).concat([m,f]),I=e?V(p,[x,c,m]):V(p,[x,m,c]),$=o?V(l,[y,f,u]):V(l,[y,u,f]),A;n!=null&&(A=w(n,"bias","fused matMul"),[A]=Rt(A,p),Wt(S,A.shape));let F;a!=null&&(F=w(a,"prelu weights","fused matMul"));let _=(z,W)=>{let[H,K,q,Q]=W,J=Kp(V(z,q.shape),q,s),Y,tt;if(!e&&!o?(Y=Lt(J,K,!1,!0),tt=Lt(H,J,!0,!1)):!e&&o?(Y=Lt(J,K,!1,!1),tt=Lt(J,H,!0,!1)):e&&!o?(Y=Lt(K,J,!1,!0),tt=Lt(H,J,!1,!1)):(Y=Lt(K,J,!0,!0),tt=Lt(J,H,!0,!0)),n!=null){let ot=Xp(Q,J);return[Y,tt,ot]}else return[Y,tt]},M={a:I,b:$,bias:A,preluActivationWeights:F},B={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?er((W,H,K)=>{let q=E.runKernel(Gs,M,B);return K([W,H,q]),{value:V(q,S),gradFunc:_}})(I,$):er((W,H,K,q)=>{let Q=E.runKernel(Gs,M,B);return q([W,H,Q,K]),{value:V(Q,S),gradFunc:_}})(I,$,A)}var j1,Y1=d(()=>{G();Nn();X();ne();L();j();Se();De();nc();Go();O();It();j1=N({fusedMatMul_:$j})});var Fd={};Vt(Fd,{conv2d:()=>G1,depthwiseConv2d:()=>K1,matMul:()=>j1});var Z1=d(()=>{z1();X1();Y1();});function Rj(r){return oc(r,.54,.46)}var Q1,J1=d(()=>{O();Mm();Q1=N({hammingWindow_:Rj})});function Aj(r){return oc(r,.5,.5)}var _d,w0=d(()=>{O();Mm();_d=N({hannWindow_:Aj})});function Dj(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(At(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,p=Yt([At(r,s,t-i),Co([i],n)]);a.push(p),s+=e}return a.length===0?Rn([],[0,t]):V(Yt(a),[a.length,t])}var Od,S0=d(()=>{Kr();ql();O();It();Xr();kd();Od=N({frame_:Dj})});function Fj(r,t,e,o,n=_d){o==null&&(o=Dd(t));let s=Od(r,t,e),a=rt(s,n(t));return En(a,o)}var tv,ev=d(()=>{te();O();Mm();Nd();S0();w0();tv=N({stft_:Fj})});function _j(r,t,e,o,n="bilinear",s=0){let a=w(r,"image","cropAndResize"),i=w(t,"boxes","cropAndResize","float32"),p=w(e,"boxInd","cropAndResize","int32"),l=i.shape[0];R(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),R(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${i.shape}.`),R(p.rank===1&&p.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${i.shape}.`),R(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),R(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),R(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let c={image:a,boxes:i,boxInd:p},u={method:n,extrapolationValue:s,cropSize:o};return E.runKernel(za,c,u)}var rv,ov=d(()=>{G();X();L();j();O();rv=N({cropAndResize_:_j})});function Oj(r){let t=w(r,"image","flipLeftRight","float32");R(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return E.runKernel(ri,e,{})}var nv,sv=d(()=>{G();X();L();j();O();nv=N({flipLeftRight_:Oj})});function Pj(r){let t=w(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];R(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),R(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,So(t,n)}var av,iv=d(()=>{L();j();O();Hu();av=N({grayscaleToRGB_:Pj})});function Lj(r,t,e=0,o=.5){let n=w(r,"image","rotateWithOffset","float32");R(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return E.runKernel(ip,s,a)}var pv,lv=d(()=>{G();X();L();j();O();pv=N({rotateWithOffset_:Lj})});function to(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),R(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),R(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),R(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),R(t.rank===1,()=>"scores must be a 1D tensor"),R(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),R(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}var Zp=d(()=>{j();});function Mj(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppression","float32"),a=w(t,"scores","nonMaxSuppression","float32"),i=to(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return E.runKernel(yi,{boxes:s,scores:a},p)}var cv,uv=d(()=>{G();X();L();Zp();O();cv=N({nonMaxSuppression_:Mj})});function mv(r,t,e){let o=Bj(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function Bj(r,t,e){return Gj(r,t,e||Vj)}function Vj(r,t){return r>t?1:r<t?-1:0}function Gj(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}var fv=d(()=>{});function Pd(r,t,e,o,n){return I0(r,t,e,o,n,0)}function Ld(r,t,e,o,n,s){return I0(r,t,e,o,n,0,!1,s,!0)}function Md(r,t,e,o,n,s){return I0(r,t,e,o,n,s,!0)}function I0(r,t,e,o,n,s,a=!1,i=!1,p=!1){let l=[];for(let x=0;x<t.length;x++)t[x]>n&&l.push({score:t[x],boxIndex:x,suppressBeginIndex:0});l.sort(dv);let c=s>0?-.5/s:0,u=[],m=[];for(;u.length<e&&l.length>0;){let x=l.pop(),{score:y,boxIndex:C,suppressBeginIndex:S}=x;if(y<n)break;let I=!1;for(let $=u.length-1;$>=S;--$){let A=zj(r,C,u[$]);if(A>=o){I=!0;break}if(x.score=x.score*Wj(o,c,A),x.score<=n)break}x.suppressBeginIndex=u.length,I||(x.score===y?(u.push(C),m.push(x.score)):x.score>n&&mv(l,x,dv))}let f=u.length,h=e-f;i&&h>0&&(u.push(...new Array(h).fill(0)),m.push(...new Array(h).fill(0)));let g={selectedIndices:u};return a&&(g.selectedScores=m),p&&(g.validOutputs=f),g}function zj(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),p=Math.max(o[1],o[3]),l=Math.min(n[0],n[2]),c=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(p-a),h=(u-l)*(m-c);if(f<=0||h<=0)return 0;let g=Math.max(s,l),x=Math.max(a,c),y=Math.min(i,u),C=Math.min(p,m),S=Math.max(y-g,0)*Math.max(C-x,0);return S/(f+h-S)}function Wj(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function dv(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}var Bm=d(()=>{fv();});async function Uj(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=w(r,"boxes","nonMaxSuppressionAsync"),a=w(t,"scores","nonMaxSuppressionAsync"),i=to(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),l=p[0],c=p[1],{selectedIndices:u}=Pd(l,c,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),je(u,"int32")}var hv,gv=d(()=>{Bm();L();Zp();qp();hv=Uj});function Hj(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppression"),i=w(t,"scores","nonMaxSuppression"),p=to(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let l={boxes:a,scores:i},c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},u=E.runKernel(Ci,l,c);return{selectedIndices:u[0],selectedScores:u[1]}}var xv,yv=d(()=>{G();X();L();Zp();O();xv=N({nonMaxSuppressionWithScore_:Hj})});async function qj(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=w(r,"boxes","nonMaxSuppressionAsync"),i=w(t,"scores","nonMaxSuppressionAsync"),p=to(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let l=await Promise.all([a.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:m,selectedScores:f}=Md(c,u,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:je(m,"int32"),selectedScores:je(f)}}var bv,Cv=d(()=>{Bm();L();Zp();qp();bv=qj});function Kj(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppression"),i=w(t,"scores","nonMaxSuppression"),p=to(a,i,e,o,n,null),l=p.maxOutputSize,c=p.iouThreshold,u=p.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:l,iouThreshold:c,scoreThreshold:u,padToMaxOutputSize:s},h=E.runKernel(bi,m,f);return{selectedIndices:h[0],validOutputs:h[1]}}var Tv,wv=d(()=>{G();X();L();Zp();O();Tv=N({nonMaxSuppressionPadded_:Kj})});async function Xj(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=w(r,"boxes","nonMaxSuppressionAsync"),i=w(t,"scores","nonMaxSuppressionAsync"),p=to(a,i,e,o,n,null),l=p.maxOutputSize,c=p.iouThreshold,u=p.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:h,validOutputs:g}=Ld(m,f,l,c,u,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:je(h,"int32"),validOutputs:gt(g,"int32")}}var Sv,Iv=d(()=>{Bm();L();Zp();Ke();qp();Sv=Xj});function jj(r,t,e=!1,o=!1){let n=w(r,"images","resizeBilinear");R(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),R(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),R(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=V(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},l=E.runKernel(_i,i,p);return a?V(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Bd,N0=d(()=>{G();X();L();j();O();It();Bd=N({resizeBilinear_:jj})});function Yj(r,t,e=!1,o=!1){let n=w(r,"images","resizeNearestNeighbor");R(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),R(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),R(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),R(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=V(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},l=E.runKernel(Fi,i,p);return a?V(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Vd,v0=d(()=>{G();X();L();j();O();It();Vd=N({resizeNearestNeighbor_:Yj})});function Zj(r,t="binary",e=!1,o=.5){let n=w(r,"image","threshold"),s=.2989,a=.587,i=.114,p=n.shape[0]*n.shape[1],l=rt(je([o]),255),c,u,m,f;if(R(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),R(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),R(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),R(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[c,u,m]=Qr(n,[1,1,1],-1);let x=rt(c,s),y=rt(u,a),C=rt(m,i);f=ut(ut(x,y),C)}else f=r;if(t==="otsu"){let x=vu(vt(zp(f),"int32"),Me([]),256);l=Qj(x,p)}let h=e?In(f,l):Wo(f,l);return vt(rt(h,255),"int32")}function Qj(r,t){let e=je([-1]),o=je([0]),n=je([0]),s,a,i,p,l,c;for(let u=0;u<r.size-1;u++){s=At(r,0,u+1),a=At(r,u+1),l=Ft(Mt(s),t),c=Ft(Mt(a),t);let m=Mt(rt(s,vn(0,s.size)));i=Ft(m,Mt(s));let f=Co(a.shape,s.size),h=ut(vn(0,a.size),f),g=rt(a,h);p=Ft(Mt(g),Mt(a));let x=yt(i,p),y=yt(i,p),C=rt(l,c);n=rt(rt(C,x),y);let S=Wo(n,o);o=wr(S,n,o),e=wr(S,je([u]),e)}return e}var Nv,vv=d(()=>{qp();O();Je();ec();By();Ju();Ku();Yr();Se();te();ir();Ee();Jb();Tp();ql();Xr();Td();$m();j();L();Nv=N({threshold_:Zj})});function Jj(r,t,e="nearest",o="constant",n=0,s){let a=w(r,"image","transform","float32"),i=w(t,"transforms","transform","float32");R(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),R(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),R(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:i},l={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return E.runKernel(rp,p,l)}var kv,Ev=d(()=>{G();X();L();j();O();kv=N({transform_:Jj})});function t5(r,t,e){R(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),R(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=w(r,"a","bandPart");R(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=V(vn(0,s,1,"int32"),[-1,1]),p=vn(0,a,1,"int32"),l=yt(i,p),c=Uo(In(l,gt(+t,"int32")),Np(l,gt(-e,"int32"))),u=gr([s,a],o.dtype);return V(Le(cr(V(o,[-1,s,a])).map(m=>wr(c,m,u))),n)}var $v,Rv=d(()=>{L();j();td();Ju();nm();O();Td();It();Ke();rc();Ee();_m();Tp();im();$v=N({bandPart_:t5})});function e5(r){let t;if(Array.isArray(r)){t=!1,R(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)R(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=Qr(r,r.shape[0],0).map(n=>$n(n,[0]));R(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(E.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=rt(Mt(rt(e[a],s)),e[a]);s=yt(s,i)}return Ft(s,zo(s,"euclidean"))}));return t?Le(e,0):e}var Av,Dv=d(()=>{G();j();ir();te();zu();O();ec();vm();rc();Ee();Yr();Av=N({gramSchmidt_:e5})});function r5(r,t=!1){if(R(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return Fv(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,l)=>p*l),o=cr(V(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(p=>{let[l,c]=Fv(p,t);n.push(l),s.push(c)});let a=V(Le(n,0),r.shape),i=V(Le(s,0),r.shape);return[a,i]}}function Fv(r,t=!1){return E.tidy(()=>{R(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=qu(e),s=dr(r),a=Rn([[1]],[1,1]),i=dr(a),p=e>=o?o:e;for(let l=0;l<p;++l){let c=s,u=i,m=n;[i,s,n]=E.tidy(()=>{let f=At(s,[l,l],[e-l,1]),h=zo(f),g=At(s,[l,l],[1,1]),x=wr(Wo(g,0),Rn([[-1]]),Rn([[1]])),y=yt(g,rt(x,h)),C=Ft(f,y);C.shape[0]===1?i=dr(a):i=Yt([a,At(C,[1,0],[C.shape[0]-1,C.shape[1]])],0);let S=Pe(Ft(Lt(x,y),h)),I=At(s,[l,0],[e-l,o]),$=rt(S,i),A=An(i);if(l===0)s=yt(I,Lt($,Lt(A,I)));else{let M=yt(I,Lt($,Lt(A,I)));s=Yt([At(s,[0,0],[l,o]),M],0)}let F=An($),_=At(n,[0,l],[e,n.shape[1]-l]);if(l===0)n=yt(_,Lt(Lt(_,i),F));else{let M=yt(_,Lt(Lt(_,i),F));n=Yt([At(n,[0,0],[e,l]),M],1)}return[i,s,n]}),Ce([c,u,m])}return!t&&e>o&&(n=At(n,[0,0],[e,o]),s=At(s,[0,0],[o,o])),[n,s]})}var _v,Ov=d(()=>{G();Jr();j();Ul();Kr();ir();ab();Ku();Go();te();Ys();zu();O();It();Xr();rc();Ee();kd();Lm();_m();Tp();_v=N({qr_:r5})});var ce,ko=d(()=>{(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(ce||(ce={}))});function o5(r,t,e=ce.SUM_BY_NONZERO_WEIGHTS){let o=w(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=w(t,"weights","computeWeightedLoss"));let s=n==null?o:rt(o,n);if(e===ce.NONE)return s;if(e===ce.SUM)return Mt(s);if(e===ce.MEAN){if(n==null)return Ho(s);{let a=o.size/n.size,i=Ft(Mt(s),Mt(n));return a>1?Ft(i,gt(a)):i}}if(e===ce.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Ft(Mt(s),gt(o.size));{let a=rt(n,Io(o.shape)),i=vt(Mt(Op(a,gt(0))),"float32");return Ft(Mt(s),i)}}throw Error(`Unknown reduction: ${e}`)}var Ye,Xo=d(()=>{L();Je();ir();ko();am();te();fd();ud();O();Ke();Yr();Ye=N({computeWeightedLoss_:o5})});function n5(r,t,e,o=ce.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"labels","absoluteDifference"),s=w(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=w(e,"weights","absoluteDifference")),Jt(n.shape,s.shape,"Error in absoluteDifference: ");let i=we(yt(n,s));return Ye(i,a,o)}var Pv,Lv=d(()=>{L();j();fp();ko();O();Ee();Xo();Pv=N({absoluteDifference_:n5})});function s5(r,t,e,o,n=ce.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","cosineDistance"),a=w(t,"predictions","cosineDistance"),i=null;o!=null&&(i=w(o,"weights","cosineDistance")),Jt(s.shape,a.shape,"Error in cosineDistance: ");let p=gt(1),l=yt(p,Mt(rt(s,a),e,!0));return Ye(l,i,n)}var Mv,Bv=d(()=>{L();j();ko();te();O();Ke();Ee();Yr();Xo();Mv=N({cosineDistance_:s5})});function a5(r,t,e,o=ce.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"labels","hingeLoss"),s=w(t,"predictions","hingeLoss"),a=null;e!=null&&(a=w(e,"weights","hingeLoss")),Jt(n.shape,s.shape,"Error in hingeLoss: ");let i=gt(1);n=yt(rt(gt(2),n),i);let p=No(yt(i,rt(n,s)));return Ye(p,a,o)}var Vv,Gv=d(()=>{L();j();ko();te();O();tc();Ke();Ee();Xo();Vv=N({hingeLoss_:a5})});function i5(r,t,e,o=1,n=ce.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","huberLoss"),a=w(t,"predictions","huberLoss"),i=null;e!=null&&(i=w(e,"weights","huberLoss")),Jt(s.shape,a.shape,"Error in huberLoss: ");let p=gt(o),l=we(yt(a,s)),c=_p(l,p),u=yt(l,c),m=ut(rt(gt(.5),Ie(c)),rt(p,u));return Ye(m,i,n)}var zv,Wv=d(()=>{L();j();fp();Se();ko();md();te();O();Ke();wn();Ee();Xo();zv=N({huberLoss_:i5})});function p5(r,t,e,o=1e-7,n=ce.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"labels","logLoss"),a=w(t,"predictions","logLoss"),i=null;e!=null&&(i=w(e,"weights","logLoss")),Jt(s.shape,a.shape,"Error in logLoss: ");let p=gt(1),l=gt(o),c=Pe(rt(s,Zr(ut(a,l)))),u=rt(yt(p,s),Zr(ut(yt(p,a),l))),m=yt(c,u);return Ye(m,i,n)}var Uv,Hv=d(()=>{L();j();Se();em();ko();te();Ys();O();Ke();Ee();Xo();Uv=N({logLoss_:p5})});function l5(r,t,e,o=ce.SUM_BY_NONZERO_WEIGHTS){let n=w(r,"labels","meanSquaredError"),s=w(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=w(e,"weights","meanSquaredError")),Jt(n.shape,s.shape,"Error in meanSquaredError: ");let i=Up(n,s);return Ye(i,a,o)}var qv,Kv=d(()=>{L();j();ko();O();vd();Xo();qv=N({meanSquaredError_:l5})});function c5(r,t){let e=w(r,"labels","sigmoidCrossEntropyWithLogits"),o=w(t,"logits","sigmoidCrossEntropyWithLogits");Jt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=No(o),s=rt(o,e),a=kp(hr(Pe(we(o))));return ut(yt(n,s),a)}function u5(r,t,e,o=0,n=ce.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"multiClassLabels","sigmoidCrossEntropy"),a=w(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=w(e,"weights","sigmoidCrossEntropy")),Jt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let l=gt(o),c=gt(1),u=gt(.5);s=ut(rt(s,yt(c,l)),rt(u,l))}let p=c5(s,a);return Ye(p,i,n)}var Xv,jv=d(()=>{L();j();fp();Se();Ql();ub();ko();te();Ys();O();tc();Ke();Ee();Xo();Xv=N({sigmoidCrossEntropy_:u5})});function m5(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return er((n,s,a)=>{let p=$p(s,[e],!0),l=yt(vt(s,"float32"),p);a([n,l]);let c=Pe(rt(l,n));return{value:Mt(c,[e]),gradFunc:(f,h)=>{let[g,x]=h,y=Cn(f.shape,[e]);return[rt(V(f,y),yt(vt(g,"float32"),hr(x))),rt(V(f,y),yt(hr(x),vt(g,"float32")))]}}})(r,t)}function f5(r,t,e,o=0,n=ce.SUM_BY_NONZERO_WEIGHTS){let s=w(r,"onehotLabels","softmaxCrossEntropy"),a=w(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=w(e,"weights","softmaxCrossEntropy")),Jt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let l=gt(o),c=gt(1),u=gt(s.shape[1]);s=ut(rt(s,yt(c,l)),Ft(l,u))}let p=m5(s,a);return Ye(p,i,n)}var Yv,Zv=d(()=>{Nn();L();j();Se();Xl();Je();ir();Ql();nd();ko();te();Ys();O();It();Ke();Ee();Yr();Xo();Yv=N({softmaxCrossEntropy_:f5})});function d5(r,t,e,o){let n=w(r,"indices","sparseFillEmptyRows","int32"),s=w(t,"values","sparseFillEmptyRows"),a=w(e,"denseShape","sparseFillEmptyRows","int32"),i=w(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let p={indices:n,values:s,denseShape:a,defaultValue:i},l=E.runKernel(Ui,p);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}var Qv,Jv=d(()=>{G();X();L();O();Qv=N({sparseFillEmptyRows_:d5})});function h5(r,t,e){let o=w(r,"inputIndices","sparseReshape","int32"),n=w(t,"inputShape","sparseReshape","int32"),s=w(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=E.runKernel(Hi,a);return{outputIndices:i[0],outputShape:i[1]}}var tk,ek=d(()=>{G();X();L();O();tk=N({sparseReshape_:h5})});function g5(r,t,e){let o=w(r,"data","sparseSegmentMean"),n=w(t,"indices","sparseSegmentMean","int32"),s=w(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return E.runKernel(qi,a)}var rk,ok=d(()=>{G();X();L();O();rk=N({sparseSegmentMean_:g5})});function x5(r,t,e){let o=w(r,"data","sparseSegmentSum"),n=w(t,"indices","sparseSegmentSum","int32"),s=w(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return E.runKernel(Ki,a)}var nk,sk=d(()=>{G();X();L();O();nk=N({sparseSegmentSum_:x5})});function y5(r,t,e,o,n,s,a,i){let p=w(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let l=w(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let c={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},u={data:p,dataSplits:l},m=E.runKernel(Yi,u,c);return{nGrams:m[0],nGramsSplits:m[1]}}var ak,ik=d(()=>{G();X();L();O();ak=N({stringNGrams_:y5})});function b5(r,t,e=!0){let o=w(r,"input","stringSplit","string"),n=w(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=E.runKernel(Zi,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var pk,lk=d(()=>{G();X();L();O();pk=N({stringSplit_:b5})});function C5(r,t){let e=w(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return E.runKernel(Qi,n,o)}var ck,uk=d(()=>{G();X();L();O();ck=N({stringToHashBucketFast_:C5})});var mk,Gd,fk,dk,hk,gk,xk,wt=d(()=>{fp();CI();TI();Se();wI();Ny();vy();ky();Ey();SI();II();NI();$y();vI();Wf();$I();RI();Uf();Hl();FI();_I();OI();By();PI();Hf();xn();Je();LI();MI();Ul();Xs();Kr();BI();VI();GI();zI();Uy();Kl();qy();WI();qI();KI();XI();jy();Yy();jI();Qy();Lu();YI();tb();ir();eb();rb();QI();Yf();jf();JI();sb();Ql();Qf();rN();ab();ql();ib();Kf();Jf();Ku();td();Xu();oN();nN();sN();ed();pb();Ju();aN();cb();em();ub();uN();mN();nd();nm();sd();ad();fb();fN();Go();jl();ld();dN();hN();cd();am();gN();Zf();md();yb();bb();xN();te();yN();bN();Ys();fd();dd();ud();CN();TN();Pp();wN();SN();IN();NN();Eb();Yl();gd();$b();Rb();vN();kN();EN();XN();qb();jN();Xb();Td();xm();YN();tc();wd();It();Qs();ZN();QN();JN();t1();Jb();e1();Ke();t0();e0();r1();Nu();o1();n1();s1();Xr();a1();i1();p1();l1();c1();mb();hd();Sd();Id();i0();Nd();ec();Zl();wn();vd();vm();rc();p0();u1();Ee();Yr();m1();_y();$m();qp();kd();l0();f1();d1();h1();Hu();f0();g1();h0();g0();_m();x1();y1();Tp();C0();im();bn();C1();Lm();zu();S1();v1();pd();R1();D1();P1();Mm();M1();O();Nd();Sd();Id();i0();Z1();J1();w0();S0();ev();ov();sv();iv();lv();uv();gv();yv();Cv();wv();Iv();N0();v0();vv();Ev();Rv();Dv();Ov();Lv();Xo();Bv();Gv();Wv();Hv();Kv();jv();Zv();Jv();ek();ok();sk();ik();lk();uk();mk={fft:kn,ifft:Ko,rfft:En,irfft:Wp},Gd={hammingWindow:Q1,hannWindow:_d,frame:Od,stft:tv},fk={flipLeftRight:nv,grayscaleToRGB:av,resizeNearestNeighbor:Vd,resizeBilinear:Bd,rotateWithOffset:pv,cropAndResize:rv,nonMaxSuppression:cv,nonMaxSuppressionAsync:hv,nonMaxSuppressionWithScore:xv,nonMaxSuppressionWithScoreAsync:bv,nonMaxSuppressionPadded:Tv,nonMaxSuppressionPaddedAsync:Sv,threshold:Nv,transform:kv},dk={bandPart:$v,gramSchmidt:Av,qr:_v},hk={absoluteDifference:Pv,computeWeightedLoss:Ye,cosineDistance:Mv,hingeLoss:Vv,huberLoss:zv,logLoss:Uv,meanSquaredError:qv,sigmoidCrossEntropy:Xv,softmaxCrossEntropy:Yv},gk={sparseFillEmptyRows:Qv,sparseReshape:tk,sparseSegmentMean:rk,sparseSegmentSum:nk},xk={stringNGrams:ak,stringSplit:pk,stringToHashBucketFast:ck}});var yk=d(()=>{wt();U();D().prototype.abs=function(){return this.throwIfDisposed(),we(this)}});var bk=d(()=>{wt();U();D().prototype.acos=function(){return this.throwIfDisposed(),du(this)}});var Ck=d(()=>{wt();U();D().prototype.acosh=function(){return this.throwIfDisposed(),hu(this)}});var Tk=d(()=>{Se();U();D().prototype.add=function(r){return this.throwIfDisposed(),ut(this,r)}});var wk=d(()=>{Ny();U();D().prototype.all=function(r,t){return this.throwIfDisposed(),gu(this,r,t)}});var Sk=d(()=>{vy();U();D().prototype.any=function(r,t){return this.throwIfDisposed(),xu(this,r,t)}});var Ik=d(()=>{ky();U();D().prototype.argMax=function(r){return this.throwIfDisposed(),yu(this,r)}});var Nk=d(()=>{Ey();U();D().prototype.argMin=function(r){return this.throwIfDisposed(),bu(this,r)}});var vk=d(()=>{It();U();j();D().prototype.asScalar=function(){return this.throwIfDisposed(),R(this.size===1,()=>"The array must have only 1 element."),V(this,[])}});var kk=d(()=>{wt();U();D().prototype.asType=function(r){return this.throwIfDisposed(),vt(this,r)}});var Ek=d(()=>{It();U();D().prototype.as1D=function(){return this.throwIfDisposed(),V(this,[this.size])}});var $k=d(()=>{It();U();D().prototype.as2D=function(r,t){return this.throwIfDisposed(),V(this,[r,t])}});var Rk=d(()=>{It();U();D().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),V(this,[r,t,e])}});var Ak=d(()=>{It();U();D().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),V(this,[r,t,e,o])}});var Dk=d(()=>{It();U();D().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),V(this,[r,t,e,o,n])}});var Fk=d(()=>{wt();U();D().prototype.asin=function(){return this.throwIfDisposed(),Cu(this)}});var _k=d(()=>{wt();U();D().prototype.asinh=function(){return this.throwIfDisposed(),Tu(this)}});var Ok=d(()=>{wt();U();D().prototype.atan=function(){return this.throwIfDisposed(),wu(this)}});var Pk=d(()=>{$y();U();D().prototype.atan2=function(r){return this.throwIfDisposed(),Su(this,r)}});var Lk=d(()=>{wt();U();D().prototype.atanh=function(){return this.throwIfDisposed(),Iu(this)}});var Mk=d(()=>{Wf();U();D().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),xp(this,r,t,e,o)}});var Bk=d(()=>{Uf();U();D().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),yp(this,r,t)}});var Vk=d(()=>{Hl();U();D().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),yo(this,r,t,e,o,n)}});var Gk=d(()=>{Hf();U();D().prototype.broadcastTo=function(r){return this.throwIfDisposed(),bo(this,r)}});var zk=d(()=>{wt();U();D().prototype.cast=function(r){return this.throwIfDisposed(),vt(this,r)}});var Wk=d(()=>{wt();U();D().prototype.ceil=function(){return this.throwIfDisposed(),ku(this)}});var Uk=d(()=>{wt();U();D().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),Eu(this,r,t)}});var Hk=d(()=>{Kr();U();D().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Gt&&(r=[r]),Yt([this,...r],t)}});var qk=d(()=>{Uy();U();D().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Ru(this,r,t,e,o,n,s)}});var Kk=d(()=>{qy();U();D().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),Au(this,r,t,e,o,n)}});var Xk=d(()=>{Kl();U();D().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),To(this,r,t,e,o,n,s)}});var jk=d(()=>{wt();U();D().prototype.cos=function(){return this.throwIfDisposed(),Du(this)}});var Yk=d(()=>{wt();U();D().prototype.cosh=function(){return this.throwIfDisposed(),Fu(this)}});var Zk=d(()=>{jy();U();D().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),_u(this,r,t,e)}});var Qk=d(()=>{Yy();U();D().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),Ou(this,r,t,e)}});var Jk=d(()=>{Qy();U();D().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),Pu(this,r,t)}});var tE=d(()=>{Lu();U();D().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),yn(this,r,t,e,o,n,s)}});var eE=d(()=>{tb();U();D().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),Mu(this,r,t,e,o,n)}});var rE=d(()=>{eb();U();D().prototype.divNoNan=function(r){return this.throwIfDisposed(),Bu(this,r)}});var oE=d(()=>{ir();U();D().prototype.div=function(r){return this.throwIfDisposed(),Ft(this,r)}});var nE=d(()=>{rb();U();D().prototype.dot=function(r){return this.throwIfDisposed(),Vu(this,r)}});var sE=d(()=>{Yf();U();D().prototype.elu=function(){return this.throwIfDisposed(),wp(this)}});var aE=d(()=>{jf();U();D().prototype.equal=function(r){return this.throwIfDisposed(),Cp(this,r)}});var iE=d(()=>{wt();U();D().prototype.erf=function(){return this.throwIfDisposed(),Gu(this)}});var pE=d(()=>{sb();U();D().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),Wu(this,r,t)}});var lE=d(()=>{wt();U();D().prototype.exp=function(){return this.throwIfDisposed(),hr(this)}});var cE=d(()=>{Qf();U();D().prototype.expandDims=function(r){return this.throwIfDisposed(),Sr(this,r)}});var uE=d(()=>{wt();U();D().prototype.expm1=function(){return this.throwIfDisposed(),Uu(this)}});var mE=d(()=>{wt();U();D().prototype.fft=function(){return this.throwIfDisposed(),kn(this)}});var fE=d(()=>{It();U();D().prototype.flatten=function(){return this.throwIfDisposed(),V(this,[this.size])}});var dE=d(()=>{wt();U();D().prototype.floor=function(){return this.throwIfDisposed(),Sp(this)}});var hE=d(()=>{Kf();U();D().prototype.floorDiv=function(r){return this.throwIfDisposed(),bp(this,r)}});var gE=d(()=>{Jf();U();D().prototype.gather=function(r,t){return this.throwIfDisposed(),Ip(this,r,t)}});var xE=d(()=>{td();U();D().prototype.greaterEqual=function(r){return this.throwIfDisposed(),Np(this,r)}});var yE=d(()=>{Ku();U();D().prototype.greater=function(r){return this.throwIfDisposed(),Wo(this,r)}});var bE=d(()=>{wt();U();D().prototype.ifft=function(){return this.throwIfDisposed(),Ko(this)}});var CE=d(()=>{wt();U();D().prototype.irfft=function(){return this.throwIfDisposed(),Wp(this)}});var TE=d(()=>{wt();U();D().prototype.isFinite=function(){return this.throwIfDisposed(),ju(this)}});var wE=d(()=>{wt();U();D().prototype.isInf=function(){return this.throwIfDisposed(),Yu(this)}});var SE=d(()=>{wt();U();D().prototype.isNaN=function(){return this.throwIfDisposed(),Zu(this)}});var IE=d(()=>{ed();U();D().prototype.leakyRelu=function(r){return this.throwIfDisposed(),vp(this,r)}});var NE=d(()=>{Ju();U();D().prototype.lessEqual=function(r){return this.throwIfDisposed(),In(this,r)}});var vE=d(()=>{pb();U();D().prototype.less=function(r){return this.throwIfDisposed(),Qu(this,r)}});var kE=d(()=>{cb();U();D().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),tm(this,r,t,e,o)}});var EE=d(()=>{wt();U();D().prototype.logSigmoid=function(){return this.throwIfDisposed(),rm(this)}});var $E=d(()=>{wt();U();D().prototype.logSoftmax=function(r){return this.throwIfDisposed(),om(this,r)}});var RE=d(()=>{nd();U();D().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),$p(this,r,t)}});var AE=d(()=>{wt();U();D().prototype.log=function(){return this.throwIfDisposed(),Zr(this)}});var DE=d(()=>{wt();U();D().prototype.log1p=function(){return this.throwIfDisposed(),kp(this)}});var FE=d(()=>{nm();U();D().prototype.logicalAnd=function(r){return this.throwIfDisposed(),Uo(this,r)}});var _E=d(()=>{sd();U();D().prototype.logicalNot=function(){return this.throwIfDisposed(),Rp(this)}});var OE=d(()=>{ad();U();D().prototype.logicalOr=function(r){return this.throwIfDisposed(),Ap(this,r)}});var PE=d(()=>{fb();U();D().prototype.logicalXor=function(r){return this.throwIfDisposed(),sm(this,r)}});var LE=d(()=>{Go();U();D().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),Lt(this,r,t,e)}});var ME=d(()=>{ld();U();D().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),Dp(this,r,t,e,o)}});var BE=d(()=>{jl();U();D().prototype.max=function(r,t){return this.throwIfDisposed(),Lr(this,r,t)}});var VE=d(()=>{cd();U();D().prototype.maximum=function(r){return this.throwIfDisposed(),Fp(this,r)}});var GE=d(()=>{am();U();D().prototype.mean=function(r,t){return this.throwIfDisposed(),Ho(this,r,t)}});var zE=d(()=>{Zf();U();D().prototype.min=function(r,t){return this.throwIfDisposed(),js(this,r,t)}});var WE=d(()=>{md();U();D().prototype.minimum=function(r){return this.throwIfDisposed(),_p(this,r)}});var UE=d(()=>{yb();U();D().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),pm(this,r,t)}});var HE=d(()=>{bb();U();D().prototype.mod=function(r){return this.throwIfDisposed(),lm(this,r)}});var qE=d(()=>{te();U();D().prototype.mul=function(r){return this.throwIfDisposed(),rt(this,r)}});var KE=d(()=>{wt();U();D().prototype.neg=function(){return this.throwIfDisposed(),Pe(this)}});var XE=d(()=>{wt();U();D().prototype.norm=function(r,t,e){return this.throwIfDisposed(),zo(this,r,t,e)}});var jE=d(()=>{fd();U();D().prototype.notEqual=function(r){return this.throwIfDisposed(),Op(this,r)}});var YE=d(()=>{dd();U();D().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),Zs(this,r,t,e)}});var ZE=d(()=>{wt();U();D().prototype.onesLike=function(){return this.throwIfDisposed(),cm(this)}});var QE=d(()=>{Pp();U();D().prototype.pad=function(r,t){return this.throwIfDisposed(),Mr(this,r,t)}});var JE=d(()=>{Eb();U();D().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),um(this,r,t,e,o,n,s)}});var t$=d(()=>{Yl();U();D().prototype.pow=function(r){return this.throwIfDisposed(),jr(this,r)}});var e$=d(()=>{gd();U();D().prototype.prelu=function(r){return this.throwIfDisposed(),Mp(this,r)}});var r$=d(()=>{Rb();U();D().prototype.prod=function(r,t){return this.throwIfDisposed(),fm(this,r,t)}});var o$=d(()=>{wt();U();D().prototype.reciprocal=function(){return this.throwIfDisposed(),ym(this)}});var n$=d(()=>{tc();U();D().prototype.relu=function(){return this.throwIfDisposed(),No(this)}});var s$=d(()=>{wd();U();D().prototype.relu6=function(){return this.throwIfDisposed(),Gp(this)}});var a$=d(()=>{It();U();D().prototype.reshapeAs=function(r){return this.throwIfDisposed(),V(this,r.shape)}});var i$=d(()=>{It();U();D().prototype.reshape=function(r){return this.throwIfDisposed(),V(this,r)}});var p$=d(()=>{N0();U();D().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Bd(this,r,t,e)}});var l$=d(()=>{v0();U();D().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),Vd(this,r,t,e)}});var c$=d(()=>{Qs();U();D().prototype.reverse=function(r){return this.throwIfDisposed(),lr(this,r)}});var u$=d(()=>{wt();U();D().prototype.rfft=function(){return this.throwIfDisposed(),En(this)}});var m$=d(()=>{wt();U();D().prototype.round=function(){return this.throwIfDisposed(),zp(this)}});var f$=d(()=>{wt();U();D().prototype.rsqrt=function(){return this.throwIfDisposed(),bm(this)}});var d$=d(()=>{t0();U();D().prototype.selu=function(){return this.throwIfDisposed(),Cm(this)}});var h$=d(()=>{e0();U();D().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Tm(this,r,t,e,o,n,s)}});var g$=d(()=>{wt();U();D().prototype.sigmoid=function(){return this.throwIfDisposed(),Pr(this)}});var x$=d(()=>{wt();U();D().prototype.sign=function(){return this.throwIfDisposed(),wm(this)}});var y$=d(()=>{wt();U();D().prototype.sin=function(){return this.throwIfDisposed(),Sm(this)}});var b$=d(()=>{wt();U();D().prototype.sinh=function(){return this.throwIfDisposed(),Im(this)}});var C$=d(()=>{wt();U();D().prototype.slice=function(r,t){return this.throwIfDisposed(),At(this,r,t)}});var T$=d(()=>{wt();U();D().prototype.softmax=function(r){return this.throwIfDisposed(),Nm(this,r)}});var w$=d(()=>{wt();U();D().prototype.softplus=function(){return this.throwIfDisposed(),Ep(this)}});var S$=d(()=>{hd();U();D().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),Lp(this,r,t)}});var I$=d(()=>{ec();U();D().prototype.split=function(r,t){return this.throwIfDisposed(),Qr(this,r,t)}});var N$=d(()=>{wt();U();D().prototype.sqrt=function(){return this.throwIfDisposed(),Xe(this)}});var v$=d(()=>{wt();U();D().prototype.square=function(){return this.throwIfDisposed(),Ie(this)}});var k$=d(()=>{vd();U();D().prototype.squaredDifference=function(r){return this.throwIfDisposed(),Up(this,r)}});var E$=d(()=>{vm();U();D().prototype.squeeze=function(r){return this.throwIfDisposed(),$n(this,r)}});var $$=d(()=>{rc();U();D().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Gt?[this,r]:[this,...r];return Le(e,t)}});var R$=d(()=>{wt();U();D().prototype.step=function(r){return this.throwIfDisposed(),Hp(this,r)}});var A$=d(()=>{wt();U();D().prototype.stridedSlice=function(r,t,e,o,n,s,a,i){return this.throwIfDisposed(),km(this,r,t,e,o,n,s,a,i)}});var D$=d(()=>{Ee();U();D().prototype.sub=function(r){return this.throwIfDisposed(),yt(this,r)}});var F$=d(()=>{Yr();U();D().prototype.sum=function(r,t){return this.throwIfDisposed(),Mt(this,r,t)}});var _$=d(()=>{wt();U();D().prototype.tan=function(){return this.throwIfDisposed(),Em(this)}});var O$=d(()=>{wt();U();D().prototype.tanh=function(){return this.throwIfDisposed(),Ks(this)}});var P$=d(()=>{Hu();U();D().prototype.tile=function(r){return this.throwIfDisposed(),So(this,r)}});var L$=d(()=>{wt();U();D().prototype.toBool=function(){return this.throwIfDisposed(),vt(this,"bool")}});var M$=d(()=>{wt();U();D().prototype.toFloat=function(){return this.throwIfDisposed(),vt(this,"float32")}});var B$=d(()=>{wt();U();D().prototype.toInt=function(){return this.throwIfDisposed(),vt(this,"int32")}});var V$=d(()=>{f0();U();D().prototype.topk=function(r,t){return this.throwIfDisposed(),Am(this,r,t)}});var G$=d(()=>{Lm();U();D().prototype.transpose=function(r){return this.throwIfDisposed(),An(this,r)}});var z$=d(()=>{h0();U();D().prototype.unique=function(r){return this.throwIfDisposed(),Dm(this,r)}});var W$=d(()=>{g0();U();D().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),Fm(this,r,t)}});var U$=d(()=>{_m();U();D().prototype.unstack=function(r){return this.throwIfDisposed(),cr(this,r)}});var H$=d(()=>{Tp();U();D().prototype.where=function(r,t){return this.throwIfDisposed(),wr(r,this,t)}});var q$=d(()=>{wt();U();D().prototype.zerosLike=function(){return this.throwIfDisposed(),he(this)}});var K$=d(()=>{yk();bk();Ck();Tk();wk();Sk();Ik();Nk();vk();kk();Ek();$k();Rk();Ak();Dk();Fk();_k();Ok();Pk();Lk();Mk();Bk();Vk();Gk();zk();Wk();Uk();Hk();qk();Kk();Xk();jk();Yk();Zk();Qk();Jk();tE();eE();rE();oE();nE();sE();aE();iE();pE();lE();cE();uE();mE();fE();dE();hE();gE();xE();yE();bE();CE();TE();wE();SE();IE();NE();vE();kE();EE();$E();RE();AE();DE();FE();_E();OE();PE();LE();ME();BE();VE();GE();zE();WE();UE();HE();qE();KE();XE();jE();YE();ZE();QE();JE();t$();e$();r$();o$();n$();s$();a$();i$();p$();l$();c$();u$();m$();f$();d$();h$();g$();x$();y$();b$();C$();T$();w$();S$();I$();N$();v$();k$();E$();$$();R$();A$();D$();F$();_$();O$();P$();L$();M$();B$();V$();G$();z$();W$();U$();H$();q$();});var Dn={};Vt(Dn,{isBrowser:()=>E0,isMobile:()=>S5,mockIsMobile:()=>w5});function T5(){return typeof navigator<"u"&&navigator!=null}function w5(r){k0=r}function S5(r){if(k0!==void 0)return k0;if(r||T5()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function E0(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var k0,$0=d(()=>{});var Nr,sc=d(()=>{G();$0();He();Nr=P();Nr.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Nr.registerFlag("IS_BROWSER",()=>E0());Nr.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Nr.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Nr.registerFlag("PROD",()=>!1);Nr.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Nr.getBool("DEBUG"));Nr.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Nr.registerFlag("IS_TEST",()=>!1);Nr.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);Nr.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Nr.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);Nr.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Nr.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1)});var Vm,R0=d(()=>{Vm={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8}});async function j$(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],p=Array.isArray(r)?r[a].tensor:r[i];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${p.dtype}`);let l={name:i,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let c=new Promise(async u=>{let m=await p.bytes(),f=m.reduce((x,y)=>x+y.length,0)+zd*m.length,h=new Uint8Array(f),g=0;for(let x=0;x<m.length;x++){let y=m[x],C=new Uint8Array(new Uint32Array([y.length]).buffer);h.set(C,g),g+=zd,h.set(y,g),g+=y.length}u(h)});o.push(c)}else o.push(p.data());t!=null&&(l.group=t),e.push(l)}let s=await Promise.all(o);return{data:I5(s),specs:e}}function Wd(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,p=s.shape,l=Pt(p),c;if("quantization"in s){let u=s.quantization;if(u.dtype==="uint8"||u.dtype==="uint16"){if(!("min"in u&&"scale"in u))throw new Error(`Weight ${s.name} with quantization ${u.dtype} doesn't have corresponding metadata min and scale.`)}else if(u.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${u.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${u.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=Vm[u.dtype],f=r.slice(n,n+l*m),h=u.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(u.dtype==="uint8"||u.dtype==="uint16"){c=new Float32Array(h.length);for(let g=0;g<h.length;g++){let x=h[g];c[g]=x*u.scale+u.min}}else if(u.dtype==="float16")o===void 0&&(o=E5()),c=o(h);else throw new Error(`Unsupported quantization type ${u.dtype} for weight type float32.`);else if(i==="int32"){if(u.dtype!=="uint8"&&u.dtype!=="uint16")throw new Error(`Unsupported quantization type ${u.dtype} for weight type int32.`);c=new Int32Array(h.length);for(let g=0;g<h.length;g++){let x=h[g];c[g]=Math.round(x*u.scale+u.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*m}else if(i==="string"){let u=Pt(s.shape);c=[];for(let m=0;m<u;m++){let f=new Uint32Array(r.slice(n,n+zd))[0];n+=zd;let h=new Uint8Array(r.slice(n,n+f));c.push(h),n+=f}}else{let u=Vm[i],m=r.slice(n,n+l*u);if(i==="float32")c=new Float32Array(m);else if(i==="int32")c=new Int32Array(m);else if(i==="bool")c=new Uint8Array(m);else if(i==="complex64"){c=new Float32Array(m);let f=new Float32Array(c.length/2),h=new Float32Array(c.length/2);for(let y=0;y<f.length;y++)f[y]=c[y*2],h[y]=c[y*2+1];let g=Me(f,p,"float32"),x=Me(h,p,"float32");e[a]=ar(g,x),g.dispose(),x.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*u}i!=="complex64"&&(e[a]=Me(c,p,i))}return e}function I5(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}function X$(r){return A0?Buffer.byteLength(r):new Blob([r]).size}function Y$(r){if(A0)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function Z$(r){if(A0){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function ac(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function D0(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function Ud(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function F0(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function ic(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),F0(r,e,o)}function jo(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:X$(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:X$(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Hd(r){let t=[];for(let e of r)t.push(...e.weights);return t}function N5(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function v5(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function k5(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function E5(){let r=N5(),t=v5(),e=k5();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],p=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=p}return new Float32Array(n)}}var zd,A0,Qp=d(()=>{Xs();$m();j();R0();zd=4;A0=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u")});var Fe,Q$,J$,t2,e2,Jp=d(()=>{Fe=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},Q$=r=>Fe.registerSaveRouter(r),J$=r=>Fe.registerLoadRouter(r),t2=r=>Fe.getSaveHandlers(r),e2=(r,t)=>Fe.getLoadHandlers(r,t)});function r2(){if(!P().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function P0(r){let t=r.result;t.createObjectStore(tl,{keyPath:"modelPath"}),t.createObjectStore(Js,{keyPath:"modelPath"})}function $5(r){return new Yo(r)}function R5(r){return r.startsWith(Yo.URL_SCHEME)?r.slice(Yo.URL_SCHEME.length):r}var _0,O0,tl,Js,Yo,o2,qd,L0=d(()=>{sc();He();Qp();Jp();_0="tensorflowjs",O0=1,tl="models_store",Js="model_info_store";Yo=class{constructor(t){if(this.indexedDB=r2(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(_0,O0);s.onupgradeneeded=()=>P0(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(tl,"readonly"),l=i.objectStore(tl).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(l.result.modelArtifacts)},l.onerror=c=>(a.close(),n(l.error)),i.oncomplete=()=>a.close()}else{let i=jo(e),p=a.transaction(Js,"readwrite"),l=p.objectStore(Js),c=l.put({modelPath:this.modelPath,modelArtifactsInfo:i}),u;c.onsuccess=()=>{u=a.transaction(tl,"readwrite");let f=u.objectStore(tl).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=h=>{l=p.objectStore(Js);let g=l.delete(this.modelPath);g.onsuccess=()=>(a.close(),n(f.error)),g.onerror=x=>(a.close(),n(f.error))}},c.onerror=m=>(a.close(),n(c.error)),p.oncomplete=()=>{u==null?a.close():u.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};Yo.URL_SCHEME="indexeddb://";o2=r=>P().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Yo.URL_SCHEME)?$5(r.slice(Yo.URL_SCHEME.length)):null;Fe.registerSaveRouter(o2);Fe.registerLoadRouter(o2);qd=class{constructor(){this.indexedDB=r2()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(_0,O0);o.onupgradeneeded=()=>P0(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(Js,"readonly"),i=s.objectStore(Js).getAll();i.onsuccess=()=>{let p={};for(let l of i.result)p[l.modelPath]=l.modelArtifactsInfo;t(p)},i.onerror=p=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=R5(t),new Promise((e,o)=>{let n=this.indexedDB.open(_0,O0);n.onupgradeneeded=()=>P0(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(Js,"readwrite"),i=a.objectStore(Js),p=i.get(t),l;p.onsuccess=()=>{if(p.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let c=i.delete(t),u=()=>{l=s.transaction(tl,"readwrite");let f=l.objectStore(tl).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=h=>o(p.error)};c.onsuccess=u,c.onerror=m=>(u(),s.close(),o(p.error))}},p.onerror=c=>(s.close(),o(p.error)),a.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}}});function s2(r){return{info:[pc,r,n2].join(Fn),topology:[pc,r,A5].join(Fn),weightSpecs:[pc,r,D5].join(Fn),weightData:[pc,r,F5].join(Fn),modelMetadata:[pc,r,_5].join(Fn)}}function a2(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function O5(r){let t=r.split(Fn);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(Fn)}function P5(r){return r.startsWith(Zo.URL_SCHEME)?r.slice(Zo.URL_SCHEME.length):r}function L5(r){return new Zo(r)}var Fn,pc,n2,A5,D5,F5,_5,Zo,i2,Kd,M0=d(()=>{sc();He();j();Qp();Jp();Fn="/",pc="tensorflowjs_models",n2="info",A5="model_topology",D5="weight_specs",F5="weight_data",_5="model_metadata";Zo=class{constructor(t){if(!P().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=s2(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=jo(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Y$(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw a2(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=Z$(a),e}};Zo.URL_SCHEME="localstorage://";i2=r=>P().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Zo.URL_SCHEME)?L5(r.slice(Zo.URL_SCHEME.length)):null;Fe.registerSaveRouter(i2);Fe.registerLoadRouter(i2);Kd=class{constructor(){R(P().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),R(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=pc+Fn,o=Fn+n2;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=O5(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=P5(t);let e=s2(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return a2(e),o}}});function Xd(r){if(r.indexOf(lc)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${Eo.getSchemes().join(",")}`);return{scheme:r.split(lc)[0],path:r.split(lc)[1]}}async function p2(r,t,e=!1){R(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=Fe.getLoadHandlers(r);R(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),R(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=Fe.getSaveHandlers(t);R(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),R(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Xd(r).scheme,p=Xd(r).path,l=i===Xd(r).scheme,c=await n.load();e&&l&&await Eo.getManager(i).removeModel(p);let u=await a.save(c);return e&&!l&&await Eo.getManager(i).removeModel(p),u.modelArtifactsInfo}async function l2(){let r=Eo.getSchemes(),t={};for(let e of r){let o=await Eo.getManager(e).listModels();for(let n in o){let s=e+lc+n;t[s]=o[n]}}return t}async function c2(r){let t=Xd(r);return Eo.getManager(t.scheme).removeModel(t.path)}async function u2(r,t){return p2(r,t,!1)}async function m2(r,t){return p2(r,t,!0)}var lc,Eo,B0=d(()=>{j();Jp();lc="://",Eo=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){R(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(lc)&&(t=t.slice(0,t.indexOf(lc))),R(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();R(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}}});var V0,f2=d(()=>{sc();He();L0();M0();B0();V0=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!window||!P().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(P().get("IS_BROWSER")){P().setPlatform("browser",new V0);try{Eo.registerManager(Zo.URL_SCHEME,new Kd)}catch{}try{Eo.registerManager(Yo.URL_SCHEME,new qd)}catch{}}});var d2=Fr(()=>{});var h2=Fr(()=>{});var M5,G0,z0,g2=d(()=>{He();M5={importFetch:()=>d2()},z0=class{constructor(){this.util=h2(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return P().global.fetch!=null?P().global.fetch(t,e):(G0==null&&(G0=M5.importFetch()),G0(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};P().get("IS_NODE")&&!P().get("IS_BROWSER")&&P().setPlatform("node",new z0)});var B5,x2=d(()=>{G();sc();f2();g2();xn();Je();Ul();$b();U();Sy();B5={buffer:ct,cast:vt,clone:dr,print:mm};hI(B5)});function y2(r){return new Promise(t=>setTimeout(t)).then(r)}function U5(r="model"){return new cc(r)}function b2(r){return new W0(r)}var V5,G5,z5,cc,W0,W5,C2=d(()=>{sc();He();Qp();Jp();V5="model",G5=".json",z5=".weights.bin";cc=class r{constructor(t){if(!P().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=V5),this.modelJsonFileName=t+G5,this.weightDataFileName=t+z5}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=window.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=Ud(t,o),s=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await y2(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await y2(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:jo(t)}}}};cc.URL_SCHEME="downloads://";W0=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=ic(s,l=>this.loadWeights(l));t(p)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,ac(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>D0(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=D0(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},W5=r=>P().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(cc.URL_SCHEME)?U5(r.slice(cc.URL_SCHEME.length)):null;Fe.registerSaveRouter(W5)});function U0(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=p=>(p.then(l=>{let c=e+ ++n/r.length*(o-e);return t(c),l}),p);function a(p){R(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function i(p,l){R(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),R(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),R(l>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${l}`)}return Promise.all(r.map(s))}var T2=d(()=>{j();});async function H0(r,t){t==null&&(t={});let e=t.fetchFunc==null?P().platform.fetch:t.fetchFunc,o=r.map(u=>e(u,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await U0(o,t.onProgress,0,.5)).map(u=>u.arrayBuffer());return t.onProgress==null?await Promise.all(i):await U0(i,t.onProgress,.5,1)}async function w2(r,t="",e,o){return q0(a=>H0(a,{requestInit:o}))(r,t,e)}function q0(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,h)=>{let g=0;f.weights.forEach(x=>{let y="quantization"in x?x.quantization.dtype:x.dtype,C=Vm[y]*Pt(x.shape),S=()=>{n[h]=!0,s[h]==null&&(s[h]=[]),s[h].push({manifestEntry:x,groupOffset:g,sizeBytes:C})};o!=null?o.forEach((I,$)=>{I===x.name&&(S(),a[$]=!0)}):S(),i.push(x.name),g+=C})}),!a.every(f=>f)){let f=o.filter((h,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let p=n.reduce((f,h,g)=>(h&&f.push(g),f),[]),l=[];p.forEach(f=>{t[f].paths.forEach(h=>{let g=e+(e.endsWith("/")?"":"/")+h;l.push(g)})});let c=await r(l),u={},m=0;return p.forEach(f=>{let h=t[f].paths.length,g=0;for(let I=0;I<h;I++)g+=c[m+I].byteLength;let x=new ArrayBuffer(g),y=new Uint8Array(x),C=0;for(let I=0;I<h;I++){let $=new Uint8Array(c[m+I]);y.set($,C),C+=$.byteLength}s[f].forEach(I=>{let $=x.slice(I.groupOffset,I.groupOffset+I.sizeBytes),A=Wd($,[I.manifestEntry]);for(let F in A)u[F]=A[F]}),m+=h}),u}}var K0=d(()=>{He();j();Qp();T2();R0();});function K5(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function jd(r){return r.match(Gm.URL_SCHEME_REGEX)!=null}function Yd(r,t){return new Gm(r,t)}function I2(r,t){return Yd(r,t)}var H5,q5,Gm,S2,N2=d(()=>{He();j();Qp();Jp();K0();H5="application/octet-stream",q5="application/json",Gm=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(R(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=P().platform.fetch,R(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&R(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=Ud(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:q5}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:H5}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:jo(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return ic(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=K5(e),s=this.weightPathPrefix||o,a=Hd(t),i=[],p=[];for(let c of t)for(let u of c.paths)this.weightUrlConverter!=null?p.push(this.weightUrlConverter(u)):i.push(s+u+n);this.weightUrlConverter&&i.push(...await Promise.all(p));let l=await H0(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,ac(l)]}};Gm.URL_SCHEME_REGEX=/^https?:\/\//;S2=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>jd(o)):e=jd(r),e)return Yd(r,t)}return null};Fe.registerSaveRouter(S2);Fe.registerLoadRouter(S2)});function v2(r,t,e,o){let n=arguments;return new X0(j0(...n))}function j0(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new zm(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new zm({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new zm({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function k2(r){return new Zd(r)}function E2(r){return new Zd(r)}var zm,Zd,X0,$2=d(()=>{zm=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Zd=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},X0=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}}});var uc={};Vt(uc,{browserFiles:()=>b2,browserHTTPRequest:()=>I2,concatenateArrayBuffers:()=>ac,copyModel:()=>u2,decodeWeights:()=>Wd,encodeWeights:()=>j$,fromMemory:()=>v2,fromMemorySync:()=>j0,getLoadHandlers:()=>e2,getModelArtifactsForJSON:()=>ic,getModelArtifactsForJSONSync:()=>F0,getModelArtifactsInfoForJSON:()=>jo,getSaveHandlers:()=>t2,getWeightSpecs:()=>Hd,http:()=>Yd,isHTTPScheme:()=>jd,listModels:()=>l2,loadWeights:()=>w2,moveModel:()=>m2,registerLoadRouter:()=>J$,registerSaveRouter:()=>Q$,removeModel:()=>c2,weightsLoaderFactory:()=>q0,withSaveHandler:()=>k2,withSaveHandlerSync:()=>E2});var R2=d(()=>{L0();M0();C2();N2();Qp();$2();Jp();K0();B0();});function X5(r,t,e){let o=w(r,"labels","confusionMatrix"),n=w(t,"predictions","confusionMatrix");R(e==null||e>0&&Number.isInteger(e),()=>`If provided, numClasses must be a positive integer, but got ${e}`),R(o.rank===1,()=>`Expected the rank of labels to be 1, but got ${o.rank}`),R(n.rank===1,()=>`Expected the rank of predictions to be 1, but got ${n.rank}`),R(o.shape[0]===n.shape[0],()=>`Mismatch in the number of examples: ${o.shape[0]} vs. ${n.shape[0]}. Labels and predictions should have the same number of elements.`),R(e>0&&Number.isInteger(e),()=>`numClasses is required to be a positive integer, but got ${e}`);let s=Zs(vt(o,"int32"),e),a=Zs(vt(n,"int32"),e),i=An(s),p=Lt(i,a);return vt(p,"int32")}var A2,D2=d(()=>{L();j();Je();Go();dd();O();Lm();A2=N({confusionMatrix_:X5})});var Y0={};Vt(Y0,{confusionMatrix:()=>A2});var F2=d(()=>{D2();});var Z0={};Vt(Z0,{fromPixels:()=>e8,fromPixelsAsync:()=>J5,toPixels:()=>t8});function _2(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,a=!1,i=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)a=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)i=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(Pl(_l,E.backendName)!=null){let h={pixels:r},g={numChannels:t};return E.runKernel(_l,h,g)}let[l,c]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],u;if(a)u=r.getContext("2d").getImageData(0,0,l,c).data;else if(o||e)u=r.data;else if(s||n||i){if(el==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")el=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else el=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});el.canvas.width=l,el.canvas.height=c,el.drawImage(r,0,0,l,c),u=el.getImageData(0,0,l,c).data}let m;if(t===4)m=new Int32Array(u);else{let h=l*c;m=new Int32Array(h*t);for(let g=0;g<h;g++)for(let x=0;x<t;++x)m[g*t+x]=u[g*4+x]}return Rm(m,[c,l,t],"int32")}function j5(r){return r!=null&&r.data instanceof Uint8Array}function Y5(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function Z5(r){return r!=null&&r.width!==0&&r.height!==0}function Q5(r){return Y5()&&!(r instanceof ImageBitmap)&&Z5(r)&&!j5(r)}async function J5(r,t=3){let e=null;if(P().getBool("WRAP_TO_IMAGEBITMAP")&&Q5(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return _2(e,t)}async function t8(r,t){let e=w(r,"img","toPixels");if(!(r instanceof Gt)){let l=e;e=vt(l,"int32"),l.dispose()}if(e.rank!==2&&e.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${e.rank}.`);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2];if(s>4||s===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${s}`);if(e.dtype!=="float32"&&e.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${e.dtype}. Please use float32 or int32 tensors.`);let a=await e.data(),i=e.dtype==="float32"?255:1,p=new Uint8ClampedArray(n*o*4);for(let l=0;l<o*n;++l){let c=[0,0,0,255];for(let m=0;m<s;m++){let f=a[l*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(c[0]=f*i,c[1]=f*i,c[2]=f*i):c[m]=f*i}let u=l*4;p[u+0]=Math.round(c[0]),p[u+1]=Math.round(c[1]),p[u+2]=Math.round(c[2]),p[u+3]=Math.round(c[3])}if(t!=null){t.width=n,t.height=o;let l=t.getContext("2d"),c=new ImageData(p,n,o);l.putImageData(c,0,0)}return e!==r&&e.dispose(),p}var el,e8,O2=d(()=>{G();He();X();Ff();U();L();Je();O();l0();e8=N({fromPixels_:_2})});var Q0={};Vt(Q0,{prepareAndValidate:()=>P2});function P2(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(Pt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let u=0;u<n.length-1;++u)a*=n[u];let i=r.shape,p=n.slice();p.pop();let l=1;for(let u=s;u<e;++u)l*=i[u],p.push(i[u]);let c=[...Lo(r.shape).map(u=>u/l),1].slice(0,s);return[p,a,l,c]}var J0=d(()=>{j()});var $e={};Vt($e,{assertParamsValid:()=>o8,computeFlatOffset:()=>p8,computeOutShape:()=>s8,getNormalizedAxes:()=>a8,isSliceContinous:()=>i8,maskToAxes:()=>n8,parseSliceParams:()=>l8,sliceInfo:()=>c8,startForAxis:()=>U2,startIndicesWithElidedDims:()=>G2,stopForAxis:()=>H2,stopIndicesWithElidedDims:()=>z2,stridesForAxis:()=>W2,stridesWithElidedDims:()=>M2});function o8(r,t,e){let o=r.shape.length;R(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),R(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)R(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function n8(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function s8(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function M2(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function B2(r,t,e){return e<=r?e:e-(t-1)}function V2(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function a8(r,t,e,o,n,s,a,i,p){let l=r.length,c=new Array(l),u=new Array(l),m=new Array(l);if(t.length&&e>0){let f=t[0],h=e+1;c=G2(a,f,h,o,r),u=z2(i,f,h,n,r),m=M2(s,f,h,r)}else for(let f=0;f<l;f++)c[f]=U2(a,o,s,r,f,p),u[f]=H2(i,n,s,r,f,p),m[f]=W2(s,f,p);return{begin:c,end:u,strides:m}}function G2(r,t,e,o,n){let s=[...n],a=V2(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let p=B2(t,e,i),l=o[p];r&1<<p&&(l=0),s[i]=l}return s}function z2(r,t,e,o,n){let s=[...n],a=V2(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let p=B2(t,e,i),l=o[p];r&1<<p&&(l=Number.MAX_SAFE_INTEGER),s[i]=l}for(let i=0;i<s.length;i++){let p=n[i];s[i]<0&&(s[i]+=p),s[i]=Tl(0,s[i],n[i])}return s}function W2(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function U2(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),a=Tl(0,a,p-1),a}function H2(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),i>0?a=Tl(0,a,p):a=Tl(-1,a,p-1),a}function i8(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function p8(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function l8(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{R(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(R(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function c8(r,t,e,o,n,s,a,i,p){let l;if(o==null?(l=new Array(t.length),l.fill(1)):l=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,u={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};for(let S=0;S<u.dims;S++)c&&(1<<S&i)!==0&&u.numAddAxisAfterEllipsis++,1<<S&a&&(c=!0);c||(u.ellipsisMask|=1<<u.dims,u.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};u8(u,m);let f=!0,h=!0,g=!0,x=[],y=[];for(let S=0;S<r.length;++S){if(m.strides[S]===0)throw Error(`strides[${S}] must be non-zero`);let I=!!(m.shrinkAxisMask&1<<S),$=r[S];if($===-1){x.push(I?1:-1);continue}let A=[m.beginMask&1<<S,m.endMask&1<<S],F=[m.strides[S]>0?0:-1,m.strides[S]>0?$:$-1];if(I&&m.strides[S]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[S]===1;let _=!!(m.beginMask&1<<S&&m.endMask&1<<S);if(m.beginValid&&m.endValid){if(I){let W=m.begin[S]<0?$+m.begin[S]:m.begin[S];if(m.begin[S]=W,m.end[S]=m.begin[S]+1,W<0||W>=$)throw Error(`slice index ${m.begin[S]} of dimension ${S} out of bounds.`)}else m.begin[S]=L2(m.begin[S],0,m.strides[S],$,A,F),m.end[S]=L2(m.end[S],1,m.strides[S],$,A,F);let z=m.strides[S]===1&&m.begin[S]===0&&m.end[S]===$;f=f&&z,h=h&&(S===0&&m.strides[S]===1||z)}else f=f&&m.strides[S]===1&&_,h=h&&(S===0&&m.strides[S]===1||_);let M,B=!1;if(m.beginValid&&m.endValid?(M=m.end[S]-m.begin[S],B=!0):I?(M=1,B=!0):_&&$>=0&&(m.strides[S]<0?M=-$:M=$,B=!0),B){let z;M===0||M<0!=m.strides[S]<0?z=0:z=Math.trunc(M/m.strides[S])+(M%m.strides[S]!==0?1:0),x.push(z)}else x.push(-1)}for(let S=0;S<m.finalShapeGatherIndices.length;++S){let I=m.finalShapeGatherIndices[S];I>=0?y.push(x[I]):I===tC&&y.push(1)}return{finalShapeSparse:y.filter((S,I)=>m.finalShapeGatherIndices[I]!==tC),finalShape:y,isIdentity:f,sliceDim0:h,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function u8(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(tC),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(r8),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function L2(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}var tC,r8,eC=d(()=>{j();tC=-2,r8=-1});var rC={};Vt(rC,{Serializable:()=>Wm,SerializationMap:()=>Qd,registerClass:()=>xr});function xr(r){R(r.className!=null,()=>"Class being registered does not have the static className property defined."),R(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),R(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),Qd.register(r)}var Wm,Qd,Qo=d(()=>{j();Wm=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},Qd=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}}});var q2,K2=d(()=>{q2="3.21.0"});var rr,ta=d(()=>{Jr();Nn();wt();Qo();rr=class extends Wm{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let a=o.map(i=>({name:i.name,tensor:s[i.name]}));this.applyGradients(a)}else this.applyGradients(s);return Ce(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return rd(t,e)}dispose(){this.iterations_!=null&&Ce(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:gt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(rr,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null})});var ea,oC=d(()=>{G();Jr();Se();ir();te();wt();wn();bn();Qo();ta();ea=class extends rr{constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=E.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=E.registeredVariables[o],a=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:kt(()=>he(s).variable(a))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:kt(()=>he(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedGrads[n].variable,l=this.accumulatedUpdates[n].variable;kt(()=>{let c=ut(rt(p,this.rho),rt(Ie(i),1-this.rho)),u=rt(Ft(Xe(ut(l,this.epsilon)),Xe(ut(p,this.epsilon))),i),m=ut(rt(l,this.rho),rt(Ie(u),1-this.rho));p.assign(c),l.assign(m);let f=ut(rt(u,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Ce(this.accumulatedGrads.map(t=>t.variable)),Ce(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};ea.className="Adadelta";xr(ea)});var ra,nC=d(()=>{G();Jr();Se();ir();ql();te();Zl();wn();Qo();ta();ra=class extends rr{constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=E.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:kt(()=>Co(s.shape,this.initialAccumulatorValue).variable(!1))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let i=this.accumulatedGrads[n].variable;kt(()=>{let p=ut(i,Ie(a));i.assign(p);let l=ut(rt(Ft(a,Xe(ut(p,E.backend.epsilon()))),-this.learningRate),s);s.assign(l)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Ce(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};ra.className="Adagrad";xr(ra)});var oa,sC=d(()=>{G();Jr();Se();ir();te();Yl();Ke();Zl();wn();Ee();bn();Qo();ta();oa=class extends rr{constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],kt(()=>{this.accBeta1=gt(e).variable(),this.accBeta2=gt(o).variable()}),n==null&&(this.epsilon=E.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);kt(()=>{let o=yt(1,this.accBeta1),n=yt(1,this.accBeta2);e.forEach((s,a)=>{let i=E.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:kt(()=>he(i).variable(p))}),this.accumulatedSecondMoment[a]==null&&(this.accumulatedSecondMoment[a]={originalName:`${s}/v`,variable:kt(()=>he(i).variable(p))});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let c=this.accumulatedFirstMoment[a].variable,u=this.accumulatedSecondMoment[a].variable,m=ut(rt(c,this.beta1),rt(l,1-this.beta1)),f=ut(rt(u,this.beta2),rt(Ie(l),1-this.beta2)),h=Ft(m,o),g=Ft(f,n);c.assign(m),u.assign(f);let x=ut(rt(Ft(h,ut(Xe(g),this.epsilon)),-this.learningRate),i);i.assign(x)}),this.accBeta1.assign(rt(this.accBeta1,this.beta1)),this.accBeta2.assign(rt(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Ce(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Ce(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),kt(()=>{this.accBeta1.assign(jr(this.beta1,this.iterations_+1)),this.accBeta2.assign(jr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};oa.className="Adam";xr(oa)});var na,aC=d(()=>{G();Jr();fp();Se();ir();cd();te();Ke();Ee();bn();Qo();ta();na=class extends rr{constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],kt(()=>{this.iteration=gt(0).variable(),this.accBeta1=gt(e).variable()}),n==null&&(this.epsilon=E.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);kt(()=>{let o=yt(1,this.accBeta1),n=Ft(-this.learningRate,ut(rt(this.iteration,this.decay),1));e.forEach((s,a)=>{let i=E.registeredVariables[s],p=!1;this.accumulatedFirstMoment[a]==null&&(this.accumulatedFirstMoment[a]={originalName:`${s}/m`,variable:he(i).variable(p)}),this.accumulatedWeightedInfNorm[a]==null&&(this.accumulatedWeightedInfNorm[a]={originalName:`${s}/v`,variable:he(i).variable(p)});let l=Array.isArray(t)?t[a].tensor:t[s];if(l==null)return;let c=this.accumulatedFirstMoment[a].variable,u=this.accumulatedWeightedInfNorm[a].variable,m=ut(rt(c,this.beta1),rt(l,1-this.beta1)),f=rt(u,this.beta2),h=we(l),g=Fp(f,h);c.assign(m),u.assign(g);let x=ut(rt(Ft(n,o),Ft(m,ut(g,this.epsilon))),i);i.assign(x)}),this.iteration.assign(ut(this.iteration,1)),this.accBeta1.assign(rt(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Ce(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Ce(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};na.className="Adamax";xr(na)});var Jo,Jd=d(()=>{G();Jr();Se();te();Ke();Qo();ta();Jo=class extends rr{constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let a=E.registeredVariables[o];kt(()=>{let i=ut(rt(this.c,s),a);a.assign(i)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Ir(gt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};Jo.className="SGD";xr(Jo)});var sa,iC=d(()=>{G();Jr();Se();te();Ke();bn();Qo();Jd();sa=class extends Jo{constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=gt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=E.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:kt(()=>he(s).variable(!1))});let a=this.accumulations[n].variable,i=Array.isArray(t)?t[n].tensor:t[o];i!=null&&kt(()=>{let p,l=ut(rt(this.m,a),i);this.useNesterov?p=ut(rt(this.c,ut(i,rt(l,this.m))),s):p=ut(rt(this.c,l),s),a.assign(l),s.assign(p)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Ce(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};sa.className="Momentum";xr(sa)});var aa,pC=d(()=>{G();Jr();Se();ir();te();Zl();wn();Ee();bn();Qo();ta();aa=class extends rr{constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=E.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=E.registeredVariables[o],a=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:kt(()=>he(s).variable(a))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:kt(()=>he(s).variable(a))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:kt(()=>he(s).variable(a))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let p=this.accumulatedMeanSquares[n].variable,l=this.accumulatedMoments[n].variable;kt(()=>{let c=ut(rt(p,this.decay),rt(Ie(i),1-this.decay));if(this.centered){let u=this.accumulatedMeanGrads[n].variable,m=ut(rt(u,this.decay),rt(i,1-this.decay)),f=Ft(rt(i,this.learningRate),Xe(yt(c,ut(Ie(m),this.epsilon)))),h=ut(rt(l,this.momentum),f);p.assign(c),u.assign(m),l.assign(h);let g=yt(s,h);s.assign(g)}else{let u=ut(rt(p,this.decay),rt(Ie(i),1-this.decay)),m=ut(rt(l,this.momentum),Ft(rt(i,this.learningRate),Xe(ut(u,this.epsilon))));p.assign(u),l.assign(m);let f=yt(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Ce(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Ce(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Ce(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};aa.className="RMSProp";xr(aa)});var eo,lC=d(()=>{oC();nC();sC();aC();iC();pC();Jd();eo=class{static sgd(t){return new Jo(t)}static momentum(t,e,o=!1){return new sa(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new aa(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new oa(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new ea(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new na(t,e,o,n,s)}static adagrad(t,e=.1){return new ra(t,e)}}});var m8,X2=d(()=>{lC();m8={sgd:eo.sgd,momentum:eo.momentum,adadelta:eo.adadelta,adagrad:eo.adagrad,rmsprop:eo.rmsprop,adamax:eo.adamax,adam:eo.adam}});function th(){return new Promise(r=>f8(()=>r()))}var f8,j2=d(()=>{f8=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r()});function d8(r,t){let e=r[0].length;r.forEach((n,s)=>{R(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),R(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)R(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function h8(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Y2=d(()=>{j();});function g8(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function x8(r){let t={FIRST_DIM_SIZE:tn.FIRST_DIM_SIZE,VALUE_ROWIDS:tn.VALUE_ROWIDS,ROW_LENGTHS:tn.ROW_LENGTHS,ROW_SPLITS:tn.ROW_SPLITS,ROW_LIMITS:tn.ROW_LIMITS,ROW_STARTS:tn.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function y8(r){return r.length===0?0:r[0]===tn.FIRST_DIM_SIZE?r.length-1:r.length}function b8(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var tn,Z2=d(()=>{(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(tn||(tn={}))});function C8(r){return r<=eh?r:Sl(r,Math.floor(Math.sqrt(r)))}var eh,cC=d(()=>{j();eh=30});function T8(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}var Q2=d(()=>{});function w8(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function S8(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function I8(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function N8(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function v8(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var J2=d(()=>{});var k8,E8,tR=d(()=>{k8=1.7580993408473768,E8=1.0507009873554805});var $8,R8,A8,D8,F8,_8,eR=d(()=>{$8=.3275911,R8=.254829592,A8=-.284496736,D8=1.421413741,F8=-1.453152027,_8=1.061405429});function O8(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function P8(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function L8(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function M8(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function B8(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function V8(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function G8(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function z8(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var rR=d(()=>{});function U8(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(W8,"").length)/uC.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${uC}").`);let[o,n]=r.split(uC);R(o.indexOf(nR)===-1,()=>`The ellipsis notation ("${nR}") is not supported yet.`);let s=o.split(oR),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(h=>h.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==oR&&i.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(i.indexOf(s[m][f]))}let l=i.length,c=n.length,u=[];for(let m=c;m<l;++m)u.push(m);return{allDims:i,summedDims:u,idDims:p}}function H8(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function q8(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:R(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function K8(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],p=j8(t,i);for(let l of p)s.indexOf(l)===-1&&(o[a].push(l),s.push(l))}return{path:e,steps:o}}function X8(r){return r.every((t,e)=>t===e)}function j8(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}var uC,W8,oR,nR,sR=d(()=>{Ca();uC="->",W8=/->/g,oR=",",nR="..."});function Y8(r,t,e=0){let o=[];if(typeof t=="number")R(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);R(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,p)=>p>0?i+p:i);t[s]=r.shape[e]-a}R(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}var aR=d(()=>{j()});function Z8(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function Q8(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function J8(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}var iR=d(()=>{});function tY(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function eY(r,t){return`size ${r} must be non-negative, not ${t}`}function rY(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function oY(r,t){let e=Pt(r),o=Pt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function nY(r,t){let e=Pt(r),o=Pt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}var pR=d(()=>{j();});function sY(){return"segment ids must be >= 0"}function aY(){return"segment ids are not increasing"}function iY(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function pY(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var lR=d(()=>{});var mC={};Vt(mC,{collectGatherOpShapeInfo:()=>uY,computeOutShape:()=>cY,segOpComputeOptimalWindowSize:()=>lY});function lY(r,t){let e=!1,o;for(r<=eh?(o=r,e=!0):o=Sl(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=Sl(r,o+1);return o}function cY(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function uY(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let u=0;u<o;++u)if(r.shape[u]!==t.shape[u])throw new Error(`x.shape[${u}]: ${r.shape[u]} should be equal to indices.shape[${u}]: ${t.shape[u]}.`);let a=r.shape[e],i=[],p=1,l=1,c=1;for(let u=0;u<o;++u)i.push(r.shape[u]),p*=r.shape[u];for(let u=o;u<e;u++)i.push(r.shape[u]),l*=r.shape[u];for(let u=o;u<n;u++)i.push(t.shape[u]);for(let u=e+1;u<s;u++)i.push(r.shape[u]),c*=r.shape[u];return{batchSize:p,sliceSize:c,outerSize:l,dimSize:a,outputShape:i}}var cR=d(()=>{j();cC();});var k={};Vt(k,{ERF_A1:()=>R8,ERF_A2:()=>A8,ERF_A3:()=>D8,ERF_A4:()=>F8,ERF_A5:()=>_8,ERF_P:()=>$8,PARALLELIZE_THRESHOLD:()=>eh,RowPartitionType:()=>tn,SELU_SCALE:()=>E8,SELU_SCALEALPHA:()=>k8,applyActivation:()=>jp,assertAndGetBroadcastShape:()=>Wt,assertAxesAreInnerMostDims:()=>DK,assertParamsConsistent:()=>d8,assignToTypedArray:()=>V8,axesAreInnerMostDims:()=>nb,calculateShapes:()=>I1,checkEinsumDimSizes:()=>q8,checkPadOnDimRoundingMode:()=>be,combineLocations:()=>tN,combineRaggedTensorToTensorShapes:()=>g8,complexWithEvenIndex:()=>L8,complexWithOddIndex:()=>M8,computeConv2DInfo:()=>gp,computeConv3DInfo:()=>kI,computeDefaultPad:()=>Dy,computeDilation2DInfo:()=>kq,computeOptimalWindowSize:()=>C8,computeOutAndReduceShapes:()=>AK,computeOutShape:()=>h8,computePool2DInfo:()=>Ay,computePool3DInfo:()=>Eq,convertConv2DDataFormat:()=>EI,decodeEinsumEquation:()=>U8,eitherStridesOrDilationsAreOne:()=>tr,expandShapeToKeepDim:()=>Cn,exponent:()=>z8,exponents:()=>G8,fromStringArrayToUint8:()=>fY,fromUint8ToStringArray:()=>mY,getAxesPermutation:()=>FK,getBroadcastDims:()=>ZI,getComplexWithIndex:()=>B8,getEinsumComputePath:()=>K8,getEinsumPermutation:()=>H8,getFusedBiasGradient:()=>Xp,getFusedDyActivation:()=>Kp,getImageCenter:()=>T8,getInnerMostAxes:()=>OK,getPermuted:()=>S8,getRaggedRank:()=>y8,getReductionAxes:()=>Xf,getReshaped:()=>w8,getReshapedPermuted:()=>I8,getRowPartitionTypesHelper:()=>x8,getSliceBeginCoords:()=>N8,getSliceSize:()=>v8,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>Z8,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>Q8,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>J8,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>rY,getSparseReshapeInputOutputMismatchErrorMessage:()=>nY,getSparseReshapeInputOutputMultipleErrorMessage:()=>oY,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>tY,getSparseReshapeNegativeOutputDimErrorMessage:()=>eY,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>pY,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>sY,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>aY,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>iY,getUndoAxesPermutation:()=>_K,isIdentityPermutation:()=>X8,log:()=>UH,mergeRealAndImagArrays:()=>O8,prepareAndValidate:()=>P2,prepareSplitSize:()=>Y8,segment_util:()=>mC,shouldFuse:()=>Yp,slice_util:()=>$e,splitRealAndImagArrays:()=>P8,tupleValuesAreOne:()=>hp,upcastType:()=>de,validateDefaultValueShape:()=>b8,validateInput:()=>$d,validateUpdateShape:()=>T0,warn:()=>Mo});function mY(r){try{return r.map(t=>Gl(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function fY(r){return r.map(t=>Hs(t))}var uR=d(()=>{j();Xl();De();Y2();fr();nc();Z2();cC();eC();Bf();Q2();J2();J0();Ad();tR();nc();eR();Af();rR();sR();aR();iR();pR();lR();cR();});var Be={};Vt(Be,{nonMaxSuppressionV3Impl:()=>Pd,nonMaxSuppressionV4Impl:()=>Ld,nonMaxSuppressionV5Impl:()=>Md,whereImpl:()=>Ed});var mR=d(()=>{Bm();b0();});var fR=d(()=>{R2();F2();De();O2();J0();Ad();eC();Qo();ne();KN();j();K2();oC();nC();sC();aC();iC();ta();lC();pC();Jd();U();Bf();wt();ko();X2();Jr();Ff();Nn();He();j2();uR();$0();mR();ty();X();});var Um={};Vt(Um,{Abs:()=>Ta,Acos:()=>Zn,Acosh:()=>Qn,AdadeltaOptimizer:()=>ea,AdagradOptimizer:()=>ra,AdamOptimizer:()=>oa,AdamaxOptimizer:()=>na,Add:()=>un,AddN:()=>wa,All:()=>vl,Any:()=>kl,ArgMax:()=>Sa,ArgMin:()=>Ia,Asin:()=>Jn,Asinh:()=>ts,Atan:()=>es,Atan2:()=>os,Atanh:()=>rs,AvgPool:()=>Na,AvgPool3D:()=>va,AvgPool3DGrad:()=>Zc,AvgPoolGrad:()=>Yc,BatchMatMul:()=>ka,BatchToSpaceND:()=>Ea,Bincount:()=>$a,BroadcastArgs:()=>Ra,BroadcastTo:()=>MH,Cast:()=>mn,Ceil:()=>ns,ClipByValue:()=>ss,Complex:()=>Aa,ComplexAbs:()=>Da,Concat:()=>Fa,Conv2D:()=>_a,Conv2DBackpropFilter:()=>Oa,Conv2DBackpropInput:()=>Pa,Conv3D:()=>La,Conv3DBackpropFilterV2:()=>Qc,Conv3DBackpropInputV2:()=>Ma,Cos:()=>Ba,Cosh:()=>as,CropAndResize:()=>za,Cumprod:()=>Va,Cumsum:()=>Ga,DataStorage:()=>jn,DenseBincount:()=>Wa,DepthToSpace:()=>Ua,DepthwiseConv2dNative:()=>Ha,DepthwiseConv2dNativeBackpropFilter:()=>qa,DepthwiseConv2dNativeBackpropInput:()=>Ka,Diag:()=>Xa,Dilation2D:()=>ja,Dilation2DBackpropFilter:()=>Rf,Dilation2DBackpropInput:()=>$f,ENV:()=>kf,Einsum:()=>Ya,Elu:()=>Za,EluGrad:()=>Jc,Environment:()=>Nl,Equal:()=>ps,Erf:()=>Qa,Exp:()=>Ja,ExpandDims:()=>ti,Expm1:()=>ls,FFT:()=>El,Fill:()=>ei,FlipLeftRight:()=>ri,Floor:()=>cs,FloorDiv:()=>us,FromPixels:()=>_l,FusedBatchNorm:()=>oi,FusedConv2D:()=>zs,FusedDepthwiseConv2D:()=>Ws,GatherNd:()=>si,GatherV2:()=>ni,Greater:()=>ms,GreaterEqual:()=>fs,IFFT:()=>ai,Identity:()=>fn,Imag:()=>ii,IsFinite:()=>ds,IsInf:()=>hs,IsNan:()=>gs,KernelBackend:()=>Oo,LRN:()=>$l,LRNGrad:()=>tu,LeakyRelu:()=>pi,Less:()=>xs,LessEqual:()=>ys,LinSpace:()=>li,Log:()=>ci,Log1p:()=>bs,LogSoftmax:()=>VH,LogicalAnd:()=>Cs,LogicalNot:()=>Ts,LogicalOr:()=>ws,LogicalXor:()=>BH,LowerBound:()=>GH,Max:()=>Rl,MaxPool:()=>ui,MaxPool3D:()=>mi,MaxPool3DGrad:()=>ru,MaxPoolGrad:()=>eu,MaxPoolWithArgmax:()=>fi,Maximum:()=>Ss,Mean:()=>di,Min:()=>Al,Minimum:()=>Is,MirrorPad:()=>hi,Mod:()=>gi,MomentumOptimizer:()=>sa,Multinomial:()=>xi,Multiply:()=>Ns,Neg:()=>Dl,NonMaxSuppressionV3:()=>yi,NonMaxSuppressionV4:()=>bi,NonMaxSuppressionV5:()=>Ci,NotEqual:()=>vs,OP_SCOPE_SUFFIX:()=>Gf,OneHot:()=>wi,OnesLike:()=>Ti,Optimizer:()=>rr,OptimizerConstructors:()=>eo,Pack:()=>Si,PadV2:()=>Ii,Pool:()=>zH,Pow:()=>Ni,Prelu:()=>vi,Prod:()=>ki,RMSPropOptimizer:()=>aa,RaggedGather:()=>Ei,RaggedTensorToTensor:()=>$i,Range:()=>Ri,Rank:()=>Mf,Real:()=>Ai,RealDiv:()=>is,Reciprocal:()=>ks,Reduction:()=>ce,Relu:()=>Es,Relu6:()=>$s,Reshape:()=>Di,ResizeBilinear:()=>_i,ResizeBilinearGrad:()=>nu,ResizeNearestNeighbor:()=>Fi,ResizeNearestNeighborGrad:()=>ou,Reverse:()=>Oi,RotateWithOffset:()=>ip,Round:()=>Rs,Rsqrt:()=>As,SGDOptimizer:()=>Jo,ScatterNd:()=>Pi,SearchSorted:()=>Li,Select:()=>Mi,Selu:()=>Ds,Sigmoid:()=>Os,Sign:()=>_s,Sin:()=>Vi,Sinh:()=>Fs,Slice:()=>Bi,Softmax:()=>Wi,Softplus:()=>Ps,SpaceToBatchND:()=>Gi,SparseFillEmptyRows:()=>Ui,SparseReshape:()=>Hi,SparseSegmentMean:()=>qi,SparseSegmentSum:()=>Ki,SparseToDense:()=>Xi,SplitV:()=>zi,Sqrt:()=>Ls,Square:()=>su,SquaredDifference:()=>Ms,Step:()=>Vs,StridedSlice:()=>ji,StringNGrams:()=>Yi,StringSplit:()=>Zi,StringToHashBucketFast:()=>Qi,Sub:()=>Ji,Sum:()=>Fl,Tan:()=>tp,Tanh:()=>Bs,Tensor:()=>Gt,TensorBuffer:()=>Ht,Tile:()=>dn,TopK:()=>ep,Transform:()=>rp,Transpose:()=>hn,Unique:()=>op,Unpack:()=>np,UnsortedSegmentSum:()=>sp,UpperBound:()=>WH,Variable:()=>Bo,ZerosLike:()=>ap,_FusedMatMul:()=>Gs,abs:()=>we,acos:()=>du,acosh:()=>hu,add:()=>ut,addN:()=>Iy,all:()=>gu,any:()=>xu,argMax:()=>yu,argMin:()=>bu,asin:()=>Cu,asinh:()=>Tu,atan:()=>wu,atan2:()=>Su,atanh:()=>Iu,avgPool:()=>xp,avgPool3d:()=>Fy,backend:()=>dj,backend_util:()=>k,basicLSTMCell:()=>Oy,batchNorm:()=>yo,batchNorm2d:()=>Py,batchNorm3d:()=>Ly,batchNorm4d:()=>My,batchToSpaceND:()=>yp,bincount:()=>vu,booleanMaskAsync:()=>b1,broadcastArgs:()=>Vy,broadcastTo:()=>bo,broadcast_util:()=>wo,browser:()=>Z0,buffer:()=>ct,cast:()=>vt,ceil:()=>ku,clipByValue:()=>Eu,clone:()=>dr,complex:()=>ar,concat:()=>Yt,concat1d:()=>$u,concat2d:()=>Gy,concat3d:()=>zy,concat4d:()=>Wy,conv1d:()=>Ru,conv2d:()=>To,conv2dTranspose:()=>Au,conv3d:()=>Ky,conv3dTranspose:()=>Xy,copyRegisteredKernels:()=>XH,cos:()=>Du,cosh:()=>Fu,cosineWindow:()=>oc,cumprod:()=>_u,cumsum:()=>Ou,customGrad:()=>er,denseBincount:()=>Zy,deprecationWarn:()=>T1,depthToSpace:()=>Pu,depthwiseConv2d:()=>yn,device_util:()=>Dn,diag:()=>Jy,dilation2d:()=>Mu,disableDeprecationWarnings:()=>oj,dispose:()=>Ce,disposeVariables:()=>nj,div:()=>Ft,divNoNan:()=>Bu,dot:()=>Vu,dropout:()=>O1,einsum:()=>ob,elu:()=>wp,enableDebugMode:()=>rj,enableProdMode:()=>ej,enclosingPowerOfTwo:()=>Dd,engine:()=>vo,env:()=>P,equal:()=>Cp,erf:()=>Gu,euclideanNorm:()=>Wu,exp:()=>hr,expandDims:()=>Sr,expm1:()=>Uu,eye:()=>qu,fft:()=>kn,fill:()=>Co,findBackend:()=>mj,findBackendFactory:()=>fj,floor:()=>Sp,floorDiv:()=>bp,fused:()=>Fd,gather:()=>Ip,gatherND:()=>A1,gather_util:()=>Q0,getBackend:()=>cj,getGradient:()=>Df,getKernel:()=>Pl,getKernelsForBackend:()=>iu,grad:()=>iN,grads:()=>pN,greater:()=>Wo,greaterEqual:()=>Np,ifft:()=>Ko,imag:()=>Sn,image:()=>fk,inTopKAsync:()=>L1,io:()=>uc,irfft:()=>Wp,isFinite:()=>ju,isInf:()=>Yu,isNaN:()=>Zu,keep:()=>Ir,kernel_impls:()=>Be,leakyRelu:()=>vp,less:()=>Qu,lessEqual:()=>In,linalg:()=>dk,linspace:()=>lb,localResponseNormalization:()=>tm,log:()=>Zr,log1p:()=>kp,logSigmoid:()=>rm,logSoftmax:()=>om,logSumExp:()=>$p,logicalAnd:()=>Uo,logicalNot:()=>Rp,logicalOr:()=>Ap,logicalXor:()=>sm,losses:()=>hk,lowerBound:()=>db,matMul:()=>Lt,math:()=>Y0,max:()=>Lr,maxPool:()=>Dp,maxPool3d:()=>hb,maxPoolWithArgmax:()=>gb,maximum:()=>Fp,mean:()=>Ho,memory:()=>sj,meshgrid:()=>xb,min:()=>js,minimum:()=>_p,mirrorPad:()=>pm,mod:()=>lm,moments:()=>Cb,movingAverage:()=>w1,mul:()=>rt,multiRNNCell:()=>Tb,multinomial:()=>wb,neg:()=>Pe,nextFrame:()=>th,norm:()=>zo,notEqual:()=>Op,oneHot:()=>Zs,ones:()=>Io,onesLike:()=>cm,op:()=>N,outerProduct:()=>Sb,pad:()=>Mr,pad1d:()=>Ib,pad2d:()=>Nb,pad3d:()=>vb,pad4d:()=>kb,pool:()=>um,pow:()=>jr,prelu:()=>Mp,print:()=>mm,prod:()=>fm,profile:()=>aj,raggedGather:()=>Ab,raggedTensorToTensor:()=>Db,rand:()=>Fb,randomGamma:()=>Hb,randomNormal:()=>hm,randomStandardNormal:()=>Kb,randomUniform:()=>gm,range:()=>vn,ready:()=>lj,real:()=>qo,reciprocal:()=>ym,registerBackend:()=>Pm,registerGradient:()=>HH,registerKernel:()=>Ll,relu:()=>No,relu6:()=>Gp,removeBackend:()=>uj,reshape:()=>V,reverse:()=>lr,reverse1d:()=>jb,reverse2d:()=>Yb,reverse3d:()=>Zb,reverse4d:()=>Qb,rfft:()=>En,round:()=>zp,rsqrt:()=>bm,scalar:()=>gt,scatterND:()=>N1,scatter_util:()=>Rd,searchSorted:()=>Jl,selu:()=>Cm,separableConv2d:()=>Tm,serialization:()=>rC,setBackend:()=>pj,setPlatform:()=>hj,setdiff1dAsync:()=>r0,sigmoid:()=>Pr,sign:()=>wm,signal:()=>Gd,sin:()=>Sm,sinh:()=>Im,slice:()=>At,slice1d:()=>o0,slice2d:()=>n0,slice3d:()=>s0,slice4d:()=>a0,slice_util:()=>$e,softmax:()=>Nm,softplus:()=>Ep,spaceToBatchND:()=>Lp,sparse:()=>gk,sparseToDense:()=>$1,spectral:()=>mk,split:()=>Qr,sqrt:()=>Xe,square:()=>Ie,squaredDifference:()=>Up,squeeze:()=>$n,stack:()=>Le,step:()=>Hp,stridedSlice:()=>km,string:()=>xk,sub:()=>yt,sum:()=>Mt,sumOutType:()=>qs,tan:()=>Em,tanh:()=>Ks,tensor:()=>Me,tensor1d:()=>je,tensor2d:()=>Rn,tensor3d:()=>Rm,tensor4d:()=>c0,tensor5d:()=>u0,tensor6d:()=>m0,tensor_util:()=>Ty,test_util:()=>Ub,tidy:()=>kt,tile:()=>So,time:()=>ij,topk:()=>Am,train:()=>m8,transpose:()=>An,truncatedNormal:()=>d0,unique:()=>Dm,unregisterGradient:()=>KH,unregisterKernel:()=>qH,unsortedSegmentSum:()=>Fm,unstack:()=>cr,upcastType:()=>de,upperBound:()=>x0,util:()=>b,valueAndGrad:()=>lN,valueAndGrads:()=>cN,variable:()=>y0,variableGrads:()=>rd,version_core:()=>q2,where:()=>wr,whereAsync:()=>Om,zeros:()=>gr,zerosLike:()=>he});var v=d(()=>{x2();fR();});var dY,dR=d(()=>{v();dY=P();dY.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")})});var Br,hR,gR=d(()=>{(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(Br||(Br={}));(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(hR||(hR={}))});function rh(r){return gY[r]}var gY,oh=d(()=>{gY={}});function T(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return Re(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,p).map(m=>Re(m,e,o,n));let l=Re(t.inputNames.slice(i)[0],e,o,n),c=l.dataSync();return s.type==="number"?c[0]:b.toNestedArray(l.shape,c)}let a=t.attrParams[r];return a&&a.value}function Re(r,t,e,o){let[n,s]=ur(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[nh(n,i)]);return a!==void 0?t[nh(n,a)][s]:void 0}function xR(r,t,e){return t[nh(r,e.currentContextId)]}function ro(r,t){let[e,o,n]=ur(r);return[nh(e,t&&t.currentContextId),o,n]}function nh(r,t){return t?`${r}-${t}`:r}function ur(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function Hm(r,t,e){let o=T("pad",r,t,e);if(o==="explicit"){o=T("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function $o(r){return r.kept?r:dr(r)}var ge=d(()=>{v();});var fC={};Vt(fC,{json:()=>xY});var xY,yR=d(()=>{xY=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});var dC={};Vt(dC,{json:()=>yY});var yY,bR=d(()=>{yY=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});var hC={};Vt(hC,{json:()=>bY});var bY,CR=d(()=>{bY=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}]});var gC={};Vt(gC,{json:()=>CY});var CY,TR=d(()=>{CY=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}]});var xC={};Vt(xC,{json:()=>TY});var TY,wR=d(()=>{TY=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}]});var yC={};Vt(yC,{json:()=>wY});var wY,SR=d(()=>{wY=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});var bC={};Vt(bC,{json:()=>SY});var SY,IR=d(()=>{SY=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}]});var CC={};Vt(CC,{json:()=>IY});var IY,NR=d(()=>{IY=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}]});var TC={};Vt(TC,{json:()=>NY});var NY,vR=d(()=>{NY=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}]});var wC={};Vt(wC,{json:()=>vY});var vY,kR=d(()=>{vY=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}]});var SC={};Vt(SC,{json:()=>kY});var kY,ER=d(()=>{kY=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}]});var IC={};Vt(IC,{json:()=>EY});var EY,$R=d(()=>{EY=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}]});var NC={};Vt(NC,{json:()=>$Y});var $Y,RR=d(()=>{$Y=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}]});var vC={};Vt(vC,{json:()=>RY});var RY,AR=d(()=>{RY=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}]});var kC={};Vt(kC,{json:()=>AY});var AY,DR=d(()=>{AY=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}]});var EC={};Vt(EC,{json:()=>DY});var DY,FR=d(()=>{DY=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}]});var $C={};Vt($C,{json:()=>FY});var FY,_R=d(()=>{FY=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}]});var RC={};Vt(RC,{json:()=>_Y});var _Y,OR=d(()=>{_Y=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}]});var AC={};Vt(AC,{json:()=>OY});var OY,PR=d(()=>{OY=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}]});function PY(r){let t=P().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function MR(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):PY(r);return t?e:e.toLowerCase()}function sh(r,t,e,o=!1){let n=r[t];return n!=null?MR(n.s,o):e}function ah(r,t,e){let o=r[t];return o?o.b:e}function ih(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function DC(r){switch(typeof r=="string"&&(r=Br[r]),r){case Br.DT_FLOAT:case Br.DT_HALF:return"float32";case Br.DT_INT32:case Br.DT_INT64:case Br.DT_INT8:case Br.DT_UINT8:return"int32";case Br.DT_BOOL:return"bool";case Br.DT_DOUBLE:return"float32";case Br.DT_STRING:return"string";default:return null}}function LR(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function ph(r,t,e){let o=r[t];return o&&o.type?DC(o.type):e}function lh(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>DC(n)):e}function BR(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function ch(r,t,e){let o=r[t];return o&&o.shape?BR(o.shape):e}function uh(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function mh(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>MR(s,o)):e}function fh(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>BR(n)):e}function dh(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var qm,FC=d(()=>{v();gR();oh();ge();yR();bR();CR();TR();wR();SR();IR();NR();vR();kR();ER();$R();RR();AR();DR();FR();_R();OR();PR();qm=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[fC,dC,hC,gC,xC,yC,bC,CC,TC,wC,SC,IC,NC,vC,kC,EC,$C,RC,AC],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((g,x)=>(g[x.name]=this.mapNode(x),x.op.startsWith("Placeholder")?n.push(g[x.name]):x.op==="Const"?s.push(g[x.name]):(x.input==null||x.input.length===0)&&a.push(g[x.name]),g),{}),p=[],l=[],c={},u={};e!=null&&(c=this.mapSignatureEntries(e.inputs),u=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(g=>{let x=i[g];x.inputNames.forEach((y,C)=>{let[S,,I]=ro(y),$=i[S];if($.outputs!=null){let A=$.outputs.indexOf(I);if(A!==-1){let F=`${S}:${A}`;x.inputNames[C]=F}}x.inputs.push($),$.children.push(x)})}),Object.keys(u).length===0?m.forEach(g=>{let x=i[g];x.children.length===0&&l.push(x)}):Object.keys(u).forEach(g=>{let[x]=ro(g),y=i[x];y!=null&&(y.signatureKey=u[g],l.push(y))}),Object.keys(c).length>0?Object.keys(c).forEach(g=>{let[x]=ro(g),y=i[x];y&&(y.signatureKey=c[g],p.push(y))}):p=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((g,x)=>(g[x.signature.name]=this.mapFunction(x),g),{}));let h={nodes:i,inputs:p,outputs:l,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(h.initNodes=a),h}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=rh(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=sh(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=sh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=mh(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=mh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=ih(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=ih(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=uh(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=uh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=ah(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=ah(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=dh(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=dh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=ch(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=ch(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=fh(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=fh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=ph(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=ph(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=lh(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=lh(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=LR(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=LR(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((u,m)=>(u[m.name]=this.mapNode(m),m.op==="Const"&&n.push(u[m.name]),u),{}));let a=[],i=[];t.signature.inputArg.forEach(u=>{let[m]=ro(u.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:DC(u.type),type:"dtype"}},children:[]};f.signatureKey=u.name,a.push(f),s[m]=f}),Object.keys(s).forEach(u=>{let m=s[u];m.inputNames.forEach((f,h)=>{let[g,,x]=ro(f),y=s[g];if(y.outputs!=null){let C=y.outputs.indexOf(x);if(C!==-1){let S=`${g}:${C}`;m.inputNames[h]=S}}m.inputs.push(y),y.children.push(m)})});let l=t.ret;t.signature.outputArg.forEach(u=>{let[m,f]=ro(l[u.name]),h=s[m];h!=null&&(h.defaultOutput=f,i.push(h))});let c=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:c}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}}});var hh,VR=d(()=>{ge();FC();hh=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return Re(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return Re(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return ih(this.node.rawAttrs,t,e);if(o.s!=null)return sh(this.node.rawAttrs,t,e);if(o.b!=null)return ah(this.node.rawAttrs,t,e);if(o.shape!=null)return ch(this.node.rawAttrs,t,e);if(o.type!=null)return ph(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return uh(this.node.rawAttrs,t,e);if(o.list.s!=null)return mh(this.node.rawAttrs,t,e);if(o.list.shape!=null)return fh(this.node.rawAttrs,t,e);if(o.list.b!=null)return dh(this.node.rawAttrs,t,e);if(o.list.type!=null)return lh(this.node.rawAttrs,t,e)}return e}}});var qt={};Vt(qt,{OP_SCOPE_SUFFIX:()=>Gf,abs:()=>we,acos:()=>du,acosh:()=>hu,add:()=>ut,addN:()=>Iy,all:()=>gu,any:()=>xu,argMax:()=>yu,argMin:()=>bu,asin:()=>Cu,asinh:()=>Tu,atan:()=>wu,atan2:()=>Su,atanh:()=>Iu,avgPool:()=>xp,avgPool3d:()=>Fy,basicLSTMCell:()=>Oy,batchNorm:()=>yo,batchNorm2d:()=>Py,batchNorm3d:()=>Ly,batchNorm4d:()=>My,batchToSpaceND:()=>yp,bincount:()=>vu,booleanMaskAsync:()=>b1,broadcastArgs:()=>Vy,broadcastTo:()=>bo,buffer:()=>ct,cast:()=>vt,ceil:()=>ku,clipByValue:()=>Eu,clone:()=>dr,complex:()=>ar,concat:()=>Yt,concat1d:()=>$u,concat2d:()=>Gy,concat3d:()=>zy,concat4d:()=>Wy,conv1d:()=>Ru,conv2d:()=>To,conv2dTranspose:()=>Au,conv3d:()=>Ky,conv3dTranspose:()=>Xy,cos:()=>Du,cosh:()=>Fu,cosineWindow:()=>oc,cumprod:()=>_u,cumsum:()=>Ou,denseBincount:()=>Zy,depthToSpace:()=>Pu,depthwiseConv2d:()=>yn,diag:()=>Jy,dilation2d:()=>Mu,div:()=>Ft,divNoNan:()=>Bu,dot:()=>Vu,dropout:()=>O1,einsum:()=>ob,elu:()=>wp,enclosingPowerOfTwo:()=>Dd,equal:()=>Cp,erf:()=>Gu,euclideanNorm:()=>Wu,exp:()=>hr,expandDims:()=>Sr,expm1:()=>Uu,eye:()=>qu,fft:()=>kn,fill:()=>Co,floor:()=>Sp,floorDiv:()=>bp,fused:()=>Fd,gather:()=>Ip,gatherND:()=>A1,greater:()=>Wo,greaterEqual:()=>Np,ifft:()=>Ko,imag:()=>Sn,image:()=>fk,inTopKAsync:()=>L1,irfft:()=>Wp,isFinite:()=>ju,isInf:()=>Yu,isNaN:()=>Zu,leakyRelu:()=>vp,less:()=>Qu,lessEqual:()=>In,linalg:()=>dk,linspace:()=>lb,localResponseNormalization:()=>tm,log:()=>Zr,log1p:()=>kp,logSigmoid:()=>rm,logSoftmax:()=>om,logSumExp:()=>$p,logicalAnd:()=>Uo,logicalNot:()=>Rp,logicalOr:()=>Ap,logicalXor:()=>sm,losses:()=>hk,lowerBound:()=>db,matMul:()=>Lt,max:()=>Lr,maxPool:()=>Dp,maxPool3d:()=>hb,maxPoolWithArgmax:()=>gb,maximum:()=>Fp,mean:()=>Ho,meshgrid:()=>xb,min:()=>js,minimum:()=>_p,mirrorPad:()=>pm,mod:()=>lm,moments:()=>Cb,movingAverage:()=>w1,mul:()=>rt,multiRNNCell:()=>Tb,multinomial:()=>wb,neg:()=>Pe,norm:()=>zo,notEqual:()=>Op,oneHot:()=>Zs,ones:()=>Io,onesLike:()=>cm,op:()=>N,outerProduct:()=>Sb,pad:()=>Mr,pad1d:()=>Ib,pad2d:()=>Nb,pad3d:()=>vb,pad4d:()=>kb,pool:()=>um,pow:()=>jr,prelu:()=>Mp,print:()=>mm,prod:()=>fm,raggedGather:()=>Ab,raggedTensorToTensor:()=>Db,rand:()=>Fb,randomGamma:()=>Hb,randomNormal:()=>hm,randomStandardNormal:()=>Kb,randomUniform:()=>gm,range:()=>vn,real:()=>qo,reciprocal:()=>ym,relu:()=>No,relu6:()=>Gp,reshape:()=>V,reverse:()=>lr,reverse1d:()=>jb,reverse2d:()=>Yb,reverse3d:()=>Zb,reverse4d:()=>Qb,rfft:()=>En,round:()=>zp,rsqrt:()=>bm,scalar:()=>gt,scatterND:()=>N1,searchSorted:()=>Jl,selu:()=>Cm,separableConv2d:()=>Tm,setdiff1dAsync:()=>r0,sigmoid:()=>Pr,sign:()=>wm,signal:()=>Gd,sin:()=>Sm,sinh:()=>Im,slice:()=>At,slice1d:()=>o0,slice2d:()=>n0,slice3d:()=>s0,slice4d:()=>a0,softmax:()=>Nm,softplus:()=>Ep,spaceToBatchND:()=>Lp,sparse:()=>gk,sparseToDense:()=>$1,spectral:()=>mk,split:()=>Qr,sqrt:()=>Xe,square:()=>Ie,squaredDifference:()=>Up,squeeze:()=>$n,stack:()=>Le,step:()=>Hp,stridedSlice:()=>km,string:()=>xk,sub:()=>yt,sum:()=>Mt,tan:()=>Em,tanh:()=>Ks,tensor:()=>Me,tensor1d:()=>je,tensor2d:()=>Rn,tensor3d:()=>Rm,tensor4d:()=>c0,tensor5d:()=>u0,tensor6d:()=>m0,tile:()=>So,topk:()=>Am,transpose:()=>An,truncatedNormal:()=>d0,unique:()=>Dm,unsortedSegmentSum:()=>Fm,unstack:()=>cr,upperBound:()=>x0,variable:()=>y0,where:()=>wr,whereAsync:()=>Om,zeros:()=>gr,zerosLike:()=>he});var Ve=d(()=>{wt();});var GR,zR=d(()=>{Ve();ge();GR=(r,t,e,o=qt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(T("a",r,t,e),T("b",r,t,e))];case"AddN":return[o.addN(T("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(T("a",r,t,e),T("b",r,t,e))];case"Mul":return[o.mul(T("a",r,t,e),T("b",r,t,e))];case"RealDiv":case"Div":return[o.div(T("a",r,t,e),T("b",r,t,e))];case"DivNoNan":return[o.divNoNan(T("a",r,t,e),T("b",r,t,e))];case"FloorDiv":return[o.floorDiv(T("a",r,t,e),T("b",r,t,e))];case"Sub":return[o.sub(T("a",r,t,e),T("b",r,t,e))];case"Minimum":return[o.minimum(T("a",r,t,e),T("b",r,t,e))];case"Maximum":return[o.maximum(T("a",r,t,e),T("b",r,t,e))];case"Pow":return[o.pow(T("a",r,t,e),T("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(T("a",r,t,e),T("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var WR,UR=d(()=>{Ve();ge();WR=(r,t,e,o=qt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(T("x",r,t,e))];case"Acos":return[o.acos(T("x",r,t,e))];case"Acosh":return[o.acosh(T("x",r,t,e))];case"Asin":return[o.asin(T("x",r,t,e))];case"Asinh":return[o.asinh(T("x",r,t,e))];case"Atan":return[o.atan(T("x",r,t,e))];case"Atan2":return[o.atan2(T("x",r,t,e),T("y",r,t,e))];case"Atanh":return[o.atanh(T("x",r,t,e))];case"Ceil":return[o.ceil(T("x",r,t,e))];case"Complex":return[o.complex(T("real",r,t,e),T("imag",r,t,e))];case"Cos":return[o.cos(T("x",r,t,e))];case"Cosh":return[o.cosh(T("x",r,t,e))];case"Elu":return[o.elu(T("x",r,t,e))];case"Erf":return[o.erf(T("x",r,t,e))];case"Exp":return[o.exp(T("x",r,t,e))];case"Expm1":return[o.expm1(T("x",r,t,e))];case"Floor":return[o.floor(T("x",r,t,e))];case"Log":return[o.log(T("x",r,t,e))];case"Log1p":return[o.log1p(T("x",r,t,e))];case"Imag":return[o.imag(T("x",r,t,e))];case"Neg":return[o.neg(T("x",r,t,e))];case"Reciprocal":return[o.reciprocal(T("x",r,t,e))];case"Real":return[o.real(T("x",r,t,e))];case"Relu":return[o.relu(T("x",r,t,e))];case"Round":return[o.round(T("x",r,t,e))];case"Selu":return[o.selu(T("x",r,t,e))];case"Sigmoid":return[o.sigmoid(T("x",r,t,e))];case"Sin":return[o.sin(T("x",r,t,e))];case"Sign":return[o.sign(T("x",r,t,e))];case"Sinh":return[o.sinh(T("x",r,t,e))];case"Softplus":return[o.softplus(T("x",r,t,e))];case"Sqrt":return[o.sqrt(T("x",r,t,e))];case"Square":return[o.square(T("x",r,t,e))];case"Tanh":return[o.tanh(T("x",r,t,e))];case"Tan":return[o.tan(T("x",r,t,e))];case"ClipByValue":return[o.clipByValue(T("x",r,t,e),T("clipValueMin",r,t,e),T("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(T("x",r,t,e))];case"Rsqrt":return[o.rsqrt(Re(r.inputNames[0],t,e))];case"Prod":return[o.prod(T("x",r,t,e),T("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(T("x",r,t,e),T("alpha",r,t,e))];case"Prelu":return[o.prelu(T("x",r,t,e),T("alpha",r,t,e))];case"IsNan":return[o.isNaN(Re(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});function vr(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){b.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];b.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function HR(r){return!(typeof r=="number"||r.some(t=>t<0))}function mc(r,t,e){let o=gh(r,e),n=!HR(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=gh(s.shape,o)}),!HR(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function gh(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var _C=d(()=>{v();});var xh,qR=d(()=>{v();_C();xh=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=gt(0),Ir(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),vr(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,Ir(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return Me([],[0].concat(this.elementShape));let o=this.readMany(t);return vr(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),Le(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return Me([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return vr(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),Yt(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,cr(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(p=>(o+=p,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];kt(()=>{e=V(e,[1,o,s]);for(let p=0;p<t.length;++p){let c=[0,p===0?0:n[p-1],0],u=[1,t[p],s];a[p]=V(At(e,c,u),this.elementShape)}return a});let i=[];for(let p=0;p<t.length;p++)i[p]=p;this.writeMany(i,a)}}});function KR(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);vr(n,t,"TensorList shape mismatch: ");let s=cr(r);return new fc(s,t,o)}function XR(r,t,e,o){return new fc([],r,t,o)}function jR(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new fc([],e,r.dtype,o),a=cr(r,0);return t.forEach((i,p)=>{s.setItem(i,a[p])}),s}function YR(r,t,e){let o=0,n=t.map(c=>(o+=c,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=gh(s,e),i=o===0?0:r.size/o,p=kt(()=>{let c=[];r=V(r,[1,o,i]);for(let u=0;u<t.length;++u){let f=[0,u===0?0:n[u-1],0],h=[1,t[u],i];c[u]=V(At(r,f,h),a)}return r.dispose(),c}),l=new fc([],e,r.dtype,t.length);for(let c=0;c<p.length;c++)l.setItem(c,p[c]);return l}var fc,ZR=d(()=>{v();_C();fc=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);vr(e,s.shape,"TensorList shape mismatch: "),Ir(s)}),this.idTensor=gt(0),this.maxNumElements=n,Ir(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);vr(t,this.elementShape,"TensorList shape mismatch: ");let n=mc(this.elementShape,this.tensors,t);return kt(()=>{let s=this.tensors.map(a=>V(a,n));return Le(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=mc(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,vr(n.shape,t,"TensorList shape mismatch: "),V(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(vr(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");Ir(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);vr(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=mc(this.elementShape,this.tensors,e);return V(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);vr(this.elementShape,e.shape,"TensorList shape mismatch: "),Ir(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);vr(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=mc(this.elementShape,this.tensors,o);return t.length===0?Me([],[0].concat(n)):kt(()=>{let s=t.map(a=>V(this.tensors[a],n));return Le(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);vr(this.elementShape,e,"TensorList shape mismatch: ");let o=mc(this.elementShape,this.tensors,e);return this.size()===0?Me([],[0].concat(o)):kt(()=>{let n=this.tensors.map(s=>V(s,o));return Yt(n,0)})}}});var QR,JR=d(()=>{v();qR();ZR();ge();QR=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=T("thenBranch",r,t,e),n=T("elseBranch",r,t,e),s=T("cond",r,t,e),a=T("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=T("body",r,t,e),n=T("cond",r,t,e),s=T("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(c=>c.id),p=await a[0].data();a.forEach(c=>{!c.kept&&i.indexOf(c.id)===-1&&c.dispose()});let l=s;for(;p[0];){let c=l;l=await e.functionMap[o].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);let u=l.map(f=>f.id);c.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&u.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&u.indexOf(f.id)===-1&&f.dispose()})}return l}case"LoopCond":{let o=T("pred",r,t,e);return[$o(o)]}case"Switch":{let o=T("pred",r,t,e),n=T("data",r,t,e);return n.kept||(n=$o(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>Re(n,t,e)!==void 0);if(o){let n=Re(o,t,e);return[$o(n)]}return}case"Enter":{let o=T("frameName",r,t,e),n=T("tensor",r,t,e);return e.enterFrame(o),[$o(n)]}case"Exit":{let o=T("tensor",r,t,e);return e.exitFrame(),[$o(o)]}case"NextIteration":{let o=T("tensor",r,t,e);return e.nextIteration(),[$o(o)]}case"TensorArrayV3":{let o=T("size",r,t,e),n=T("dtype",r,t,e),s=T("elementShape",r,t,e),a=T("dynamicSize",r,t,e),i=T("clearAfterRead",r,t,e),p=T("identicalElementShapes",r,t,e),l=T("name",r,t,e),c=new xh(l,n,o,s,p,a,i);return e.addTensorArray(c),[c.idTensor,gt(1)]}case"TensorArrayWriteV3":{let o=T("tensorArrayId",r,t,e),n=T("index",r,t,e),s=T("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=T("tensorArrayId",r,t,e),n=T("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=T("tensorArrayId",r,t,e),n=T("indices",r,t,e),s=T("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=T("tensorArrayId",r,t,e),n=T("indices",r,t,e),s=T("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=T("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=T("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=T("tensorArrayId",r,t,e),n=T("tensor",r,t,e),s=T("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=T("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[gt(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=T("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=T("tensorListId",r,t,e),n=T("index",r,t,e),s=T("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=T("tensorListId",r,t,e),n=T("index",r,t,e),s=T("elementShape",r,t,e),a=T("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=T("indices",r,t,e),n=T("tensor",r,t,e),s=T("elementShape",r,t,e),a=T("numElements",r,t,e),i=jR(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=T("elementShape",r,t,e),n=T("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=T(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,p=XR(o,n,a,i);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let o=T("tensorListId",r,t,e),n=T("indices",r,t,e),s=T("elementShape",r,t,e),a=T("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=T("tensorListId",r,t,e),n=T("elementShape",r,t,e),s=T("elementDType",r,t,e),a=T("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=T("tensor",r,t,e),n=T("elementShape",r,t,e),s=T("elementDType",r,t,e),a=KR(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=T("tensorListId",r,t,e),n=e.getTensorList(o.id),s=T("dtype",r,t,e),a=T("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=T("tensorListId",r,t,e),n=T("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=T("tensorListId",r,t,e),n=T("elementShape",r,t,e),s=T("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=T("tensor",r,t,e),n=T("elementShape",r,t,e),s=T("lengths",r,t,e),a=YR(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=T("tensorListId",r,t,e),n=e.getTensorList(o.id);return[gt(n.size(),"int32")]}case"TensorListResize":{let o=T("tensorListId",r,t,e),n=T("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});function tA(r,t,e){let[o,n]=T("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",p=o==="fusedbatchnorm",l=T("numArgs",r,t,e);if(s){if(i&&l!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&l!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let c=T("strides",r,t,e),u=Hm(r,t,e),m=T("dataFormat",r,t,e).toUpperCase(),f=T("dilations",r,t,e),[h,g]=T("args",r,t,e);a&&(g=h,h=void 0);let x=T("leakyreluAlpha",r,t,e);return{stride:c,pad:u,dataFormat:m,dilations:f,biasArg:h,preluArg:g,activationFunc:n,leakyreluAlpha:x}}var eA,rA=d(()=>{Ve();ge();eA=(r,t,e,o=qt)=>{switch(r.op){case"Conv1D":{let n=T("stride",r,t,e),s=T("pad",r,t,e),a=T("dataFormat",r,t,e).toUpperCase(),i=T("dilation",r,t,e);return[o.conv1d(T("x",r,t,e),T("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=T("strides",r,t,e),s=Hm(r,t,e),a=T("dataFormat",r,t,e).toUpperCase(),i=T("dilations",r,t,e);return[o.conv2d(T("x",r,t,e),T("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:l,activationFunc:c,leakyreluAlpha:u}=tA(r,t,e);return[o.fused.conv2d({x:T("x",r,t,e),filter:T("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:l,leakyreluAlpha:u})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:l,activationFunc:c,leakyreluAlpha:u}=tA(r,t,e);return[o.fused.depthwiseConv2d({x:T("x",r,t,e),filter:T("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:l,leakyreluAlpha:u})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=T("outputShape",r,t,e),s=T("strides",r,t,e),a=Hm(r,t,e);return[o.conv2dTranspose(T("x",r,t,e),T("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=T("strides",r,t,e),s=Hm(r,t,e),a=T("dilations",r,t,e),i=T("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(T("input",r,t,e),T("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("dataFormat",r,t,e).toUpperCase(),i=T("dilations",r,t,e);return[o.conv3d(T("x",r,t,e),T("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("kernelSize",r,t,e);return[o.avgPool(T("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("kernelSize",r,t,e);return[o.maxPool(T("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("kernelSize",r,t,e),i=T("includeBatchInIndex",r,t,e),{result:p,indexes:l}=o.maxPoolWithArgmax(T("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[p,l]}case"AvgPool3D":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("kernelSize",r,t,e);return[o.avgPool3d(T("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("kernelSize",r,t,e);return[o.maxPool3d(T("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=T("strides",r,t,e),s=T("pad",r,t,e),a=T("dilations",r,t,e),i=n[1],p=n[2],l=a[1],c=a[2];return[o.dilation2d(T("x",r,t,e),T("filter",r,t,e),[i,p],s,[l,c],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var oA,nA=d(()=>{Ve();ge();oA=(r,t,e,o=qt)=>{switch(r.op){case"Fill":{let n=T("shape",r,t,e),s=T("dtype",r,t,e),a=T("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=T("start",r,t,e),s=T("stop",r,t,e),a=T("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=T("logits",r,t,e),s=T("numSamples",r,t,e),a=T("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=T("indices",r,t,e),s=T("depth",r,t,e),a=T("onValue",r,t,e),i=T("offValue",r,t,e),p=T("dtype",r,t,e);return[o.oneHot(n,s,a,i,p)]}case"Ones":return[o.ones(T("shape",r,t,e),T("dtype",r,t,e))];case"OnesLike":return[o.onesLike(T("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(T("shape",r,t,e),T("dtype",r,t,e),T("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(T("shape",r,t,e),T("minval",r,t,e),T("maxval",r,t,e),T("dtype",r,t,e))];case"Range":{let n=T("start",r,t,e),s=T("stop",r,t,e),a=T("step",r,t,e);return[o.range(n,s,a,T("dtype",r,t,e))]}case"TruncatedNormal":{let n=T("shape",r,t,e),s=T("mean",r,t,e),a=T("stdDev",r,t,e),i=T("seed",r,t,e);return[o.truncatedNormal(n,s,a,T("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(T("shape",r,t,e),T("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(T("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});function OC(r,t,e){let o=T("boxes",r,t,e),n=T("scores",r,t,e),s=T("maxOutputSize",r,t,e),a=T("iouThreshold",r,t,e),i=T("scoreThreshold",r,t,e),p=T("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:p}}var sA,aA=d(()=>{Ve();ge();sA=async(r,t,e,o,n=qt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l,softNmsSigma:c}=OC(r,t,e),u=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,p,l,c);return[u.selectedIndices,u.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l}=OC(r,t,e),c=T("padToMaxOutputSize",r,t,e),u=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,p,l,c);return[u.selectedIndices,u.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l}=OC(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,p,l)]}case"Where":{let s=n.cast(T("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(T("x",r,t,e),T("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var iA,pA=d(()=>{Ve();ge();iA=(r,t,e,o=qt)=>{switch(r.op){case"LowerBound":{let n=T("sortedSequence",r,t,e),s=T("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=T("x",r,t,e),s=T("k",r,t,e),a=T("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=T("sortedSequence",r,t,e),s=T("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=T("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=T("x",r,t,e),s=T("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var lA,cA=d(()=>{Ve();ge();lA=(r,t,e,o=qt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=T("default",r,t,e);return[Re(r.name,t,e)||n];case"Placeholder":return[Re(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let c=T("x",r,t,e);return[$o(c)]}case"IdentityN":return T("x",r,t,e).map(c=>$o(c));case"Snapshot":let s=T("x",r,t,e);return[$o(s)];case"Shape":return[o.tensor1d(T("x",r,t,e).shape,"int32")];case"ShapeN":return T("x",r,t,e).map(c=>o.tensor1d(c.shape));case"Size":return[o.scalar(T("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(T("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=T("x",r,t,e),i=T("data",r,t,e),p=T("message",r,t,e),l=T("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let c=0;c<i.length;c++)console.log(Array.prototype.slice.call(i[c].dataSync()).slice(0,l));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var yh,uA=d(()=>{v();Ve();yh=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=gt(0),this.tensorMap=new Map,Ir(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return gt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),kt(()=>{let n=cr(e),s=o.length,a=n.length;b.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let p=o[i],l=n[i];Ir(l),this.tensorMap.set(p,l)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return kt(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return Le(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}}});var mA,fA=d(()=>{uA();ge();mA=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=T("keyDType",r,t,e),s=T("valueDType",r,t,e),a=new yh(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=T("tableHandle",r,t,e,o),s=T("keys",r,t,e),a=T("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=T("tableHandle",r,t,e,o),s=T("keys",r,t,e),a=T("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=T("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var dA,hA=d(()=>{Ve();ge();dA=(r,t,e,o=qt)=>{switch(r.op){case"ResizeBilinear":{let n=T("images",r,t,e),s=T("size",r,t,e),a=T("alignCorners",r,t,e),i=T("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=T("images",r,t,e),s=T("size",r,t,e),a=T("alignCorners",r,t,e),i=T("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=T("image",r,t,e),s=T("boxes",r,t,e),a=T("boxInd",r,t,e),i=T("cropSize",r,t,e),p=T("method",r,t,e),l=T("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,p,l)]}case"ImageProjectiveTransformV3":{let n=T("images",r,t,e),s=T("transforms",r,t,e),a=T("outputShape",r,t,e),i=T("fillValue",r,t,e),p=T("interpolation",r,t,e),l=T("fillMode",r,t,e);return[o.image.transform(n,s,p.toLowerCase(),l.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var gA,xA=d(()=>{Ve();ge();gA=(r,t,e,o=qt)=>{switch(r.op){case"Equal":return[o.equal(T("a",r,t,e),T("b",r,t,e))];case"NotEqual":return[o.notEqual(T("a",r,t,e),T("b",r,t,e))];case"Greater":return[o.greater(T("a",r,t,e),T("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(T("a",r,t,e),T("b",r,t,e))];case"Less":return[o.less(T("a",r,t,e),T("b",r,t,e))];case"LessEqual":return[o.lessEqual(T("a",r,t,e),T("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(T("a",r,t,e),T("b",r,t,e))];case"LogicalNot":return[o.logicalNot(T("a",r,t,e))];case"LogicalOr":return[o.logicalOr(T("a",r,t,e),T("b",r,t,e))];case"Select":case"SelectV2":return[o.where(T("condition",r,t,e),T("a",r,t,e),T("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var yA,bA=d(()=>{Ve();ge();yA=(r,t,e,o=qt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(T("a",r,t,e),T("b",r,t,e),T("transposeA",r,t,e),T("transposeB",r,t,e))];case"Einsum":return[o.einsum(T("equation",r,t,e),...T("tensors",r,t,e))];case"Transpose":return[o.transpose(T("x",r,t,e),T("perm",r,t,e))];case"_FusedMatMul":let[n,s]=T("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",p=T("numArgs",r,t,e),l=T("leakyreluAlpha",r,t,e);if(a){if(i&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[c,u]=T("args",r,t,e);return[o.fused.matMul({a:T("a",r,t,e),b:T("b",r,t,e),transposeA:T("transposeA",r,t,e),transposeB:T("transposeB",r,t,e),bias:c,activation:s,preluActivationWeights:u,leakyreluAlpha:l})];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var CA,TA=d(()=>{Ve();ge();CA=(r,t,e,o=qt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(T("x",r,t,e),T("axis",r,t,e),T("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(T("x",r,t,e),T("mean",r,t,e),T("variance",r,t,e),T("offset",r,t,e),T("scale",r,t,e),T("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(T("x",r,t,e),T("mean",r,t,e),T("variance",r,t,e),T("offset",r,t,e),T("scale",r,t,e),T("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(T("x",r,t,e),T("radius",r,t,e),T("bias",r,t,e),T("alpha",r,t,e),T("beta",r,t,e))];case"Softmax":return[o.softmax(T("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(T("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(T("sparseIndices",r,t,e),T("outputShape",r,t,e),T("sparseValues",r,t,e),T("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var wA,SA=d(()=>{Ve();ge();wA=(r,t,e,o=qt)=>{switch(r.op){case"Max":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.max(T("x",r,t,e),i,p)]}case"Mean":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.mean(T("x",r,t,e),i,p)]}case"Min":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.min(T("x",r,t,e),i,p)]}case"Sum":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.sum(T("x",r,t,e),i,p)]}case"All":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.all(T("x",r,t,e),i,p)]}case"Any":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.any(T("x",r,t,e),i,p)]}case"ArgMax":{let i=T("axis",r,t,e);return[o.argMax(T("x",r,t,e),i)]}case"ArgMin":{let i=T("axis",r,t,e);return[o.argMin(T("x",r,t,e),i)]}case"Prod":{let i=T("axis",r,t,e),p=T("keepDims",r,t,e);return[o.prod(T("x",r,t,e),i,p)]}case"Cumprod":{let i=T("axis",r,t,e),p=T("exclusive",r,t,e),l=T("reverse",r,t,e);return[o.cumprod(T("x",r,t,e),i,p,l)]}case"Cumsum":{let i=T("axis",r,t,e),p=T("exclusive",r,t,e),l=T("reverse",r,t,e);return[o.cumsum(T("x",r,t,e),i,p,l)]}case"Bincount":let n=T("x",r,t,e),s=T("weights",r,t,e),a=T("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=T("x",r,t,e),p=T("weights",r,t,e),l=T("size",r,t,e),c=T("binaryOutput",r,t,e);return[o.denseBincount(i,p,l,c)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var IA,NA=d(()=>{v();Ve();ge();IA=(r,t,e,o=qt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=T("n",r,t,e),s=T("axis",r,t,e),a=T("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=T("x",r,t,e),s=T("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=T("axis",r,t,e),s=T("batchDims",r,t,e),a=T("x",r,t,e),i=T("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=T("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=T("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=T("axis",r,t,e),s=T("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=T("begin",r,t,e),s=T("size",r,t,e);return[o.slice(T("x",r,t,e),n,s)]}case"StridedSlice":{let n=T("begin",r,t,e),s=T("end",r,t,e),a=T("strides",r,t,e),i=T("beginMask",r,t,e),p=T("endMask",r,t,e),l=T("ellipsisMask",r,t,e),c=T("newAxisMask",r,t,e),u=T("shrinkAxisMask",r,t,e),m=T("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,p,l,c,u)]}case"Pack":return kt(()=>{let n=T("axis",r,t,e),s=T("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,p=s.map(l=>{let c=b.arraysEqual(l.shape,a);if(!c&&!b.arraysEqual(o.squeeze(l).shape,i))throw new Error("the input tensors shape does not match");return c?l:o.reshape(l,a)});return[o.stack(p,n)]});case"Unpack":{let n=T("axis",r,t,e),s=T("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=T("reps",r,t,e);return[o.tile(T("x",r,t,e),n)]}case"Split":case"SplitV":{let n=T("axis",r,t,e),s=T("numOrSizeSplits",r,t,e),a=T("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=T("indices",r,t,e),s=T("values",r,t,e),a=T("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=T("x",r,t,e),s=T("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=T("sparseIndices",r,t,e),s=T("outputShape",r,t,e),a=T("sparseValues",r,t,e),i=T("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var vA,kA=d(()=>{Ve();ge();vA=(r,t,e,o=qt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(T("indices",r,t,e),T("values",r,t,e),T("denseShape",r,t,e),T("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(T("inputIndices",r,t,e),T("inputShape",r,t,e),T("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(T("data",r,t,e),T("indices",r,t,e),T("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(T("data",r,t,e),T("indices",r,t,e),T("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var EA,$A=d(()=>{Ve();ge();EA=(r,t,e,o=qt)=>{switch(r.op){case"FFT":return[o.fft(T("x",r,t,e))];case"IFFT":return[o.ifft(T("x",r,t,e))];case"RFFT":return[o.rfft(T("x",r,t,e))];case"IRFFT":return[o.irfft(T("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var RA,AA=d(()=>{Ve();ge();RA=(r,t,e,o=qt)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(T("data",r,t,e),T("dataSplits",r,t,e),T("separator",r,t,e),T("nGramWidths",r,t,e),T("leftPad",r,t,e),T("rightPad",r,t,e),T("padWidth",r,t,e),T("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(T("input",r,t,e),T("delimiter",r,t,e),T("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(T("input",r,t,e),T("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});var DA,FA=d(()=>{Ve();ge();DA=(r,t,e,o=qt)=>{switch(r.op){case"Cast":return[o.cast(T("x",r,t,e),T("dtype",r,t,e))];case"ExpandDims":{let n=T("axis",r,t,e);return[o.expandDims(T("x",r,t,e),n)]}case"Squeeze":{let n=T("axis",r,t,e);return[o.squeeze(T("x",r,t,e),n)]}case"Reshape":return[o.reshape(T("x",r,t,e),T("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(T("x",r,t,e),T("padding",r,t,e),T("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(T("x",r,t,e),T("padding",r,t,e),T("constantValue",r,t,e))];case"SpaceToBatchND":{let n=T("blockShape",r,t,e),s=T("paddings",r,t,e);return[o.spaceToBatchND(T("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=T("blockShape",r,t,e),s=T("crops",r,t,e);return[o.batchToSpaceND(T("x",r,t,e),n,s)]}case"DepthToSpace":{let n=T("blockSize",r,t,e),s=T("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(T("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(T("x",r,t,e),T("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(T("s0",r,t,e),T("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}}});function PC(r,t,e,o,n=kt){let s=((a,i,p)=>{switch(a.category){case"arithmetic":return n(()=>GR(a,i,p));case"basic_math":return n(()=>WR(a,i,p));case"control":return QR(a,i,p);case"convolution":return n(()=>eA(a,i,p));case"creation":return n(()=>oA(a,i,p));case"dynamic":return sA(a,i,p);case"evaluation":return n(()=>iA(a,i,p));case"image":return n(()=>dA(a,i,p));case"graph":return n(()=>lA(a,i,p));case"logical":return n(()=>gA(a,i,p));case"matrices":return n(()=>yA(a,i,p));case"normalization":return n(()=>CA(a,i,p));case"reduction":return n(()=>wA(a,i,p));case"slice_join":return n(()=>IA(a,i,p));case"sparse":return n(()=>vA(a,i,p));case"spectral":return n(()=>EA(a,i,p));case"string":return n(()=>RA(a,i,p));case"transformation":return n(()=>DA(a,i,p));case"hash_table":return mA(a,i,p,o);case"custom":let l=rh(a.op);if(l&&l.customExecutor)return l.customExecutor(new hh(a,i,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return b.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var _A=d(()=>{v();VR();oh();zR();UR();JR();rA();nA();aA();pA();cA();fA();hA();xA();bA();TA();SA();NA();kA();$A();AA();FA();});var Km,OA=d(()=>{Km=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}}});function LC(r,t,e,o){let n=new Set,s=[],a=null,i=null,p=new Set,l=Object.keys(r).map(m=>ur(m)[0]),c=[];o!=null&&(c=o.map(m=>ur(m.name)[0]));let u=[...t];for(;u.length>0;){let m=u.pop();if((MC(m)||s7(m)||a7(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&l.indexOf(m.name)===-1&&c.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),u.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function PA(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(c=>ur(c)[0]).map(c=>r.nodes[c]),i=r.initNodes;a.forEach(c=>{o.has(c.name)&&s.push(c)}),r.weights.forEach(c=>{o.has(c.name)&&s.push(c)}),i?.forEach(c=>{o.has(c.name)&&s.push(c)});let p=new Set,l=[];for(;s.length>0;){let c=s.pop();p.add(c.name),t[c.name]||l.push(c),c.children.forEach(u=>{!p.has(u.name)&&o.has(u.name)&&u.inputs.every(m=>p.has(m.name))&&s.push(u)})}return l}function MC(r){return r7.indexOf(r.op)>=0}function s7(r){return o7.indexOf(r.op)>=0}function a7(r){return n7.indexOf(r.op)>=0}var r7,o7,n7,LA=d(()=>{ge();r7=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],o7=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],n7=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"]});var Xm,MA=d(()=>{v();ge();_A();OA();LA();Xm=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=LC(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(l=>l.name),p=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${p}]. Missing the following inputs: [${n}]`)}return PA(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(u=>this.graph.nodes[ur(u)[0]]),s=e.map(u=>ur(u)[0]),a=s.map(u=>this.graph.nodes[u]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),p=this.compiledMap.get(i);p==null&&(p=this.compile(t,a),this.compiledMap.set(i,p));let l={},c={};return kt(()=>{let u=new Km(this.weightMap,l,c,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(g=>{let[x,y]=ur(g),C=[];C[y]=t[g],m[x]=C});let f=this.getFrozenTensorIds(m),h={};for(let g=0;g<p.length;g++){let x=p[g];if(!m[x.name]){let y=PC(x,m,u,this._resourceManager);if(b.isPromise(y))throw new Error(`The execution of the op '${x.op}' returned a promise. Please use model.executeAsync() instead.`);m[x.name]=y,this.checkTensorForDisposal(x.name,x,m,u,f,s,h)}}return this.parent==null&&u.dispose(f),e.map(g=>Re(g,m,u))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(p=>{p!=null&&(i[p.id]=(i[p.id]||0)+e.children.length)}),e.inputs.forEach(p=>{if(p.category!=="control"){let l=xR(p.name,o,n);l?.forEach(c=>{if(c&&!c.kept&&!s.has(c.id)){let u=i[c.id];if(u===1){if(!this.keepTensorForDebug)c.dispose();else{let[m,f]=ro(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=c:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=c)}delete i[c.id]}else u!=null&&i[c.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=P().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(c){console.warn(c.message)}this.resetIntermediateTensors();let a=new Km(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(c=>Re(c,this.tensorsMap,a)),p=i.map(c=>c.id),l=Object.keys(t).map(c=>t[c].id);return this.keepIds=new Set([...p,...l,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(S=>this.graph.nodes[ur(S)[0]]),i=o.map(S=>ur(S)[0]),p=i.map(S=>this.graph.nodes[S]);p.length===0&&(p=this._outputs);let{usedNodes:l,missingInputs:c,dynamicNode:u,syncInputs:m}=LC(t,p,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(S=>({node:S,contexts:e.currentContext})),h=Object.assign({},this.weightMap);Object.keys(t).forEach(S=>{let[I,$]=ur(S),A=[];A[$]=t[S],h[I]=A});let g={},x=this.getFrozenTensorIds(h),y={};for(;f.length>0;){let S=this.processStack(a,f,e,h,y,x,i,g,l);await Promise.all(S)}u==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let C=p.filter(S=>!MC(S)&&!Re(S.name,h,e)).map(S=>S.name);if(C.length>0){let S="";throw u!=null&&(S=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${C}] from the provided inputs [${s}]. Consider providing the following inputs: [${c}]. ${S}`)}return h}processStack(t,e,o,n,s,a,i,p,l){let c=[];for(;e.length>0;){let u=e.pop();o.currentContext=u.contexts;let m="";if(u.node.op==="Enter"&&T("isConstant",u.node,n,o)&&([m]=ro(u.node.name,o)),n[u.node.name]==null){let f=PC(u.node,n,o,this._resourceManager);m||([m]=ro(u.node.name,o));let h=o.currentContext;b.isPromise(f)?c.push(f.then(g=>(n[m]=g,o.currentContext=h,this.checkTensorForDisposal(m,u.node,n,o,a,i,p),this.processChildNodes(u.node,e,o,n,s,l),g))):(n[m]=f,this.checkTensorForDisposal(m,u.node,n,o,a,i,p),this.processChildNodes(u.node,e,o,n,s,l))}else this.processChildNodes(u.node,e,o,n,s,l)}return c}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[p]=ro(i.name,o);s[p]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(l=>!!Re(l,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(l=>!!Re(l,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=ur(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((p,l)=>a[l]===-1||a[l]===p);b.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&b.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=ur(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=ur(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}}});var bh,BA=d(()=>{bh=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}}});async function Th(r,t={},e=uc){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=l7(r));let o=new Ch(r,t,e);return await o.load(),o}function l7(r){return r.endsWith("/")||(r=r+"/"),`${r}${p7}${i7}`}var i7,p7,Ch,VA=d(()=>{v();FC();MA();BA();i7="?tfjs-format=file",p7="model.json",Ch=class{constructor(t,e={},o=uc){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new bh}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return b.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new Xm(qm.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=qm.Instance.transformGraph(t.modelInitializer);this.initializer=new Xm(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof Gt?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof Gt)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}}});var GA=d(()=>{});var zA=d(()=>{dR();VA();oh();GA();});function WA(r,t){rl[r]=t}function kr(r,t){if(!(r in rl)||t!=null){let o=u7(r,t);if(o!==null)rl[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=rl[r];return e==null||e.isContextLost()?(delete rl[r],kr(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),rl[r])}function c7(r){if(typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function u7(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??c7(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete rl[r]},!1),P().getBool("SOFTWARE_WEBGL_ENABLED")&&(wh.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",wh)||e.getContext("experimental-webgl",wh):e.getContext("webgl2",wh)}var rl,wh,Sh=d(()=>{v();rl={},wh={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0}});function ol(r,t){return[t,r]}function UA(r,t){return r*t}function jm(r){let t=b.sizeFromShape(r),e=Math.ceil(t/4);return b.sizeToSquarishShape(e)}function en(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function HA(r,t){let[e,o]=en(r,t);return e*o*4}function Ym(r,t){let e=r,o,n,s,a,i,p,l,c,u,m;return P().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,l=4,c=1,u=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,l=4,c=4,u=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:p,downloadUnpackNumChannels:l,defaultNumChannels:c,textureTypeHalfFloat:u,textureTypeFloat:m}}var ia,Ze,Ge,oo=d(()=>{v();(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(ia||(ia={}));(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Ze||(Ze={}));(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(Ge||(Ge={}))});function dt(r,t){let e=t();return P().getBool("DEBUG")&&m7(r),e}function m7(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+h7(r,t))}function qA(r){return!!(P().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||f7<Math.abs(r)&&Math.abs(r)<d7)}function h7(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Zm(r,t){return _n(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function KA(r,t){let e=_n(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(dt(r,()=>r.shaderSource(e,t)),dt(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function XA(r,t){let e=_n(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(dt(r,()=>r.shaderSource(e,t)),dt(r,()=>r.compileShader(e)),P().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw WC(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}function WC(r,t){let e=g7.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((u,m)=>b.rightPad((m+1).toString(),s)+u),i=0;for(let u=0;u<a.length;u++)i=Math.max(a[u].length,i);let p=a.slice(0,o-1),l=a.slice(o-1,o),c=a.slice(o);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${b.rightPad(l[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function jA(r){return _n(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function YA(r,t){if(dt(r,()=>r.linkProgram(t)),!P().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function Nh(r,t){if(dt(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function ZA(r,t){let e=_n(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return dt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),dt(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function QA(r,t){let e=_n(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return dt(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),dt(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function JA(r){return _n(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function tD(r,t){let e=P().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function eD(r){return _n(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function UC(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(dt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),dt(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),dt(r,()=>r.enableVertexAttribArray(i)),!0)}function x7(r,t,e){b7(r,e),dt(r,()=>r.activeTexture(r.TEXTURE0+e)),dt(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function rD(r,t,e){return _n(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function oD(r,t,e){return r.getUniformLocation(t,e)}function nD(r,t,e,o){dt(r,()=>x7(r,t,o)),dt(r,()=>r.uniform1i(e,o))}function vh(r,t,e){dt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),dt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function HC(r,t){dt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),dt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Qm(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+y7(r,t))}function y7(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function _n(r,t,e){let o=dt(r,()=>t());if(o==null)throw new Error(e);return o}function b7(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function pa(r,t=2){return b.sizeFromShape(r.slice(0,r.length-t))}function la(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function kh(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[pa(r),...la(r)]),t}function sD(r,t=!1){let e=P().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=P().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&P().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,p)=>p>=r.length-2?b.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let n=b.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=pa(r),p=2,l=2;r.length&&([p,l]=la(r)),n=i*(p/2)*(l/2),s=b.sizeToSquarishShape(n).map(c=>c*2)}else s=b.sizeToSquarishShape(n);return s}function Ih(r){return r%2===0}function nl(r,t){if(r=r.slice(-2),t=t.slice(-2),b.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||Ih(e)&&Ih(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Ih(r[0])&&Ih(t[0])}function aD(r){if(VC==null){let t=kr(r);VC=t.getParameter(t.MAX_TEXTURE_SIZE)}return VC}function iD(r){if(GC==null){let t=kr(r);GC=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,GC)}function pD(r){if(r===0)return 0;let t,e=kr(r);return Vr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Vr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Vr(r,t){return r.getExtension(t)!=null}function qC(r){try{if(kr(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function lD(r){if(r===0)return!1;let t=kr(r);if(r===1){if(!Vr(t,"OES_texture_float"))return!1}else if(!Vr(t,"EXT_color_buffer_float"))return!1;return zC(t)}function cD(r){if(r===0)return!1;let t=kr(r);if(r===1){if(!Vr(t,"OES_texture_float")||!Vr(t,"WEBGL_color_buffer_float"))return!1}else{if(Vr(t,"EXT_color_buffer_float"))return zC(t);let o="EXT_color_buffer_half_float";if(Vr(t,o)){let n=t.getExtension(o);return C7(t,n)}return!1}return zC(t)}function zC(r){let t=Ym(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function C7(r,t){let e=Ym(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function uD(r){return r!==2?!1:kr(r).fenceSync!=null}function rn(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var f7,d7,g7,VC,GC,Er=d(()=>{v();Sh();oo();f7=596e-10,d7=65504;g7=/ERROR: [0-9]+:([0-9]+):/g});var bt,mD=d(()=>{v();Er();bt=P();bt.registerFlag("HAS_WEBGL",()=>bt.getNumber("WEBGL_VERSION")>0);bt.registerFlag("WEBGL_VERSION",()=>qC(2)?2:qC(1)?1:0);bt.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);bt.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>bt.get("WEBGL_VERSION")===2);bt.registerFlag("WEBGL_CPU_FORWARD",()=>!0);bt.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);bt.registerFlag("WEBGL_PACK",()=>bt.getBool("HAS_WEBGL"));bt.registerFlag("WEBGL_PACK_NORMALIZATION",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_CLIP",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_PACK_REDUCE",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_LAZILY_UNPACK",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_CONV_IM2COL",()=>bt.getBool("WEBGL_PACK"));bt.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>aD(bt.getNumber("WEBGL_VERSION")));bt.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>iD(bt.getNumber("WEBGL_VERSION")));bt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=bt.getNumber("WEBGL_VERSION");return r===0?0:pD(r)});bt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>bt.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Dn.isMobile());bt.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>lD(bt.getNumber("WEBGL_VERSION")));bt.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>bt.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:bt.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));bt.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>cD(bt.getNumber("WEBGL_VERSION")));bt.registerFlag("WEBGL_FENCE_API_ENABLED",()=>uD(bt.getNumber("WEBGL_VERSION")));bt.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>bt.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);bt.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});bt.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Dn.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});bt.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);bt.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);bt.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);bt.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);bt.registerFlag("WEBGL_EXP_CONV",()=>!1);bt.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>bt.getBool("IS_TEST"));bt.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);bt.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);bt.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1)});function se(){let r,t,e,o,n,s,a,i,p,l;return P().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=P().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:p,defineRound:l}}var no=d(()=>{v();});function Ro(r,t,e="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function sl(r,t,e="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function T7(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function fD(r,t,e="index"){let o=r.map((s,a)=>a),n=T7(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,p=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${p};`}).join("")}function dc(r){let t=b.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function hc(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var $h,On=d(()=>{v();$h=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`});function hD(r,t,e){let o=[];if(r.forEach(f=>{let h=b.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${h>1?`[${h}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=Rh(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>w7(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=se(),p=N7(i),l,c,u=E7(i);return t.isPacked?(l=S7(t.logicalShape,a,e.enableShapeUniforms),c=k7(i)):(l=I7(t.logicalShape,a,e.enableShapeUniforms),c=v7(i)),e.packedInputs&&(u+=D7),[u,p,c,n,l,s,e.userCode].join(`
`)}function xc(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return U7(r,t);case 1:return q7(r,t);case 2:return X7(r,t);case 3:return Y7(r,t);case 4:return Q7(r,t);case 5:return J7(r);case 6:return tZ(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function gD(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return W7(r);case 1:return H7(r,t);case 2:return K7(r,t);case 3:return j7(r,t);default:return Z7(r,t)}}function w7(r,t,e=!1,o){let n="";e?n+=gD(r,o):n+=xc(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=eZ(r,t):n+=rZ(r,t)),n}function S7(r,t,e){switch(r.length){case 0:return xD();case 1:return F7(r,t,e);case 2:return G7(r,t,e);case 3:return O7(r,t,e);default:return L7(r,t,e)}}function I7(r,t,e){switch(r.length){case 0:return xD();case 1:return _7(r,t,e);case 2:return z7(r,t,e);case 3:return P7(r,t,e);case 4:return M7(r,t,e);case 5:return B7(r,t);case 6:return V7(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function N7(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function v7(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function k7(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function E7(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${$7}
    ${R7}
    ${A7}
  `}function xD(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function F7(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function _7(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function O7(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function P7(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${sl(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Ro(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function L7(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",p="b, r, c";for(let l=2;l<r.length-1;l++)a*=r[r.length-l-1],i=`
      int b${l} = index / ${a};
      index -= b${l} * ${a};
    `+i,p=`b${l}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${p});
    }
  `}function M7(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${sl(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Ro(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function B7(r,t){let e=Ro(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function V7(r,t){let e=Ro(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function G7(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(b.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function z7(r,t,e){return b.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function al(r){return`offset${r}`}function W7(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=se();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function U7(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=al(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,p]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function H7(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=se();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function q7(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${yc(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=al(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function K7(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],p=se();if(s!=null&&b.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${p.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${p.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `;let l=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${l[0]}, ${l[1]}, row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `}function X7(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=b.squeezeShape(e),p=a;if(p.length<e.length){let m=bc(r,p),f=["row","col"];return`
      ${xc(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${Cc(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${yc(r)}
      }
    `;let l=s[0],c=s[1],u=al(o);return c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${u}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${u}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `:l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${u}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${u}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${u};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${u};
    vec2 uv = uvFromFlat(${l}, ${c}, index);
    return sampleTexture(${o}, uv);
  }
`}function j7(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],h=bc(r,m),g=["b","row","col"];return`
        ${gD(h,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Cc(g,f)});
        }
      `}let i=se();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let p=a[0],l=a[1],c=Math.ceil(e[2]/2),u=c*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${l}, ${u}, ${c}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function Y7(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:p}=b.squeezeShape(e),l=i;if(l.length<e.length){let g=bc(r,l),x=["row","col","depth"];return`
        ${xc(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Cc(x,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${yc(r)}
      }
    `;let c=r.shapeInfo.texShape,u=c[0],m=c[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${u}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${u}.0);
      return sampleTexture(${o}, uv);
    }
  `;let h=al(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${h};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${h};
        vec2 uv = uvFromFlat(${u}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function Z7(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=se();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,p=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],l=p[0],c=p[1],u=Math.ceil(s[a-1]/2),m=u*Math.ceil(s[a-2]/2),f="int b, int row, int col",h=`b * ${m} + (row / 2) * ${u} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],h=`b${g} * ${m} + `+h;return`
    vec4 ${o}(${f}) {
      int index = ${h};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${l});
      return ${n.texture2D}(${e}, uv);
    }
  `}function Q7(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:p,keptDims:l}=b.squeezeShape(e);if(p.length<e.length){let C=bc(r,p),S=["row","col","depth","depth2"];return`
      ${xc(C,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Cc(S,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${yc(r)}
      }
    `;let c=r.shapeInfo.flatOffset,u=r.shapeInfo.texShape,m=u[0],f=u[1],h=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,x=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${h}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let y=al(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${h}
      ${g}
      ${x}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${y});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${y});
      return sampleTexture(${o}, uv);
    }
  `}function J7(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:p,keptDims:l}=b.squeezeShape(t);if(p.length<t.length){let g=bc(r,p),x=["row","col","depth","depth2","depth3"];return`
      ${xc(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Cc(x,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${yc(r)}
      }
    `;let c=r.shapeInfo.flatOffset,u=r.shapeInfo.texShape,m=u[0],f=u[1];if(f===i&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=al(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${h};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function tZ(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=b.squeezeShape(t);if(n.length<t.length){let x=bc(r,n),y=["row","col","depth","depth2","depth3","depth4"];return`
      ${xc(x)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Cc(y,s)});
      }
    `}let a=t[5],i=t[4]*a,p=t[3]*i,l=t[2]*p,c=t[1]*l;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${l}, ${p}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${yc(r)}
      }
    `;let u=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],h=m[1];if(h===c&&u==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${p}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${h}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(h===a&&u==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${h}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=al(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${l} + depth * ${p} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${h}, index);
      return sampleTexture(${e}, uv);
    }
  `}function yc(r){let t=r.name,e=b.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function eZ(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=dD(r.shapeInfo.logicalShape,t.logicalShape),p=Et(a),l=a-s,c,u=["x","y","z","w","u","v"];s===0?c="":a<2&&i.length>=1?c="coords = 0;":c=i.map(C=>`coords.${u[C+l]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((C,S)=>`coords.${u[S+l]}`).join(", ");let f="return outputValue;",g=b.sizeFromShape(r.shapeInfo.logicalShape)===1,y=b.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!y)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!y)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let C=s-2,S=s-1;i.indexOf(C)>-1&&i.indexOf(S)>-1?f="return vec4(outputValue.x);":i.indexOf(C)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(S)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${p} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function rZ(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===p&&r.shapeInfo.flatOffset==null&&b.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let l=Et(p),c=dD(r.shapeInfo.logicalShape,t.logicalShape),u=p-i,m,f=["x","y","z","w","u","v"];i===0?m="":p<2&&c.length>=1?m="coords = 0;":m=c.map(g=>`coords.${f[g+u]} = 0;`).join(`
`);let h="";return p<2&&i>0?h="coords":h=r.shapeInfo.logicalShape.map((g,x)=>`coords.${f[x+u]}`).join(", "),`
    float ${n}() {
      ${l} coords = getOutputCoords();
      ${m}
      return get${o}(${h});
    }
  `}function Et(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Rh(r,t,e){let{newShape:o,keptDims:n}=b.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,p=!r&&s>1&&!b.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:p,uniformShape:p?i:t,keptDims:n}}function bc(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Cc(r,t){return t.map(e=>r[e]).join(", ")}var dD,$7,R7,A7,D7,xe=d(()=>{v();no();On();({getBroadcastDims:dD}=k);$7=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,R7=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,A7=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,D7=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`});function bD(r,t,e,o){let n=e.map((c,u)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:t.variableNames[u],shapeInfo:m}}),s=n.map(c=>c.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=hD(n,a,t),p=XA(r.gl,i),l=r.createProgram(p);return P().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:p,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a},KC(r,t,l))}function KC(r,t,e){let o={},n={},s={},a=[],i,p,l,c=null,u=null;u=r.getUniformLocation(e,"NAN",!1),P().getNumber("WEBGL_VERSION")===1&&(c=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let h=t.variableNames[f];o[h]=r.getUniformLocation(e,h,m),o[`offset${h}`]=r.getUniformLocation(e,`offset${h}`,m),t.enableShapeUniforms&&(n[`${h}Shape`]=r.getUniformLocation(e,`${h}Shape`,m),s[`${h}TexShape`]=r.getUniformLocation(e,`${h}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),l=r.getUniformLocation(e,"outShapeStrides",m),p=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,h)=>{a[h]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:c,nanLoc:u,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:l,outTexShapeLocation:p}}function yD(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!b.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(i,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${p} must match`)})}function CD(r,t,e,o,n){t.program.enableShapeUniforms||(yD(t.inShapeInfos,e),yD([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),P().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((p,l)=>{let c=t.program.variableNames[l],u=t.uniformLocations[c],m=t.uniformLocations[`offset${c}`],f=t.inShapesLocations[`${c}Shape`],h=t.inTexShapesLocations[`${c}TexShape`];if(f){let{uniformShape:g}=Rh(t.program.packedInputs,p.shape,p.texData.texShape);switch(g.length){case 1:r.gl.uniform1iv(f,new Int32Array(g));break;case 2:r.gl.uniform2iv(f,new Int32Array(g));break;case 3:r.gl.uniform3iv(f,new Int32Array(g));break;case 4:r.gl.uniform4iv(f,new Int32Array(g));break;default:break}}if(h&&r.gl.uniform2i(h,p.texData.texShape[0],p.texData.texShape[1]),u!=null){if(p.isUniform){if(b.sizeFromShape(p.shape)<2)r.gl.uniform1f(u,p.uniformValues[0]);else{let g=p.uniformValues;g instanceof Float32Array||(g=new Float32Array(g)),r.gl.uniform1fv(u,g)}return}p.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,p.texData.slice.flatOffset),r.setInputMatrixTexture(p.texData.texture.texture,u,l)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let p=b.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((p,l)=>{let c=t.customUniformLocations[l],u=n[l];if(p.type==="float")r.gl.uniform1fv(c,u);else if(p.type==="vec2")r.gl.uniform2fv(c,u);else if(p.type==="vec3")r.gl.uniform3fv(c,u);else if(p.type==="vec4")r.gl.uniform4fv(c,u);else if(p.type==="int")r.gl.uniform1iv(c,u);else if(p.type==="ivec2")r.gl.uniform2iv(c,u);else if(p.type==="ivec3")r.gl.uniform3iv(c,u);else if(p.type==="ivec4")r.gl.uniform4iv(c,u);else throw Error(`uniform type ${p.type} is not supported yet.`)}),r.executeProgram()}function TD(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:l,uniformShape:c,keptDims:u}=Rh(r.packedInputs,a.shape,p),m="",f="",h="";if(c.length===1&&r.packedInputs){let $=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${$[0]>1}_${$[1]>1}`}else if(c.length===2&&!r.packedInputs)f=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let $=b.computeStrides(c);h=`${$[0]===p[1]}_${$[$.length-1]===p[1]}`}let g=a.shape.length,x=c.length===2&&b.arraysEqual(a.shape,p),y=b.sizeFromShape(a.shape)===1,C=k.getBroadcastDims(a.shape,e.shape),S=!r.packedInputs&&g===e.shape.length&&b.arraysEqual(p,e.texData.texShape),I=r.packedInputs||c.length>2?"":`${p[0]>1}_${p[1]>1}`;o+=`${g}_${S}_${l?u:""}_${c.length}_${y}_${C}_${x}_${m}_${f}_${h}_${I}_${i}`}else{let p=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${p}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${P().getNumber("WEBGL_VERSION")}`,s}function Xt(r){return P().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var ze=d(()=>{v();xe();Er();});var Ah,wD=d(()=>{no();ze();On();oo();Ah=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=ia.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=se();this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?sl(["r","c","d"],t):Ro(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}}});var Dh,SD=d(()=>{no();ze();On();oo();Dh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=ia.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=se();this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?sl(["r","c","d"],t):Ro(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}}});var Fh,ID=d(()=>{no();On();oo();Fh=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Ze.DOWNLOAD;let e=se();this.outputShape=t,this.userCode=`
      ${$h}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}}});var _h,ND=d(()=>{no();On();oo();_h=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Ze.DOWNLOAD;let e=se();this.outputShape=t,this.userCode=`
      ${$h}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}}});var Oh,vD=d(()=>{no();ze();On();Oh=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=se();this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?hc():dc(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}}});var Ph,kD=d(()=>{no();ze();On();Ph=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=se();this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let p=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?hc():dc(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}}});function ED(r){let t=se(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return KA(r,e)}function $D(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return ZA(r,t)}function RD(r){let t=new Uint16Array([0,1,2,2,1,3]);return QA(r,t)}function Jm(r,t,e,o,n,s){tD(t,e);let a=JA(r),i=r.TEXTURE_2D;return dt(r,()=>r.bindTexture(i,a)),dt(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),dt(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),dt(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),dt(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),P().getNumber("WEBGL_VERSION")===1?dt(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):dt(r,()=>r.texStorage2D(i,1,o,t,e)),dt(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function XC(r){return r.internalFormatFloat}function AD(r,t,e,o){let[n,s]=ol(t,e);return Jm(r,n,s,XC(o),o.textureFormatFloat,r.FLOAT)}function jC(r){return r.internalFormatHalfFloat}function DD(r,t,e,o){let[n,s]=ol(t,e);return Jm(r,n,s,jC(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function YC(r){return r.downloadTextureFormat}function FD(r,t,e,o){let[n,s]=ol(t,e);return Jm(r,n,s,YC(o),r.RGBA,r.UNSIGNED_BYTE)}function ZC(r){return r.internalFormatPackedFloat}function _D(r,t,e,o){let[n,s]=en(t,e);return Jm(r,n,s,ZC(o),r.RGBA,r.FLOAT)}function QC(r){return r.internalFormatPackedHalfFloat}function OD(r,t,e,o){let[n,s]=en(t,e);return Jm(r,n,s,QC(o),r.RGBA,o.textureTypeHalfFloat)}function PD(r,t,e){return dt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),UC(r,t,"clipSpacePos",e,3,20,0)&&UC(r,t,"uv",e,2,20,12)}function LD(r,t,e,o,n,s){dt(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,p;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,p=s.internalFormatPackedFloat),a.set(n),P().getNumber("WEBGL_VERSION")===2?dt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):dt(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,o,0,r.RGBA,i,a)),dt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function MD(r,t,e){dt(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?P().getNumber("WEBGL_VERSION")===2?dt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):dt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):P().getNumber("WEBGL_VERSION")===2?dt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):dt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),dt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function BD(r,t,e,o){let n=r.createBuffer();dt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return dt(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),dt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),dt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function VD(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function GD(r,t,e,o){let[n,s]=ol(t,e),a=4,i=new Uint8Array(UA(t*e,a));return dt(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function zD(r,t,e,o,n,s,a,i){let p=r,l=new Float32Array(HA(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,l),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),l}function WD(r,t,e){let o=new Float32Array(t*e*4);return dt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var JC=d(()=>{v();no();oo();Er();});function aZ(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var Tc,UD=d(()=>{v();Sh();JC();oo();Er();Tc=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=P().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,WA(e,t)):this.gl=kr(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),P().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Zm(this.gl,s),Vr(this.gl,a))this.textureHalfFloatExtension=Zm(this.gl,a);else if(P().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Vr(this.gl,n))this.colorBufferHalfFloatExtension=Zm(this.gl,n);else if(P().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Vr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Vr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=$D(this.gl),this.indexBuffer=RD(this.gl),this.framebuffer=eD(this.gl),this.textureConfig=Ym(this.gl,this.textureHalfFloatExtension)}get debug(){return P().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;dt(t,()=>t.finish()),dt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),dt(t,()=>t.deleteFramebuffer(this.framebuffer)),dt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),dt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),dt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),AD(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),DD(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),FD(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),MD(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),LD(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),OD(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),_D(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(HC(this.gl,this.framebuffer),this.outputTexture=null),dt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>GD(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return zD(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return VD(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=BD(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(P().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>WD(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=ED(e));let o=jA(e);return dt(e,()=>e.attachShader(o,this.vertexShader)),dt(e,()=>e.attachShader(o,t)),YA(e,o),this.debug&&Nh(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=PD(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&dt(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&Nh(this.gl,this.program),dt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?rD(this.gl,t,e):oD(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),dt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),nD(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=en(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Nh(this.gl,this.program),Qm(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),dt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),dt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Zm(this.gl,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=aZ(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in P().platform&&(o=P().platform.setTimeoutCustom.bind(P().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),vh(this.gl,t,this.framebuffer),this.debug&&Qm(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(vh(this.gl,this.outputTexture,this.framebuffer),this.debug&&Qm(this.gl)):HC(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;vh(n,t,this.framebuffer),this.debug&&Qm(n),this.outputTexture=t,dt(n,()=>n.viewport(0,0,e,o)),dt(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),dt(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}}});function Z(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}var ht=d(()=>{v();});function tT(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var iZ,HD,eT=d(()=>{v();ht();iZ=r=>{let{x:t}=r.inputs,e=r.backend;Z(t,"abs");let o=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=tT(n),e.makeOutput(o,t.shape,t.dtype)},HD={kernelName:"Abs",backendName:"cpu",kernelFunc:iZ}});function Ot(r){return(t,e,o,n,s)=>{let a=k.assertAndGetBroadcastShape(t,e),i=a.length,p=b.computeStrides(a),l=b.sizeFromShape(a),c=b.getTypedArrayFromDType(s,l),u=t.length,m=e.length,f=b.computeStrides(t),h=b.computeStrides(e),g=k.getBroadcastDims(t,a),x=k.getBroadcastDims(e,a);if(g.length+x.length===0)for(let y=0;y<c.length;++y)c[y]=r(o[y%o.length],n[y%n.length]);else for(let y=0;y<c.length;++y){let C=b.indexToLoc(y,i,p),S=C.slice(-u);g.forEach(F=>S[F]=0);let I=b.locToIndex(S,u,f),$=C.slice(-m);x.forEach(F=>$[F]=0);let A=b.locToIndex($,m,h);c[y]=r(o[I],n[A])}return[c,a]}}var Ne=d(()=>{v();});function Ae(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),p=e.data.get(i.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var qD,Pn=d(()=>{v();qD={kernelName:Aa,backendName:"cpu",kernelFunc:Ae}});function wc(r,t,e="float32"){if(e==="complex64"){let n=wc(r,t,"float32"),s=wc(r,t,"float32");return Ae({inputs:{real:n,imag:s},backend:r})}let o=b.makeZerosTypedArray(b.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}var rT=d(()=>{v();Pn();});function Qe(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var KD,on=d(()=>{v();KD={kernelName:fn,backendName:"cpu",kernelFunc:Qe}});function so(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var XD,il=d(()=>{v();XD={kernelName:Ai,backendName:"cpu",kernelFunc:so}});function oT(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=b.toTypedArray([0],e),[s,a]=Ot((i,p)=>i!==p?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function ao(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Qe({inputs:{x:n},backend:e});let c=wc(e,n.shape,n.dtype),u=ao({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=Ae({inputs:{real:u,imag:c},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),m}if(n.dtype==="complex64"){let c=so({inputs:{input:n},backend:e}),u=ao({inputs:{x:c},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(c),u}if(!b.hasEncodingLoss(n.dtype,s)){let c=Qe({inputs:{x:n},backend:e});return{dataId:c.dataId,shape:c.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,p,l]=oT(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,l)}var jD,pl=d(()=>{v();Ne();rT();Pn();on();il();jD={kernelName:mn,backendName:"cpu",kernelFunc:ao}});function zt(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;Z([a,i],r);let l=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,u=a.dtype==="string"?k.fromUint8ToStringArray(l):l,m=a.dtype==="string"?k.fromUint8ToStringArray(c):c,f=o||a.dtype,[h,g]=t(a.shape,i.shape,u,m,f);return p.makeTensorInfo(g,f,h)}:({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let l=ao({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),c=p.data.get(l.dataId),u=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,f=p.data.get(u.dataId).values,h=p.data.get(m.dataId).values,g=ao({inputs:{x:i},backend:p,attrs:{dtype:"complex64"}}),x=p.data.get(g.dataId),y=x.complexTensorInfos.real,C=x.complexTensorInfos.imag,S=p.data.get(y.dataId).values,I=p.data.get(C.dataId).values,[$,A,F]=e(a.shape,i.shape,f,h,S,I),_=p.makeTensorInfo(F,"float32",$),M=p.makeTensorInfo(F,"float32",A),B=Ae({inputs:{real:_,imag:M},backend:p});return p.disposeIntermediateTensorInfo(l),p.disposeIntermediateTensorInfo(g),p.disposeIntermediateTensorInfo(_),p.disposeIntermediateTensorInfo(M),B}else{let l=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,u=o||a.dtype,[m,f]=t(a.shape,i.shape,l,c,u);return p.makeTensorInfo(f,u,m)}}}function Sc(r){return(t,e,o,n,s,a)=>{let i=k.assertAndGetBroadcastShape(t,e),p=b.sizeFromShape(i),l=i.length,c=b.computeStrides(i),u=b.getTypedArrayFromDType("float32",p),m=b.getTypedArrayFromDType("float32",p),f=k.getBroadcastDims(t,i),h=k.getBroadcastDims(e,i),g=k.mergeRealAndImagArrays(o,n),x=k.mergeRealAndImagArrays(s,a),y=t.length,C=b.computeStrides(t),S=e.length,I=b.computeStrides(e);if(f.length+h.length===0)for(let $=0;$<u.length;$++){let A=$%g.length,F=$%x.length,_=r(g[A*2],g[A*2+1],x[F*2],x[F*2+1]);u[$]=_.real,m[$]=_.imag}else for(let $=0;$<u.length;$++){let A=b.indexToLoc($,l,c),F=A.slice(-y);f.forEach(W=>F[W]=0);let _=b.locToIndex(F,y,C),M=A.slice(-S);h.forEach(W=>M[W]=0);let B=b.locToIndex(M,S,I),z=r(g[_*2],g[_*2+1],x[B*2],x[B*2+1]);u[$]=z.real,m[$]=z.imag}return[u,m,i]}}var _e=d(()=>{v();ht();pl();Pn();});var nT,pZ,nn,YD,ll=d(()=>{v();Ne();_e();nT=Ot(((r,t)=>r+t)),pZ=Sc(((r,t,e,o)=>({real:r+e,imag:t+o}))),nn=zt("Add",nT,pZ),YD={kernelName:"Add",backendName:"cpu",kernelFunc:nn}});function Ic(r,t,e,o,n){let s=b.sizeFromShape(o),a=b.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let p=r[i];if(p<0)throw new Error("Input x must be non-negative!");p>=n||(s>0?a[p]+=t[i]:a[p]+=1)}return a}function Lh(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=ct([n,e],t.dtype);for(let i=0;i<n;i++)for(let p=0;p<s;p++){let l=r.get(i,p);if(l<0)throw new Error("Input x must be non-negative!");l>=e||(o?a.set(1,i,l):t.size>0?a.set(a.get(i,l)+t.get(i,p),i,l):a.set(a.get(i,l)+1,i,l))}return a}var Mh=d(()=>{v();});function mr(r){return(t,e,o)=>{let n=b.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}var Ln=d(()=>{v();});function Ct(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(Z(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,l=b.sizeFromShape(a.shape),c=e||a.dtype,u=b.getArrayFromDType(c,l);for(let m=0;m<l;++m)u[m]=t(p[m],n);return i.makeTensorInfo(a.shape,c,u)}}function io(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(Z(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,l=e||a.dtype,c=t(p,l,n);return i.makeTensorInfo(a.shape,l,c)}}var Ut=d(()=>{v();ht();});var sT,lZ,ZD,aT=d(()=>{v();Ln();Ut();sT=mr(r=>Math.ceil(r)),lZ=io(ns,sT),ZD={kernelName:ns,backendName:"cpu",kernelFunc:lZ}});function Bh(r,t,e,o){let n=b.getArrayFromDType(e,b.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=b.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?k.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let l=0;l<a.shape[0];++l){let c=l*t[1]+s;for(let u=0;u<a.shape[1];++u)n[c+u]=i[p++]}s+=a.shape[1]})}return n}var iT=d(()=>{v();});var pT,lT,QD,Vh=d(()=>{v();Ne();_e();pT=Ot((r,t)=>r===t?1:0),lT=zt(ps,pT,null,"bool"),QD={kernelName:ps,backendName:"cpu",kernelFunc:lT}});var cT,uT,JD,Gh=d(()=>{v();Ln();Ut();cT=mr(r=>Math.exp(r)),uT=io("Exp",cT,"float32"),JD={kernelName:"Exp",backendName:"cpu",kernelFunc:uT}});var mT,cZ,tF,fT=d(()=>{v();Ln();Ut();mT=mr(r=>Math.expm1(r)),cZ=io(ls,mT),tF={kernelName:ls,backendName:"cpu",kernelFunc:cZ}});var dT,uZ,eF,hT=d(()=>{v();Ln();Ut();dT=mr(r=>Math.floor(r)),uZ=io(cs,dT),eF={kernelName:cs,backendName:"cpu",kernelFunc:uZ}});function zh(r,t,e,o,n,s,a,i,p){let l=ct([o,s],e);for(let c=0;c<o;c++){let u=[],m=0;for(let f=0;f<n;f++){let h=r[c*n+f];m+=h*a[f],u.push(h)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${u} does not index into ${i}`);for(let f=0;f<s;f++)l.values[c*s+f]=t.get(...t.indexToLoc(m*s+f))}return l}var gT=d(()=>{v();});function Wh(r,t,e){let o=ct(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],p=a[2],l=t.locToIndex([i,p]);a[2]=t.values[l];let c=r.locToIndex(a);0<=c&&c<r.values.length&&(o.values[n]=r.values[c])}return o}var xT=d(()=>{v();});var yT,mZ,rF,bT=d(()=>{v();Ne();_e();yT=Ot((r,t)=>r>t?1:0),mZ=zt(ms,yT,null,"bool"),rF={kernelName:ms,backendName:"cpu",kernelFunc:mZ}});var CT,fZ,oF,TT=d(()=>{v();Ne();_e();CT=Ot((r,t)=>r>=t?1:0),fZ=zt(fs,CT,null,"bool"),oF={kernelName:fs,backendName:"cpu",kernelFunc:fZ}});var wT,dZ,nF,ST=d(()=>{v();Ne();_e();wT=Ot((r,t)=>r<t?1:0),dZ=zt(xs,wT,null,"bool"),nF={kernelName:xs,backendName:"cpu",kernelFunc:dZ}});var IT,hZ,sF,NT=d(()=>{v();Ne();_e();IT=Ot((r,t)=>r<=t?1:0),hZ=zt(ys,IT,null,"bool"),sF={kernelName:ys,backendName:"cpu",kernelFunc:hZ}});function Uh(r,t,e){let o=(t-r)/(e-1),n=b.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var vT=d(()=>{v();});var kT,gZ,aF,ET=d(()=>{v();Ln();Ut();kT=mr(r=>Math.log(r)),gZ=io("Log",kT),aF={kernelName:"Log",backendName:"cpu",kernelFunc:gZ}});function Hh(r,t,e,o){let n=b.getTypedArrayFromDType(o,b.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let p=0;p<t;++p){let l=r[a+p];(Number.isNaN(l)||l>i)&&(i=l)}n[s]=i}return n}var $T=d(()=>{v();});var RT,xZ,iF,AT=d(()=>{v();Ne();_e();RT=Ot(((r,t)=>Math.max(r,t))),xZ=zt(Ss,RT),iF={kernelName:Ss,backendName:"cpu",kernelFunc:xZ}});var DT,yZ,pF,FT=d(()=>{v();Ne();_e();DT=Ot(((r,t)=>Math.min(r,t))),yZ=zt(Is,DT),pF={kernelName:Is,backendName:"cpu",kernelFunc:yZ}});var tf,bZ,cl,lF,ul=d(()=>{v();Ne();_e();tf=Ot(((r,t)=>r*t)),bZ=Sc(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),cl=zt(Ns,tf,bZ),lF={kernelName:Ns,backendName:"cpu",kernelFunc:cl}});function _T(r,t,e){let o=b.createScalarValue(-1,e);return tf([],t,o,r,e)}function CZ(r){let{inputs:t,backend:e}=r,{x:o}=t;Z(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=_T(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var cF,OT=d(()=>{v();ht();ul();cF={kernelName:"Neg",backendName:"cpu",kernelFunc:CZ}});var PT,TZ,uF,LT=d(()=>{v();Ne();_e();PT=Ot(((r,t)=>r!==t?1:0)),TZ=zt(vs,PT,null,"bool"),uF={kernelName:vs,backendName:"cpu",kernelFunc:TZ}});function Nc(r,t,e,o,n){let s=t.length,a=b.sizeFromShape(t),i=b.computeStrides(t),p=b.computeStrides(n),l=b.getTypedArrayFromDType(e,b.sizeFromShape(n));for(let c=0;c<a;++c){let u=b.indexToLoc(c,s,i),m=new Array(u.length);for(let h=0;h<m.length;h++)m[h]=u[o[h]];let f=b.locToIndex(m,s,p);l[f]=r[c]}return l}var qh=d(()=>{v();});function ae(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;Z(n,"transpose");let a=n.shape.length,i=new Array(a);for(let u=0;u<i.length;u++)i[u]=n.shape[s[u]];let p=o.data.get(n.dataId).values,l=Nc(p,n.shape,n.dtype,s,i);return{dataId:o.write(l,i,n.dtype),shape:i,dtype:n.dtype}}var mF,$r=d(()=>{v();ht();qh();mF={kernelName:hn,backendName:"cpu",kernelFunc:ae}});function MT(r,t,e,o){let[n,s]=k.computeOutAndReduceShapes(r,o),a=de(t,"int32"),i=b.makeZerosTypedArray(b.sizeFromShape(n),a),p=b.sizeFromShape(s);for(let l=0;l<i.length;++l){let c=l*p,u=1;for(let m=0;m<p;++m)u*=e[c+m];i[l]=u}return{outVals:i,outShape:n,outDtype:a}}function wZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;Z(n,"prod");let i=n.shape.length,p=b.parseAxisParam(s,n.shape),l=k.getAxesPermutation(p,i),c=p,u=n,m=[];l!=null&&(u=ae({inputs:{x:n},backend:e,attrs:{perm:l}}),m.push(u),c=k.getInnerMostAxes(c.length,i));let f=e.data.get(u.dataId).values,{outVals:h,outShape:g,outDtype:x}=MT(u.shape,u.dtype,f,c),y=g;return a&&(y=k.expandShapeToKeepDim(g,p)),m.forEach(C=>e.disposeIntermediateTensorInfo(C)),e.makeTensorInfo(y,x,h)}var fF,BT=d(()=>{v();ht();$r();fF={kernelName:ki,backendName:"cpu",kernelFunc:wZ}});function SZ(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=b.indexToLoc(n,t.length,b.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function IZ(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function NZ(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);IZ(e,o);let p=1;for(let l=0;l<t.length-1;++l){p*=t[l];let c=t[l+1];for(let u=1;u<p+1;++u)i[l].push(u*c)}for(let l=0;l<r.length;++l){let c=r[l],u=r[l]+1;for(let m=0;m<e.length;++m){let f=e[m],h=m+t.length-1;if(h>=0){let g=i[h],x=g[g.length-1]-f[c];for(let y=c;y<u;++y)i[h].push(f[y+1]+x)}c=f[c],u=f[u]}u!==c&&(n.push([c,u]),s+=u-c)}return{outSplits:i,valueSlices:n,numValues:s}}function vZ(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=b.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function dF(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function kZ(r,t,e,o,n,s){let a=dF(t,2)[1],i=dF(s,2)[1],p=0;for(let l of e)for(let c=l[0];c<l[1];++c){for(let u=0;u<o;++u)n[p*i+u]=r[c*a+u];++p}}function EZ(r,t,e,o,n){let s=t.slice();s[0]=n;let a=b.getArrayFromDType(e,b.sizeFromShape(s)),i=r.length,p=i===0?0:i/t[0];return kZ(r,t,o,p,a,s),[a,s]}function Kh(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(SZ(s,a,p),o.length===0)throw new Error("params.rank must be nonzero");let l=o[0],{outSplits:c,valueSlices:u,numValues:m}=NZ(s,a,r,l),f=vZ(c),h=EZ(e,o,n,u,m);return[f,h[0],h[1]]}var VT=d(()=>{v();});function hF(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function gF(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function Xh(r,t,e,o,n,s,a,i,p,l){return new GT(r,t,e,o,n,s,a,i,p,l).compute()}var po,GT,zT=d(()=>{v();po=k.RowPartitionType,GT=class r{constructor(t,e,o,n,s,a,i,p,l,c){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=p,this.rowPartitionValuesShapes=l,this.rowPartitionTypes=k.getRowPartitionTypesHelper(c),this.raggedRank=k.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===po.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===po.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case po.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case po.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${po[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return gF(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;k.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=k.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return b.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let p=t[i+1]-t[i],l=Math.min(n,p),c=e[i];c===-1&&(l=0);for(let u=0;u<l;++u)a.push(c),c+=o;for(let u=0;u<p-l;++u)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let l=e[p];a.push(l);for(let c=1;c<s;++c){let u=t[c];if(u===p)l>=0&&(++i,i<n?l+=o:l=-1);else{if(i=0,p=u,u>=e.length)throw new Error(`Got nextValueRowId=${u} which is not less than ${e.length}`);l=e[u]}a.push(l)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case po.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case po.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${po[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case po.FIRST_DIM_SIZE:return t[0];case po.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case po.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${po[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let p=n.length-2;p>=0;--p)n[p]=n[p+1]*o[p+1];let s=gF(o,!1),a=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(n[0]*o[0]>0){let p=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let l=1;l<=this.raggedRank;++l)p=this.calculateOutputIndex(l-1,p,n[l],o[l]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let p=b.sizeFromShape(i),l=e.length,c=this.defaultValue;if(c.length!==p&&c.length!==1){let h=this.defaultValueShape;kt(()=>{let g=V(c,h);c=bo(g,i).dataSync()})}let u=0,m=0,f=0;for(let h=0;h<=l;++h){let g=h<l?e[h]:-1;if(g===f){++f;continue}if(m<f){let x=s.subarray(u*p),y=a.subarray(m*p),C=(f-m)*p;hF(y,x,C)}if(h>=l){let x=o.length;g=Math.floor(x/p)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*p,g*p).fill(this.defaultValue[0]),f=g;else for(;g>f;){let x=a.slice(f*p);hF(x,c,p),++f}g<0?(u=h+1,m=f):(u=h,m=f,f=m+1)}}}});function jh(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return b.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),p=b.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),p[0]=r;for(let l=1;l<p.length;l++)p[l]=p[l-1]+e;return p}var WT=d(()=>{v();});var UT,$Z,xF,HT=d(()=>{v();Ln();Ut();UT=mr(r=>1/Math.sqrt(r)),$Z=io(As,UT),xF={kernelName:As,backendName:"cpu",kernelFunc:$Z}});function Mn(r,t,e,o,n,s,a,i,p,l){let c=[o/n,n],u=r.values,m=t.values;if(o===0)return ct(e,t.dtype);let f=ct(c,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let h=0;h<s;h++){let g=[],x=0;for(let y=0;y<a;y++){let C=u[h*a+y];g.push(C),x+=C*i[y]}if(x<0||x>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let y=0;y<n;y++)l?f.values[x*n+y]+=m[h*n+y]:f.values[x*n+y]=t.rank===0?m[0]:m[h*n+y]}return f}var Yh=d(()=>{v();});var yF,qT,bF,Zh=d(()=>{v();Ln();Ut();yF=mr(r=>1/(1+Math.exp(-r))),qT=Ct(Os,r=>1/(1+Math.exp(-r))),bF={kernelName:Os,backendName:"cpu",kernelFunc:qT}});function KT(r,t,e,o,n){let s=$e.isSliceContinous(o,t,e),a=b.sizeFromShape(e),i=b.computeStrides(o);if(s){let u=$e.computeFlatOffset(t,i);return n==="string"?r.slice(u,u+a):r.subarray(u,u+a)}let p=n==="string"?k.fromUint8ToStringArray(r):r,l=ct(o,n,p),c=ct(e,n);for(let u=0;u<c.size;++u){let m=c.indexToLoc(u),f=m.map((h,g)=>h+t[g]);c.set(l.get(...f),...m)}return n==="string"?k.fromStringArrayToUint8(c.values):c.values}function lo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;Z(n,"slice");let[i,p]=$e.parseSliceParams(n,s,a);$e.assertParamsValid(n,i,p);let l=e.data.get(n.dataId).values,c=KT(l,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,c)}var CF,ca=d(()=>{v();ht();CF={kernelName:Bi,backendName:"cpu",kernelFunc:lo}});function Qh(r,t,e,o,n,s,a){let i=t[0],p=s[0],l=new Array(p),c=new Array(i),u=t[1];if(p===0){if(i!==0)throw new Error(k.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let x=b.getArrayFromDType(e,0),y=b.getArrayFromDType(n,0);return[x,[0,u],y,l,c]}let m=!0,f=0,h=new Array(p).fill(0);for(let x=0;x<i;++x){let y=r[x*u];if(y<0)throw new Error(k.getSparseFillEmptyRowsNegativeIndexErrorMessage(x,y));if(y>=p)throw new Error(k.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(x,y,p));++h[y],m=m&&y>=f,f=y}let g=!0;for(let x=0;x<p;++x){let y=h[x]===0;l[x]=y,g=g&&!y,h[x]=Math.max(h[x],1),x>0&&(h[x]+=h[x-1])}if(g&&m){let x=r,y=o;for(let C=0;C<i;++C)c[C]=C;return[x,[i,u],y,l,c]}else{let x=h[p-1],y=b.getArrayFromDType(e,x*u),C=b.getArrayFromDType(n,x),S=new Array(p).fill(0);for(let I=0;I<i;++I){let $=r[I*u],A=S[$],F=($===0?0:h[$-1])+A;S[$]++;for(let _=0;_<u;++_)y[F*u+_]=r[I*u+_];C[F]=o[I],c[I]=F}for(let I=0;I<p;++I)if(S[I]===0){let A=I===0?0:h[I-1];y[A*u+0]=I;for(let F=1;F<u;++F)y[A*u+F]=0;C[A]=a}return[y,[x,u],C,l,c]}}var XT=d(()=>{v();});function Jh(r,t,e,o,n){let s=b.sizeFromShape(o),a=t[0],i=n.length,p=[],l=1,c=-1;for(let x=0;x<i;++x){let y=n[x];if(y===-1){if(c!==-1)throw new Error(k.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,x));c=x,p.push(1)}else{if(y<0)throw new Error(k.getSparseReshapeNegativeOutputDimErrorMessage(x,y));l*=y,p.push(y)}}if(c!==-1){if(l<=0)throw new Error(k.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let x=Math.trunc(s/l);if(l*x!==s)throw new Error(k.getSparseReshapeInputOutputMultipleErrorMessage(o,p));p[c]=x}if(b.sizeFromShape(p)!==s)throw new Error(k.getSparseReshapeInputOutputMismatchErrorMessage(o,p));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let x=m-2;x>=0;--x)f[x]=f[x+1]*o[x+1]}let h=[];if(i>0){h[i-1]=1;for(let x=i-2;x>=0;--x)h[x]=h[x+1]*p[x+1]}let g=b.getArrayFromDType(e,a*i);for(let x=0;x<a;++x){let y=0;for(let C=0;C<m;++C)y+=r[x*m+C]*f[C];for(let C=0;C<i;++C)g[x*i+C]=Math.trunc(y/h[C]),y%=h[C]}return[g,[a,i],p]}var jT=d(()=>{v();});function vc(r,t,e,o,n,s=!1,a=0){let i=o.length,p=[t[0],r.length/t[0]],l=p[1],u=i>0?n[i-1]+1:0;if(u<0)throw new Error(k.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=u;let f=m.reduce((S,I)=>S*I,1),h=b.getArrayFromDType(e,f);if(i===0)return u>0&&h.fill(a),[h,m];if(u<=0)throw new Error(k.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,x=1,y=0,C=n[g];for(;;){let S=0;if(x<i){if(S=n[x],C===S){++x;continue}if(C>=S)throw new Error(k.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(C<0||C>=u)throw new Error(k.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(C,u));C>y&&h.fill(a,y*l,C*l);for(let I=g;I<x;++I){let $=o[I];if($<0||$>=p[0])throw new Error(k.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(I,o[I],p[0]));for(let A=0;A<l;A++)h[C*l+A]+=r[$*l+A]}if(s)for(let I=0;I<l;I++)h[C*l+I]/=x-g;if(g=x,++x,y=C+1,C=S,x>i)break}return y<u&&h.fill(a,y*l,u*l),[h,m]}var tg=d(()=>{v();});var TF,RZ,wF,YT=d(()=>{v();Ln();Ut();TF=mr(r=>Math.sqrt(r)),RZ=Ct(Ls,r=>Math.sqrt(r)),wF={kernelName:Ls,backendName:"cpu",kernelFunc:RZ}});var ZT,AZ,SF,QT=d(()=>{v();Ne();_e();ZT=Ot(((r,t)=>{let e=r-t;return e*e})),AZ=zt(Ms,ZT),SF={kernelName:Ms,backendName:"cpu",kernelFunc:AZ}});function eg(r,t,e,o){let n=ct(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let p=0;p<i.length;p++)i[p]=a[p]*e[p]+o[p];n.set(t.get(...i),...a)}return n}var JT=d(()=>{v();});function rg(r,t,e,o,n,s,a,i){return new tw(e,o,n,s,a,i).compute(r,t)}var tw,ew=d(()=>{v();tw=class{constructor(t,e,o,n,s,a){this.separator=b.encodeString(t),this.nGramWidths=e,this.leftPad=b.encodeString(o),this.rightPad=b.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let p=this.getPadWidth(a),l=Math.max(0,p-i),c=Math.max(0,p-(s-(i+1))),u=a-(l+c),m=e+(l>0?0:i-p),f=0;f+=l*this.leftPad.length;for(let C=0;C<u;++C)f+=t[m+C].length;f+=c*this.rightPad.length;let h=l+c+u-1;f+=h*this.separator.length,o[n+i]=new Uint8Array(f);let g=o[n+i],x=0,y=C=>C.forEach(S=>g[x++]=S);for(let C=0;C<l;++C)y(this.leftPad),y(this.separator);for(let C=0;C<u-1;++C)y(t[m+C]),y(this.separator);if(u>0){y(t[m+u-1]);for(let C=0;C<c;++C)y(this.separator),y(this.rightPad)}else{for(let C=0;C<c-1;++C)y(this.rightPad),y(this.separator);y(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let l=1;l<n;++l){let c=e[l]>=p;if(c=c&&e[l]<=o,!c)throw new Error(`Invalid split value ${e[l]}, must be in [${p}, ${o}]`);p=e[l]}if(p!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${p}`)}let s=n-1,a=b.getArrayFromDType("int32",n);if(o===0||n===0){let p=new Array(o);for(let l=0;l<=s;++l)a[l]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let l=e[p]-e[p-1],c=0;this.nGramWidths.forEach(u=>{c+=this.getNumNGrams(l,u)}),this.preserveShort&&l>0&&c===0&&(c=1),a[p]=a[p-1]+c}let i=new Array(a[s]);for(let p=0;p<s;++p){let l=e[p],c=a[p];if(this.nGramWidths.forEach(u=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,u);this.createNGrams(t,l,i,c,f,u),c+=f}),this.preserveShort&&c===a[p]){let u=e[p+1]-e[p];if(u===0)continue;let m=u+2*this.padWidth;this.createNGrams(t,l,i,c,1,m)}}return[i,a]}}});function DZ(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function og(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;DZ(r[m],t,e,n);let h=n.length-f;i[m]=h,s+=h,a=Math.max(a,h)}let p=b.getArrayFromDType("int32",s*2),l=new Array(s),c=[o,a],u=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)p[u*2]=m,p[u*2+1]=f,l[u]=n[u],++u;return[p,l,c]}var rw=d(()=>{v();});function ng(r,t){let e=b.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=b.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var ow=d(()=>{v();});var nw,FZ,ef,IF,rf=d(()=>{v();Ne();_e();nw=Ot(((r,t)=>r-t)),FZ=Sc(((r,t,e,o)=>({real:r-e,imag:t-o}))),ef=zt("Sub",nw,FZ),IF={kernelName:"Sub",backendName:"cpu",kernelFunc:ef}});function sg(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=ct(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var sw=d(()=>{v();});function NF(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,p=t-e+1,l=Math.log(i),c=.5*Math.exp(2*l/3),u=.5*Math.sqrt(l*c*(i-c)/i)*Math.sign(p-i/2),m=Math.max(e,Math.floor(t-p*c/i+u)),f=Math.min(o,Math.floor(t+(i-p)*c/i+u));NF(r,t,m,f)}let n=r[t],s=e,a=o;for(b.swap(r,e,t),of(r[o],n)>0&&b.swap(r,e,o);s<a;){for(b.swap(r,s,a),s++,a--;of(r[s],n)<0;)s=s+1;for(;of(r[a],n)>0;)a=a-1}of(r[e],n)===0?b.swap(r,e,a):(a=a+1,b.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function ag(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],p=b.getTypedArrayFromDType(e,a*o),l=b.getTypedArrayFromDType("int32",a*o);for(let u=0;u<a;u++){let m=u*i,f=r.subarray(m,m+i),h=new Array(f.length);f.forEach((C,S)=>h[S]={value:C,index:S}),o<h.length&&(NF(h,o),h=h.slice(0,o)),n&&h.sort(of);let g=u*o,x=p.subarray(g,g+o),y=l.subarray(g,g+o);for(let C=0;C<o;C++)x[C]=h[C].value,y[C]=h[C].index}let c=t.slice();return c[c.length-1]=o,[ct(c,e,p),ct(c,"int32",l)]}var of,aw=d(()=>{v();of=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e}});function ig(r,t,e,o){let n=b.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let h=0;h<n;h++)s[0]*=e[h];s[1]=e[n];for(let h=n+1;h<e.length;h++)s[2]*=e[h];let a={},i=new Int32Array(e[n]),p=new Ht(s,o,r),l=[],c=s[0]===1&&s[2]===1;for(let h=0;h<e[n];h++){let g;if(c)g=r[h].toString();else{let x=[];for(let y=0;y<s[0];y++)for(let C=0;C<s[2];C++)x.push(p.get(y,h,C));g=x.join(",")}if(a[g]!==void 0)i[h]=a[g];else{let x=Object.keys(a).length;a[g]=x,i[h]=x,l.push(h)}}let u=s.slice();u[1]=Object.keys(a).length;let m=new Ht(u,o);l.forEach((h,g)=>{for(let x=0;x<s[0];x++)for(let y=0;y<s[2];y++)m.set(p.get(x,h,y),x,g,y)});let f=e.slice();return f[n]=u[1],{outputValues:m.values,outputShape:f,indices:i}}var iw=d(()=>{v();});var pw={};Vt(pw,{addImpl:()=>nT,bincountImpl:()=>Ic,bincountReduceImpl:()=>Lh,castImpl:()=>oT,ceilImpl:()=>sT,concatImpl:()=>Bh,equalImpl:()=>pT,expImpl:()=>cT,expm1Impl:()=>mT,floorImpl:()=>dT,gatherNdImpl:()=>zh,gatherV2Impl:()=>Wh,greaterEqualImpl:()=>CT,greaterImpl:()=>yT,lessEqualImpl:()=>IT,lessImpl:()=>wT,linSpaceImpl:()=>Uh,logImpl:()=>kT,maxImpl:()=>Hh,maximumImpl:()=>RT,minimumImpl:()=>DT,multiplyImpl:()=>tf,negImpl:()=>_T,notEqualImpl:()=>PT,prodImpl:()=>MT,raggedGatherImpl:()=>Kh,raggedTensorToTensorImpl:()=>Xh,rangeImpl:()=>jh,rsqrtImpl:()=>UT,scatterImpl:()=>Mn,sigmoidImpl:()=>yF,simpleAbsImpl:()=>tT,sliceImpl:()=>KT,sparseFillEmptyRowsImpl:()=>Qh,sparseReshapeImpl:()=>Jh,sparseSegmentReductionImpl:()=>vc,sqrtImpl:()=>TF,squaredDifferenceImpl:()=>ZT,stridedSliceImpl:()=>eg,stringNGramsImpl:()=>rg,stringSplitImpl:()=>og,stringToHashBucketFastImpl:()=>ng,subImpl:()=>nw,tileImpl:()=>sg,topKImpl:()=>ag,transposeImpl:()=>Nc,uniqueImpl:()=>ig});var vF=d(()=>{eT();ll();Mh();pl();aT();iT();Vh();Gh();fT();hT();gT();xT();bT();TT();ST();NT();vT();ET();$T();AT();FT();ul();OT();LT();BT();VT();zT();WT();HT();Yh();Zh();ca();XT();jT();tg();YT();QT();JT();ew();rw();ow();rf();sw();aw();qh();iw();});var kF,pg,EF,$F,RF,AF,DF,FF,_F,OF,PF,LF,MF,BF,VF,GF,zF,WF,UF,HF,qF,KF,XF,jF,YF,ZF,QF,JF,t_,e_,r_,lg,o_,n_,s_,cg,a_,i_,p_,l_,c_,u_,m_,f_,ml,d_,$t=d(()=>{vF();({addImpl:kF,bincountImpl:pg,bincountReduceImpl:EF,castImpl:$F,ceilImpl:RF,concatImpl:AF,equalImpl:DF,expImpl:FF,expm1Impl:_F,floorImpl:OF,gatherNdImpl:PF,gatherV2Impl:LF,greaterImpl:MF,greaterEqualImpl:BF,lessImpl:VF,lessEqualImpl:GF,linSpaceImpl:zF,logImpl:WF,maxImpl:UF,maximumImpl:HF,minimumImpl:qF,multiplyImpl:KF,negImpl:XF,notEqualImpl:jF,prodImpl:YF,raggedGatherImpl:ZF,raggedTensorToTensorImpl:QF,rangeImpl:JF,rsqrtImpl:t_,scatterImpl:e_,sigmoidImpl:r_,simpleAbsImpl:lg,sliceImpl:o_,sparseFillEmptyRowsImpl:n_,sparseReshapeImpl:s_,sparseSegmentReductionImpl:cg,sqrtImpl:a_,stridedSliceImpl:i_,stringNGramsImpl:p_,stringSplitImpl:l_,stringToHashBucketFastImpl:c_,subImpl:u_,tileImpl:m_,topKImpl:f_,transposeImpl:ml,uniqueImpl:d_}=pw)});function lw(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function me(r,t){return t===1?[r]:lw(r,t)}function h_(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Ao=d(()=>{});var ug,g_=d(()=>{ze();Ao();xe();ug=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Xt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=me("rc",this.rank),o=Et(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}}});function _Z(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?fD(["r","c","d"],"inputShape"):Ro(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var kc,cw=d(()=>{ze();On();kc=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${_Z(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?hc():dc(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}}});function OZ(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function x_(r,t,e,o,n){let s=PZ(t,o),a;if(n){let[p,l]=en(r[0],r[1]);a=p*l}else{let[p,l]=ol(r[0],r[1]);a=p*l}let i=OZ(e,s);return a*i}function PZ(r,t){switch(r){case Ge.PACKED_2X2_FLOAT32:return ZC(t);case Ge.PACKED_2X2_FLOAT16:return QC(t);case Ge.UNPACKED_FLOAT32:return XC(t);case Ge.UNPACKED_FLOAT16:return jC(t);case Ge.PACKED_4X1_UNSIGNED_BYTE:return YC(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function LZ(r){return P().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?Ge.PACKED_2X2_FLOAT32:Ge.UNPACKED_FLOAT32:r?Ge.PACKED_2X2_FLOAT16:Ge.UNPACKED_FLOAT16}function y_(r,t){if(r===Ze.UPLOAD)return Ge.PACKED_2X2_FLOAT32;if(r===Ze.RENDER||r==null)return LZ(t);if(r===Ze.DOWNLOAD||r===Ze.PIXELS)return Ge.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function b_(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var mg,C_=d(()=>{v();JC();oo();mg=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=y_(e,o),s=b_(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=x_(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].shift();return this.usedTextures[s].push(p),p}let i;return n===Ge.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===Ge.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===Ge.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===Ge.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===Ge.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=y_(o,n),a=b_(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=x_(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),p=P().get("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let l=this.usedTextures[a],c=l.indexOf(t);if(c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");l.splice(c,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}}});var or,ve,T_,uw,w_,S_,I_,fl,N_,nr=d(()=>{ze();or=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},ve="if (isnan(x)) return x;",T_="return x;",uw="return abs(x);",w_="return (x >= 0.0) ? x : (exp(x) - 1.0);",S_=ve+`
  return (x < 0.0) ? 0.0 : x;
`,I_=ve+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,fl="return x;",N_="return 1.0 / (1.0 + exp(-1.0 * x));"});var k_,E_,$_,R_,A_,Gr,Ec=d(()=>{ze();k_="return x;",E_=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,$_=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,R_=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,A_="return 1.0 / (1.0 + exp(-1.0 * x));",Gr=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}}});var fg,D_=d(()=>{ze();Ao();xe();fg=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length);let e=t.length,o=me("rc",e),n=Et(e),s=h_(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}}});function zZ(r){return r in dg||(dg[r]={}),dg[r]}function HZ(){return P().global.screen==null?1024:P().global.screen.height*P().global.screen.width*window.devicePixelRatio*UZ/1024/1024}function qZ(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}var BZ,VZ,GZ,dg,WZ,UZ,nf,F_=d(()=>{mD();v();Sh();wD();SD();ID();ND();vD();kD();UD();ze();ze();$t();g_();cw();oo();oo();C_();nr();nr();Ec();D_();Er();BZ=Be.whereImpl,VZ=1e-7,GZ=1e-4,dg={};WZ=P().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),UZ=600;nf=class r extends Oo{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!P().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Tc)e=t;else{let o=kr(P().getNumber("WEBGL_VERSION"),t);e=new Tc(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=kr(P().getNumber("WEBGL_VERSION"));e=new Tc(o),this.binaryCache=zZ(P().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new mg(this.gpgpu),this.numMBBeforeWarning=HZ(),this.texData=new jn(this,vo())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((P().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||P().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:Ze.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(P().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:Ze.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:p}=e;if(a!=null){let m;p?m=new Gr(i,fl):m=new or(i,fl);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),h=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let l=this.activeTimers!=null,c;l&&(c=b.now());let u;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);u=k.mergeRealAndImagArrays(m,f)}else u=this.getValuesFromTexture(t);return l&&(this.downloadWaitMs+=b.now()-c),this.convertAndCacheOnCPU(t,u)}async read(t){if(this.pendingRead.has(t)){let h=this.pendingRead.get(t);return new Promise(g=>h.push(g))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:p}=e;if(s!=null){let h;p?h=new Gr(n,fl):h=new or(n,fl);let g=this.runWebGLProgram(h,[{dataId:t,shape:n,dtype:a}],a),x=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),x}if(o!=null)return this.convertAndCacheOnCPU(t);if(P().getBool("DEBUG")&&!P().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&P().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let l=null,c;if(a!=="complex64"&&P().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(t);let h=this.texData.get(c.dataId);l=this.gpgpu.createBufferFromTexture(h.texture.texture,...jm(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let u;if(a==="complex64"){let h=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),g=h[0],x=h[1];u=k.mergeRealAndImagArrays(g,x)}else if(l==null)u=this.getValuesFromTexture(t);else{let h=b.sizeFromShape(n);u=this.gpgpu.downloadFloat32MatrixFromBuffer(l,h)}if(c!=null&&this.disposeIntermediateTensorInfo(c),l!=null){let h=this.gpgpu.gl;dt(h,()=>h.deleteBuffer(l))}let m=this.convertAndCacheOnCPU(t,u),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(h=>h(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&vo().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:p,texture:l}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new Gr(s,fl):f=new or(s,fl);let h=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),g=this.readToGPU(h,e);return this.disposeIntermediateTensorInfo(h),g}if(l==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(t,e.customTexShape),u=vo().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:u},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>b.decodeString(n));return ct(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return ct(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!qA(o))throw P().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=b.sizeFromShape(e);if(P().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),h=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...jm(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),h}let a=P().getBool("WEBGL_PACK")&&n===!0,i=a?kh(e):e,p=a?new _h(i):new Fh(i),l=this.runWebGLProgram(p,[{shape:i,dtype:o,dataId:t}],"float32"),c=this.texData.get(l.dataId),u=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(l),u}timerAvailable(){return P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=b.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=b.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);i.kernelMs=b.sum(p),i.getExtraProfileInfo=()=>p.map((l,c)=>({name:a[c],ms:l})).map(l=>`${l.name}: ${l.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(t){return P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=b.now(),t)}async getQueryTime(t){if(P().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),p=i&&i.origDataId||t,l=this.dataRefCount.get(p);l>1?this.dataRefCount.set(p,l-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let c=this.texData.get(t);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=WZ){return P().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&b.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){k.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return BZ(t.shape,e)}packedUnaryOp(t,e,o){let n=new Gr(t.shape,e),s=this.compileAndRun(n,[t],o);return vo().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=lg(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(P().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,uw,t.dtype);let e=new or(t.shape,uw),o=this.compileAndRun(e,[t]);return vo().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(a=>b.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return vo().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new fg(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new ug(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[pa(t.shape),...la(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[pa(e),...la(e)],a=new kc(s,o),i=!0,p=[o],l=this.runWebGLProgram(a,[n],t.dtype,p,i);return{dataId:l.dataId,shape:e,dtype:l.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=b.sizeFromShape(s),f=e[0]*e[1]*4;b.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=kh(s),p;n?p=new Dh(i):p=new Ah(i);let l=!0,c=[e??jm(i)],u=this.runWebGLProgram(p,[{shape:i,dtype:a,dataId:t}],a,c,l,e);return{dtype:a,shape:s,dataId:u.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),p=this.texData.get(i.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===ia.DENSE){let y=a??jm(t.outputShape);p.texShape=y.map(C=>C*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),b.sizeFromShape(i.shape)===0)return p.values=b.getTypedArrayFromDType(i.dtype,0),i;let l=[],c=e.map(y=>{if(y.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let C=this.texData.get(y.dataId);if(C.texture==null){if(!t.packedInputs&&b.sizeFromShape(y.shape)<=P().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:y.shape,texData:null,isUniform:!0,uniformValues:C.values};t.packedInputs&&(C.isPacked=!0,C.shape=y.shape)}if(this.uploadToGPU(y.dataId),!!C.isPacked!=!!t.packedInputs)y=C.isPacked?this.unpackTensor(y):this.packTensor(y),l.push(y),C=this.texData.get(y.dataId);else if(C.isPacked&&!nl(C.shape,y.shape)){let S=y,I=y.shape;y.shape=C.shape,y=this.packedReshape(y,I),l.push(y),C=this.texData.get(y.dataId),S.shape=I}return{shape:y.shape,texData:C,isUniform:!1}});this.uploadToGPU(i.dataId);let u={shape:i.shape,texData:p,isUniform:!1},m=TD(t,c,u),f=this.getAndSaveBinary(m,()=>bD(this.gpgpu,t,c,u)),h=this.activeTimers!=null,g;h&&(g=this.startTimer()),P().get("ENGINE_COMPILE_ONLY")||CD(this.gpgpu,f,c,u,n),l.forEach(y=>this.disposeIntermediateTensorInfo(y)),h&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let x=P().get("WEBGL_FLUSH_THRESHOLD");if(x>0){let y=b.now();y-this.lastGlFlushTime>x&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=y)}if(!P().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let y=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),y}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(P().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=kt(()=>{if(!P().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=P().getBool("DEBUG");P().set("DEBUG",!1);let e=this.abs(gt(1e-8)).dataSync()[0];if(P().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?VZ:GZ}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:p}=e;if(a!=null)return;let l=this.activeTimers!=null,c;l&&(c=b.now());let u=e.texShape;if(u==null&&(u=sD(o,p),e.texShape=u),s!=null){let m=kh(o),f,h=u[1],g=u[0],x=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!x)&&([h,g]=en(u[0],u[1])),p?f=new Ph(m,x):f=new Oh(m,x);let y=x?[g,h]:u,C=this.makeTensorInfo(y,n),S=this.texData.get(C.dataId);x?S.usage=Ze.PIXELS:S.usage=Ze.UPLOAD,S.texShape=y,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(C.dataId),h,g,s);let I=[[g,h]],A=this.runWebGLProgram(f,[C],n,I,!0),F=this.texData.get(A.dataId);e.texShape=F.texShape,e.isPacked=F.isPacked,e.usage=F.usage,P().get("ENGINE_COMPILE_ONLY")?this.disposeData(A.dataId):(e.texture=F.texture,e.values=null,this.texData.delete(A.dataId)),this.disposeIntermediateTensorInfo(C),l&&(this.uploadWaitMs+=b.now()-c)}else{let m=this.acquireTexture(u,i,n,p);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=qZ(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*b.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await th(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(WC(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:p,outShapeStridesLocation:l,outTexShapeLocation:c}=KC(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=p,t.outShapeStridesLocation=l,t.outTexShapeLocation=c}}};nf.nextDataId=0});var __=d(()=>{v();});var O_=d(()=>{v();F_();__();Dn.isBrowser()&&Pm("webgl",()=>new nf,2)});var $c,zr,Bn=d(()=>{v();ze();$c=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`,zr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=k.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=Xt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}}});var sn,co,Do=d(()=>{v();ze();Ao();xe();sn=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`,co=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=k.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=Xt(s);let a="";if(n)if(s===0||b.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${Et(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=me("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}}});function fe(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var P_,Wr=d(()=>{v();P_={kernelName:fn,backendName:"webgl",kernelFunc:fe}});function yr(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=fe({inputs:{x:o},backend:e}),p=fe({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:p},s}var L_,Vn=d(()=>{v();Wr();L_={kernelName:Aa,backendName:"webgl",kernelFunc:yr}});function KZ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),i=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new co(fw,n.shape,a.shape):new zr(mw,n.shape,a.shape),p=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var mw,fw,M_,dw=d(()=>{v();Bn();Do();mw="return (a < 0.) ? b * a : a;",fw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;M_={kernelName:pi,backendName:"webgl",kernelFunc:KZ}});function XZ(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new co(gw,o.shape,n.shape):new zr(hw,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var hw,gw,B_,xw=d(()=>{v();Bn();Do();hw="return (a < 0.) ? b * a : a;",gw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;B_={kernelName:vi,backendName:"webgl",kernelFunc:XZ}});function ft({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,p=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let u=i.texData.get(a.dataId),m=e(u.values,p);return i.makeTensorInfo(a.shape,p,m)}let l=P().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,c;return l?c=new Gr(a.shape,t):c=new or(a.shape,r),i.runWebGLProgram(c,[a],p)}}function Kt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:p,b:l}=a,c=i;if(o&&p.dtype==="complex64"){let h=c.texData.get(p.dataId),g=c.texData.get(l.dataId),[x,y]=[[h.complexTensorInfos.real,g.complexTensorInfos.real],[h.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(S=>{let[I,$]=S,A={dataId:I.dataId,dtype:I.dtype,shape:p.shape},F={dataId:$.dataId,dtype:$.dtype,shape:l.shape},_=new zr(r,p.shape,l.shape);return c.runWebGLProgram(_,[A,F],de(I.dtype,$.dtype))}),C=yr({inputs:{real:x,imag:y},backend:c});return c.disposeIntermediateTensorInfo(x),c.disposeIntermediateTensorInfo(y),C}let u=s||de(p.dtype,l.dtype);if((p.dtype==="string"||l.dtype==="string"||c.shouldExecuteOnCPU([p,l]))&&n!=null){let h=c.texData.get(p.dataId).values,g=c.texData.get(l.dataId).values,x=p.dtype==="string"?k.fromUint8ToStringArray(h):h,y=p.dtype==="string"?k.fromUint8ToStringArray(g):g,[C,S]=n(p.shape,l.shape,x,y,u),I=c.makeTensorInfo(S,u),$=c.texData.get(I.dataId);return $.values=C,I}let m=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new co(t,p.shape,l.shape,e):f=new zr(r,p.shape,l.shape),c.runWebGLProgram(f,[p,l],u)}}function Gn(r,t=!1){if(r==="linear")return t?k_:T_;if(r==="relu")return t?$_:S_;if(r==="elu")return t?E_:w_;if(r==="relu6")return t?R_:I_;if(r==="prelu")return t?gw:hw;if(r==="leakyrelu")return t?fw:mw;if(r==="sigmoid")return t?A_:N_;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var uo,Tt=d(()=>{v();Bn();Do();Vn();dw();xw();nr();nr();Ec();Ec();uo="if (isnan(x)) return x;"});var Rc,yw=d(()=>{ze();Rc=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,p=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Xt(this.outputShape.length);let c=n?t[1]:t[2],u=Math.ceil(c/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",h=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],x="",y="";i&&(p?x=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:l?x=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:x=`vec4 activation(vec4 x) {
          ${i}
        }`,y="result = activation(result);");let C=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let S="rc.x",I="rc.x";t[0]<e[0]?S=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(I=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${x}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${u}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${u}; i++) {
          int batchA = ${S};
          int batchB = ${I};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${h[0]} * ${g[0]});
          result += (${h[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${C}

        ${y}

        setOutput(result);
      }
    `}}});var bw,sf,Cw=d(()=>{v();bw={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},sf=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=k.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}}});function af(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=k.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),l=new sf(bw.REAL,o.shape,n.shape),c=new sf(bw.IMAG,o.shape,n.shape),u=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:n.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(l,u,"float32"),f=e.runWebGLProgram(c,u,"float32"),h=yr({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),h}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),[l,c]=KF(o.shape,n.shape,i.values,p.values,s),u=e.makeTensorInfo(c,s),m=e.texData.get(u.dataId);return m.values=l,u}let a;return P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new co(V_,o.shape,n.shape):a=new zr(V_,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var V_,G_,hg=d(()=>{v();Cw();Cw();Bn();Do();$t();Vn();V_="return a * b;";G_={kernelName:Ns,backendName:"webgl",kernelFunc:af}});function z_(r,t,e){let o=[pa(r.shape),...la(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[pa(t),...la(t)],a=new kc(s,o),i=!0,p=[o],l=e.runWebGLProgram(a,[n],r.dtype,p,i);return{dataId:l.dataId,shape:t,dtype:l.dtype}}var W_=d(()=>{cw();Er();});function et(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=b.sizeFromShape(n.shape),p=b.inferFromImplicitShape(s,i),l=b.sizeFromShape(p);b.assert(i===l,()=>`The new shape (${p}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let c=a.texData.get(n.dataId);return c.isPacked&&!nl(n.shape,p)&&!(c.texture!==null&&nl(c.shape,p))?z_(n,p,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:p,dtype:n.dtype})}var U_,jt=d(()=>{v();W_();Er();U_={kernelName:Di,backendName:"webgl",kernelFunc:et}});var pf,H_=d(()=>{v();pf=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,p=o%4,l="sumValue += dot(values, ones);";if(e!=null){let u=1/e;l=`sumValue += dot(values * ${b.isInt(u)?u.toPrecision(2):u}, ones);`}let c="";s%o>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${i};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}}});var gg,q_=d(()=>{gg=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",p="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",p="min"):e==="max"&&(i="-1.0 / 1e-20",p="max");let l=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?l="sumValue":e==="prod"?l="prodValue":e==="all"?l="allValue":e==="any"&&(l="anyValue");let c=Math.floor(o/4)*4,u=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let h="";s%o>0&&(h=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${h}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${u===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${u===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${u===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${l});
      }
    `}}});function YZ(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=k.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Rr(r,t,e,o){let n=YZ(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:p,outSize:l}=n[a],c,u;e==="mean"?c=a===0?new pf({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l},i):new pf({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l}):c=new gg({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l},e),u=s,s=o.runWebGLProgram(c,[s],t),u.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(u)}return s}var ua=d(()=>{v();H_();q_();});function ZZ(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var xg,K_=d(()=>{xe();xg=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=Et(this.rank),s=ZZ(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}}});var yg,X_=d(()=>{Ao();xe();yg=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let c=0;c<o.length;c++)o[c]=t[e[c]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=Et(this.rank),s=lw("rc",this.rank),a=new Array(this.rank);for(let c=0;c<e.length;c++)a[e[c]]=s[c];let i=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${o[this.rank-1]}`,l=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${p}) {
        result[1] = ${l};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${l};
        if(${p}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}}});function ma(r,t,e){let o=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new yg(r.shape,t):new xg(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}var Ac=d(()=>{v();$t();K_();X_();});function j_(r,t,e,o){let n=t,s=r.shape.length,a=b.parseAxisParam(n,r.shape),i=a,p=k.getAxesPermutation(i,s),l=p!=null,c=r;l&&(c=ma(r,p,o),i=k.getInnerMostAxes(i.length,s)),k.assertAxesAreInnerMostDims("sum",i,s);let[u,m]=k.computeOutAndReduceShapes(c.shape,i),f=u;e&&(f=k.expandShapeToKeepDim(u,a));let h=b.sizeFromShape(m),x=b.sizeFromShape(r.shape)/h,y=et({inputs:{x:c},attrs:{shape:[x,h]},backend:o}),C=qs(r.dtype),S=Rr(y,C,"sum",o),I=et({inputs:{x:S},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(y),o.disposeIntermediateTensorInfo(S),l&&o.disposeIntermediateTensorInfo(c),I}var Y_=d(()=>{v();ua();jt();Ac();});function dl(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return j_(n,s,a,e)}var Z_,lf=d(()=>{v();Y_();Z_={kernelName:"Sum",backendName:"webgl",kernelFunc:dl}});function ee(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,p=new Array(i);for(let c=0;c<p.length;c++)p[c]=n.shape[s[c]];let l;if(a.shouldExecuteOnCPU([n])){let u=a.texData.get(n.dataId).values,m=ml(u,n.shape,n.dtype,s,p);l=a.makeTensorInfo(p,n.dtype);let f=a.texData.get(l.dataId);f.values=m}else l=ma(n,s,a);return l}var Q_,Ar=d(()=>{v();Ac();Ac();Q_={kernelName:hn,backendName:"webgl",kernelFunc:ee}});function hl({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:p=null}){let l=r.shape.length,c=t.shape.length,u=e?r.shape[l-2]:r.shape[l-1],m=o?t.shape[c-1]:t.shape[c-2],f=e?r.shape[l-1]:r.shape[l-2],h=o?t.shape[c-2]:t.shape[c-1],g=r.shape.slice(0,-2),x=t.shape.slice(0,-2),y=b.sizeFromShape(g),C=b.sizeFromShape(x),I=wo.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,h]);b.assert(u===m,()=>`Error in matMul: inner shapes (${u}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let $=e?[y,u,f]:[y,f,u],A=o?[C,h,m]:[C,m,h],F=et({inputs:{x:r},backend:n,attrs:{shape:$}}),_=et({inputs:{x:t},backend:n,attrs:{shape:A}}),M=[F,_],B=Math.max(y,C),z=e?F.shape[1]:F.shape[2],W=s!=null,H=a!=null,K=p==="leakyrelu",q=p!=null?Gn(p,!0):null,Q=W||H||K||q!=null,J;if((f===1||h===1)&&z>Tw&&Q===!1){let tt=F,ot=_;e&&(tt=ee({inputs:{x:F},backend:n,attrs:{perm:[0,2,1]}}),M.push(tt)),o&&(ot=ee({inputs:{x:_},backend:n,attrs:{perm:[0,2,1]}}),M.push(ot));let nt=h!==1,it=h===1,st=tt;nt&&(st=et({inputs:{x:tt},backend:n,attrs:{shape:[B,z,1]}}),M.push(st));let lt=h===1?2:1,at=ot;it&&(at=et({inputs:{x:ot},backend:n,attrs:{shape:[B,1,z]}}),M.push(at));let mt=af({inputs:{a:st,b:at},backend:n});J=dl({inputs:{x:mt},backend:n,attrs:{axis:lt,keepDims:!0}}),M.push(mt)}else{let tt=de(r.dtype,t.dtype),ot=new Rc($,A,[B,f,h],e,o,W,q,H,K),nt=[F,_];if(s!=null&&nt.push(s),H&&nt.push(a),K){let it=n.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));nt.push(it),M.push(it)}J=n.runWebGLProgram(ot,nt,tt)}let Y=et({inputs:{x:J},backend:n,attrs:{shape:I}});M.push(J);for(let tt of M)n.disposeIntermediateTensorInfo(tt);return Y}var Tw,bg=d(()=>{v();Tt();yw();hg();jt();lf();Ar();Tw=1e3});function QZ(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:l,activation:c,leakyreluAlpha:u}=o;return hl({a:n,b:s,transposeA:p,transposeB:l,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:u,activation:c})}var J_,tO=d(()=>{v();bg();J_={kernelName:Gs,backendName:"webgl",kernelFunc:QZ}});function JZ(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=lg(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return P().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Gr(o.shape,eO):n=new or(o.shape,eO),e.runWebGLProgram(n,[o],o.dtype)}var eO,rO,oO=d(()=>{v();$t();nr();Ec();eO="return abs(x);";rO={kernelName:"Abs",backendName:"webgl",kernelFunc:JZ}});var tQ,eQ,nO,sO=d(()=>{v();Tt();nr();tQ=ve+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,eQ=ft({opSnippet:tQ}),nO={kernelName:Zn,backendName:"webgl",kernelFunc:eQ}});var rQ,oQ,aO,iO=d(()=>{v();Tt();nr();rQ=ve+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,oQ=ft({opSnippet:rQ}),aO={kernelName:Qn,backendName:"webgl",kernelFunc:oQ}});var pO,nQ,lO,cO=d(()=>{v();Tt();$t();pO="return a + b;",nQ=Kt({opSnippet:pO,packedOpSnippet:pO,supportsComplex:!0,cpuKernelImpl:kF}),lO={kernelName:"Add",backendName:"webgl",kernelFunc:nQ}});var Cg,uO=d(()=>{Cg=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}}});var Tg,mO=d(()=>{Tg=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}}});function wg(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return fe({inputs:{x:o[0]},backend:e});if(o.length>P().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(o.length/2),l=wg({inputs:o.slice(0,p),backend:e}),c=wg({inputs:o.slice(p),backend:e});return wg({inputs:[l,c],backend:e})}let n=o.map(p=>p.dtype).reduce((p,l)=>de(p,l)),s=o.map(p=>p.shape),i=P().getBool("WEBGL_PACK")?new Tg(o[0].shape,s):new Cg(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var fO,dO=d(()=>{v();uO();mO();Wr();fO={kernelName:wa,backendName:"webgl",kernelFunc:wg}});function sQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=b.parseAxisParam(s,n.shape),l=p,c=k.getAxesPermutation(l,i),u=n;c!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:c}}),l=k.getInnerMostAxes(l.length,i)),k.assertAxesAreInnerMostDims("all",l,i);let[m,f]=k.computeOutAndReduceShapes(u.shape,l),h=b.sizeFromShape(f),g=et({inputs:{x:u},backend:e,attrs:{shape:[-1,h]}}),x=Rr(g,g.dtype,"all",e),y;if(a){let C=k.expandShapeToKeepDim(m,p);y=et({inputs:{x},backend:e,attrs:{shape:C}})}else y=et({inputs:{x},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),c!=null&&e.disposeIntermediateTensorInfo(u),y}var hO,gO=d(()=>{v();ua();jt();Ar();hO={kernelName:"All",backendName:"webgl",kernelFunc:sQ}});function aQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=b.parseAxisParam(s,n.shape),l=p,c=k.getAxesPermutation(l,i),u=n;c!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:c}}),l=k.getInnerMostAxes(l.length,i)),k.assertAxesAreInnerMostDims("any",l,i);let[m,f]=k.computeOutAndReduceShapes(u.shape,l),h=b.sizeFromShape(f),g=et({inputs:{x:u},backend:e,attrs:{shape:[-1,h]}}),x=Rr(g,g.dtype,"any",e),y;if(a){let C=k.expandShapeToKeepDim(m,p);y=et({inputs:{x},backend:e,attrs:{shape:C}})}else y=et({inputs:{x},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),c!=null&&e.disposeIntermediateTensorInfo(u),y}var xO,yO=d(()=>{v();ua();jt();Ar();xO={kernelName:"Any",backendName:"webgl",kernelFunc:aQ}});var Sg,bO=d(()=>{Sg=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",p=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}}});var Ig,CO=d(()=>{v();Ao();xe();Ig=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,p=i.length,l=Et(p),c=me("coords",p),u,m;if(a===1){m=p+1;let _=Et(m);u=`
        ${_} sourceLocR = ${_}(${c.join()}, 0);
        ++${c[p-1]};
        ${_} sourceLocG = ${_}(${c.join()}, 0);
        ++${c[p-2]};
        ${_} sourceLocA = ${_}(${c.join()}, 0);
        --${c[p-1]};
        ${_} sourceLocB = ${_}(${c.join()}, 0);
        --${c[p-2]};`}else m=p,u=`
        ${l} sourceLocR = coords;
        ++${c[p-1]};
        ${l} sourceLocG = coords;
        ++${c[p-2]};
        ${l} sourceLocA = coords;
        --${c[p-1]};
        ${l} sourceLocB = coords;
        --${c[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),h="."+f[m-1],g=f.map(_=>"int "+_),x=me("sourceLocR",m-1).concat("inIdx.r"),y=me("sourceLocG",m-1).concat("inIdx.g"),C=me("sourceLocB",m-1).concat("inIdx.b"),S=me("sourceLocA",m-1).concat("inIdx.a"),I=o==="max"?"greaterThan":"lessThan",$=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${y.join()}),
                             getBestIndicesAChannel(${C.join()}),
                             getBestIndicesAChannel(${S.join()})));`,A=`vec4(
            getAChannel(${x.join()}),
            hasNextCol ? getAChannel(${y.join()}) : 0.,
            hasNextRow ? getAChannel(${C.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${S.join()}) : 0.)`,F=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${F}
      void main() {
        ${l} coords = getOutputCoords();
        bool hasNextCol = ${c[p-1]} < ${i[p-1]-1};
        bool hasNextRow = ${c[p-2]} < ${i[p-2]-1};
        ${u}
        ivec4 srcIdx = ivec4(sourceLocR${h}, sourceLocG${h},
          sourceLocB${h}, sourceLocA${h}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${A};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${$}
          vec4 candidate = ${A};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${I}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}}});function TO(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=k.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},p=new Sg(i,e,o==null),l=[t];o!=null&&l.push(o);let c=r.runWebGLProgram(p,l,"int32");if(c.shape[1]===1)return c;let u=TO(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}function wO(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=k.computeOptimalWindowSize(s),i=new Ig(n,a,e,o==null),p=o==null?[t]:[t,o],l=r.runWebGLProgram(i,p,"int32");if(l.shape.length===t.shape.length){let c=wO(r,t,e,l);return r.disposeIntermediateTensorInfo(l),c}return l}function Ng(r,t,e,o){let n=[e];if(k.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!P().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,p=t;i&&(p=r.unpackTensor(t),s.push(p));let[l,c]=k.computeOutAndReduceShapes(p.shape,n),u=b.sizeFromShape(c),m=et({inputs:{x:p},backend:r,attrs:{shape:[-1,u]}});s.push(m);let f=TO(r,m,o);s.push(f);let h=et({inputs:{x:f},backend:r,attrs:{shape:l}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),h}return wO(r,t,o)}var ww=d(()=>{v();bO();CO();jt();});function iQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=b.parseAxisParam(s,n.shape),i=k.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=ee({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=k.getInnerMostAxes(a.length,p.shape.length)),k.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let c=Ng(e,p,a[0],"max");return l.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var SO,IO=d(()=>{v();ww();Ar();SO={kernelName:Sa,backendName:"webgl",kernelFunc:iQ}});function pQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=b.parseAxisParam(s,n.shape),i=k.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=ee({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=k.getInnerMostAxes(a.length,p.shape.length)),k.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let c=Ng(e,p,a[0],"min");return l.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var NO,vO=d(()=>{v();ww();Ar();NO={kernelName:Ia,backendName:"webgl",kernelFunc:pQ}});var lQ,cQ,kO,EO=d(()=>{v();Tt();nr();lQ=ve+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,cQ=ft({opSnippet:lQ}),kO={kernelName:Jn,backendName:"webgl",kernelFunc:cQ}});var uQ,mQ,$O,RO=d(()=>{v();Tt();nr();uQ=ve+"return log(x + sqrt(x * x + 1.0));",mQ=ft({opSnippet:uQ}),$O={kernelName:ts,backendName:"webgl",kernelFunc:mQ}});var fQ,dQ,AO,DO=d(()=>{v();Tt();nr();fQ=ve+`
  return atan(x);
`,dQ=ft({opSnippet:fQ}),AO={kernelName:es,backendName:"webgl",kernelFunc:dQ}});var hQ,gQ,xQ,FO,_O=d(()=>{v();Bn();Do();Tt();hQ=$c+`
  return atan(a, b);
`,gQ=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+sn+`
  return result;
`,xQ=Kt({opSnippet:hQ,packedOpSnippet:gQ}),FO={kernelName:os,backendName:"webgl",kernelFunc:xQ}});var yQ,bQ,OO,PO=d(()=>{v();Tt();nr();yQ=ve+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,bQ=ft({opSnippet:yQ}),OO={kernelName:rs,backendName:"webgl",kernelFunc:bQ}});var Fo,fa,da=d(()=>{Fo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,p=t.strideWidth,l=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,h=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",x=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,y=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,C="0.0";if(g||(C="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${p});
        const ivec2 pads = ivec2(${f}, ${h});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${u};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?x:y:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",I=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(I="avgValue / count");let $=Math.floor(a/4)*4,A=a%4,F=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${p});
      const ivec2 pads = ivec2(${f}, ${h});
      const float initializationValue = ${C};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${C});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${u};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${$}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${F}
          }

          int xC = xCCorner + ${$};
          if (${A===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${A===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${F}
          } else if (${A===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${F}
          }
        }
        setOutput(${I});
      }
    `}},fa=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,p=t.strideHeight,l=t.strideWidth,c=t.dilationDepth,u=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,h=t.effectiveFilterHeight,g=t.effectiveFilterWidth,x=t.padInfo.front,y=t.padInfo.top,C=t.padInfo.left;this.outputShape=t.outShape;let S=e==="avg",I="0.0";if(S||(I="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${p}, ${l});
        const ivec3 pads = ivec3(${x}, ${y}, ${C});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${h};
                wR += ${u}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${h} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let $="max",A=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(A="avgValue / count");let F=Math.floor(a/4)*4,_=a%4,M=`
      if (${S}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${$}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${p}, ${l});
      const ivec3 pads = ivec3(${x}, ${y}, ${C});
      const float initializationValue = ${I};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${I});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${h};
            wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${F}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${M}
            }

            int xC = xCCorner + ${F};
            if (${_===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${M}
            } else if (${_===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${M}
            } else if (${_===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${M}
            }
          }
          setOutput(${A});
        }
      }
    `}}});function CQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;rn(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;b.assert(k.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=k.computePool2DInfo(n.shape,s,a,l,i,p);if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))return fe({inputs:{x:n},backend:e});let u=new Fo(c,"avg",!1);return e.runWebGLProgram(u,[n],"float32")}var LO,MO=d(()=>{v();da();Er();Wr();LO={kernelName:Na,backendName:"webgl",kernelFunc:CQ}});function TQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o,c=[1,1,1],u=k.computePool3DInfo(n.shape,s,a,c,i,p,l),m=new fa(u,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var BO,VO=d(()=>{v();da();BO={kernelName:va,backendName:"webgl",kernelFunc:TQ}});var vg,kg,Sw=d(()=>{vg=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterHeight,l=t.effectiveFilterWidth,c=p-1-t.padInfo.top,u=l-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${u});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},kg=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,l=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,h=u-1-t.padInfo.front,g=m-1-t.padInfo.top,x=f-1-t.padInfo.left,y=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${h}, ${g}, ${x});
      const float avgMultiplier = float(${y});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${u};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}}});function wQ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:l,dimRoundingMode:c}=o,u=[1,1,1],m=k.computePool3DInfo(a.shape,i,p,u,l,c),f=new kg(m);return e.runWebGLProgram(f,[n],a.dtype)}var GO,zO=d(()=>{v();Sw();GO={kernelName:Zc,backendName:"webgl",kernelFunc:wQ}});function SQ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;rn([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:l}=o,c=k.computePool2DInfo(a.shape,i,p,1,l),u=new vg(c);return e.runWebGLProgram(u,[n],a.dtype)}var WO,UO=d(()=>{v();Sw();Er();WO={kernelName:Yc,backendName:"webgl",kernelFunc:SQ}});function IQ(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return hl({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var HO,qO=d(()=>{v();bg();HO={kernelName:ka,backendName:"webgl",kernelFunc:IQ}});var Eg,KO=d(()=>{v();Eg=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],k.assertAndGetBroadcastShape(t,e),k.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(k.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="1.0";s!=null&&(k.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}}});var $g,XO=d(()=>{v();$g=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],k.assertAndGetBroadcastShape(t,e),k.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(k.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(k.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}}});var NQ,jO,YO=d(()=>{v();KO();XO();NQ=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;b.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let l=[o,n,s],c=null;a!=null&&(c=a.shape,l.push(a));let u=null;i!=null&&(u=i.shape,l.push(i));let m=P().getBool("WEBGL_PACK_NORMALIZATION")?new $g(o.shape,n.shape,s.shape,c,u,p):new Eg(o.shape,n.shape,s.shape,c,u,p);return t.runWebGLProgram(m,l,l[0].dtype)},jO={kernelName:oi,backendName:"webgl",kernelFunc:NQ}});function vQ(r){if(r===1)return"sourceLoc";if(r<=6)return Iw.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Rg,Iw,ZO=d(()=>{xe();Rg=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=Et(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=vQ(this.rank),n,s=t.map((a,i)=>`sourceLoc.${Iw[i]} = start[${i}] + coords.${Iw[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},Iw=["x","y","z","w","u","v"]});var Ag,QO=d(()=>{Ao();xe();Ag=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=Et(this.rank),o=me("coords",this.rank),n=me("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((c,u)=>`start[${u}]`).join()});`:t.map((c,u)=>`${n[u]} = ${o[u]} + start[${u}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${i}
        ${p}
        setOutput(result);
      }
    `}}});function kQ(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=$e.computeFlatOffset(t,b.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let p=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,p+1),s}function _o(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,p]=$e.parseSliceParams(n,s,a);if($e.assertParamsValid(n,i,p),b.sizeFromShape(p)===0)return e.makeTensorInfo(p,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let u=e.texData.get(n.dataId),m=o_(u.values,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,m)}let{isPacked:l}=e.texData.get(n.dataId),c=$e.isSliceContinous(n.shape,i,p);if(l||!c){let u=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ag(p):new Rg(p),m=[i];return e.runWebGLProgram(u,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),kQ(n,i,p,e)}var JO,gl=d(()=>{v();$t();ZO();QO();JO={kernelName:Bi,backendName:"webgl",kernelFunc:_o}});var EQ,tP,eP=d(()=>{v();jt();gl();Ar();EQ=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;b.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((C,S)=>C*S),p=k.getReshaped(n.shape,s,i),l=k.getPermuted(p.length,s.length),c=k.getReshapedPermuted(n.shape,s,i),u=k.getSliceBeginCoords(a,s.length),m=k.getSliceSize(c,a,s.length),f=[],h=et({inputs:{x:n},backend:e,attrs:{shape:p}}),g=ee({inputs:{x:h},backend:e,attrs:{perm:l}}),x=et({inputs:{x:g},backend:e,attrs:{shape:c}}),y=_o({inputs:{x},backend:e,attrs:{begin:u,size:m}});return f.push(h),f.push(g),f.push(x),f.forEach(C=>e.disposeIntermediateTensorInfo(C)),y},tP={kernelName:Ea,backendName:"webgl",kernelFunc:EQ}});function $Q(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),p=e.readSync(s.dataId),l=pg(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var rP,oP=d(()=>{v();$t();rP={kernelName:$a,backendName:"webgl",kernelFunc:$Q}});function RQ(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=k.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var nP,sP=d(()=>{v();nP={kernelName:Ra,backendName:"webgl",kernelFunc:RQ}});var AQ,Nw,aP,vw=d(()=>{v();Tt();$t();AQ="return float(a != b);",Nw=Kt({opSnippet:AQ,cpuKernelImpl:jF,dtype:"bool"}),aP={kernelName:vs,backendName:"webgl",kernelFunc:Nw}});function zn(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return fe({inputs:{x:n.complexTensorInfos.real},backend:e})}var iP,Dc=d(()=>{v();Wr();iP={kernelName:Ai,backendName:"webgl",kernelFunc:zn}});function pP(r,t){let e=new or(r.shape,DQ),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var DQ,lP=d(()=>{nr();DQ="return float(int(x));"});function kw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return fe({inputs:{x:n},backend:e});let a=gr(n.shape),i=kw({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),p=yr({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),p}if(n.dtype==="complex64"){let a=zn({inputs:{input:n},backend:e}),i=kw({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!b.hasEncodingLoss(n.dtype,s)){let a=fe({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,p,l]=$F(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,l)}if(s==="int32")return pP(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),p=Nw({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var cP,uP=d(()=>{v();v();$t();Vn();Wr();vw();Dc();lP();cP={kernelName:mn,backendName:"webgl",kernelFunc:kw}});var mP,FQ,fP,dP=d(()=>{v();Tt();$t();mP="return ceil(x);",FQ=ft({opSnippet:mP,packedOpSnippet:mP,cpuKernelImpl:RF}),fP={kernelName:ns,backendName:"webgl",kernelFunc:FQ}});var Dg,hP=d(()=>{Dg=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}}});var Fg,gP=d(()=>{Fg=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}}});function _Q(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;P().getBool("WEBGL_PACK_CLIP")?i=new Fg(n.shape):i=new Dg(n.shape);let p=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,p)}var xP,yP=d(()=>{v();hP();gP();xP={kernelName:ss,backendName:"webgl",kernelFunc:_Q}});var _g,bP=d(()=>{_g=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}}});function CP(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function OQ(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new _g(o.shape),a=[CP(o,n.complexTensorInfos.real),CP(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var TP,wP=d(()=>{v();bP();TP={kernelName:Da,backendName:"webgl",kernelFunc:OQ}});var Og,SP=d(()=>{v();Og=class{constructor(t){this.outputShape=[],this.outputShape=k.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}}});function Pg(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}var Lg,IP=d(()=>{v();Ao();xe();Lg=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=k.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=Et(n),a=me("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,x)=>`T${x}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let g=1;g<p.length;g++)p[g]=p[g-1]+t[g][e];let l=i[e],c=i.slice(-2),u=i.join(),m=`if (${l} < ${p[0]}) {
        return getChannel(
            getT0(${u}), vec2(${c.join()}));
        }`;for(let g=1;g<p.length;g++){let x=p[g-1];m+=`
        if (${l} < ${p[g]}  && ${l} >= ${p[g-1]}) {
          return getChannel(
            getT${g}(${Pg(i,l,x)}),
            vec2(${Pg(c,l,x)}));
        }`}let f=p.length,h=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${Pg(i,l,h)}),
          vec2(${Pg(c,l,h)}));`,this.userCode=`
      float getValue(${i.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}}});function xl(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return fe({inputs:{x:n.complexTensorInfos.imag},backend:e})}var NP,cf=d(()=>{v();Wr();NP={kernelName:ii,backendName:"webgl",kernelFunc:xl}});function Fc(r,t,e){let o=r[0].dtype;if(o==="complex64"){let u=r.map(x=>zn({inputs:{input:x},backend:e})),m=r.map(x=>xl({inputs:{input:x},backend:e})),f=Fc(u,t,e),h=Fc(m,t,e),g=yr({inputs:{real:f,imag:h},backend:e});return u.forEach(x=>e.disposeIntermediateTensorInfo(x)),m.forEach(x=>e.disposeIntermediateTensorInfo(x)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let u=r.map(C=>{let I=[-1,b.sizeFromShape(C.shape.slice(t))];return et({inputs:{x:C},backend:e,attrs:{shape:I}})}),m=u.map(C=>({vals:e.readSync(C.dataId),shape:C.shape})),f=k.computeOutShape(u.map(C=>C.shape),1),h=u[0].shape[0]===1,g=AF(m,f,o,h),x=k.computeOutShape(r.map(C=>C.shape),t),y=e.makeTensorInfo(x,o,g);return u.forEach(C=>e.disposeIntermediateTensorInfo(C)),y}let s=P().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let u=[];for(let f=0;f<r.length;f+=s){let h=r.slice(f,f+s);u.push(Fc(h,t,e))}let m=Fc(u,t,e);for(let f of u)e.disposeIntermediateTensorInfo(f);return m}if(P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let u=new Lg(r.map(m=>m.shape),t);return e.runWebGLProgram(u,r,o)}let{tensors2D:a,outShape:i}=PQ(r,t,e),p=new Og(a.map(u=>u.shape)),l=e.runWebGLProgram(p,a,o);a.forEach(u=>e.disposeIntermediateTensorInfo(u));let c=et({inputs:{x:l},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(l),c}function PQ(r,t,e){let o=k.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>et({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}var vP=d(()=>{v();SP();IP();$t();Vn();cf();Dc();jt();});function Ew(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],a=t.map(l=>l.shape);k.assertParamsConsistent(a,s);let i=k.computeOutShape(t.map(l=>l.shape),s);if(b.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(l=>b.sizeFromShape(l.shape)>0);return p.length===1?fe({inputs:{x:p[0]},backend:e}):Fc(p,s,e)}var kP,$w=d(()=>{v();vP();Wr();kP={kernelName:Fa,backendName:"webgl",kernelFunc:Ew}});var _c,Mg,Bg=d(()=>{_c=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,p=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,h=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,x=t.dataFormat==="channelsLast",y=x?1:2,C=x?2:3,S=x?3:1,I="",$="";o&&(n?I=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?I=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:I=`
          float activation(float x) {
            ${o}
          }
        `,$="result = activation(result);");let A=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${I}

      const ivec2 strides = ivec2(${p}, ${l});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${S}];

        ivec2 xRCCorner =
            ivec2(coords[${y}], coords[${C}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${u};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${h}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${x}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${x}) {
                dotProd +=
                    getX(batch, xR, xC, ${h}) *
                    getW(wR, wC, ${h}, d2);
              } else {
                dotProd +=
                    getX(batch, ${h}, xR, xC) *
                    getW(wR, wC, ${h}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${h}, d2),
                getW(wR, wC, ${h} + 1, d2)
              );

              if (${x}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${h}),
                  getX(batch, xR, xC, ${h} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${h}, xR, xC),
                  getX(batch, ${h} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${h}, d2),
                getW(wR, wC, ${h} + 1, d2),
                getW(wR, wC, ${h} + 2, d2)
              );

              if (${x}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${h}),
                  getX(batch, xR, xC, ${h} + 1),
                  getX(batch, xR, xC, ${h} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${h}, xR, xC),
                  getX(batch, ${h} + 1, xR, xC),
                  getX(batch, ${h} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${A}
        ${$}
        setOutput(result);
      }
    `}},Mg=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,l=t.dilationHeight,c=t.dilationWidth,u=t.filterDepth,m=t.filterHeight,f=t.filterWidth,h=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${u}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${h}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${h}) *
                  getW(wF, wR, wC, ${h}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${h}),
                  getX(batch, xF, xR, xC, ${h} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${h}, d2),
                  getW(wF, wR, wC, ${h} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${h}),
                  getX(batch, xF, xR, xC, ${h} + 1),
                  getX(batch, xF, xR, xC, ${h} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${h}, d2),
                  getW(wF, wR, wC, ${h} + 1, d2),
                  getW(wF, wR, wC, ${h} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}}});var Oc,Rw=d(()=>{v();ze();Oc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Xt(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,p=t.dilationWidth,l=t.filterHeight,c=t.filterWidth,u=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<c;x++)m+=`
           vec4 xTexelC${x*2};
           int xTexelC${x*2}Ready;
           vec4 xTexelC${x*2+1};
           int xTexelC${x*2+1}Ready;
           vec4 xC${x};`;m+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let x=0;x<c;x++)m+=`
           xTexelC${x*2} = vec4(0.0);
           xTexelC${x*2}Ready = 0;
           xTexelC${x*2+1} = vec4(0.0);
           xTexelC${x*2+1}Ready = 0;
           xC${x} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let x=0;x<(u+1)/2;x++){let y=x*2;if(m+=`
           xC = xCCorner + ${y*p};
           `,i===1){if(y<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                   xTexelC${y} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${y}.zw = vec2(0.0);
                   }
                   xTexelC${y}Ready = 1;
                 }
               `,p===1&&y>0?m+=`
                 xC${y} = vec4(xTexelC${y-2}.zw, xTexelC${y}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${y} = vec4(previous.zw, xTexelC${y}.xy);
                   } else {
                     xC${y} = vec4(0.0, 0.0, xTexelC${y}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                   xTexelC${y} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${y}.zw = vec2(0.0);
                   }
                   xTexelC${y}Ready = 1;
                 }

                 xC${y} = xTexelC${y};
                 `,y+1<c)){let C=a%2===0?b.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${C};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                     xTexelC${y+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${y+1}.zw = vec2(0.0);
                     }
                     xTexelC${y+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${y+1} = vec4(previous.zw, xTexelC${y+1}.xy);
                     } else {
                      xC${y+1} = vec4(0.0, 0.0, xTexelC${y+1}.xy);
                     }
                     `:m+=`
                     xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.xy);
                     `):C===1?m+=`
                     xC${y+1} = xTexelC${y};
                     `:m+=`
                     xCOffset = xC + ${C};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                       xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${y+1}.zw = vec2(0.0);
                       }
                       xTexelC${y+1}Ready = 1;
                     }

                     xC${y+1} = xTexelC${y+1};
                     `}}else y<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                   xTexelC${y} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${y}.zw = vec2(0.0);
                   }
                   xTexelC${y}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${y+1}Ready == 0) {
                   xTexelC${y+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${y+1}.zw = vec2(0.0);
                   }
                   xTexelC${y+1}Ready = 1;
                 }

                 xC${y} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
               `,y+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${y+1} = vec4(xTexelC${y+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                   xTexelC${y} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${y}.zw = vec2(0.0);
                   }
                   xTexelC${y}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                   xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${y+1}.zw = vec2(0.);
                   }
                   xTexelC${y+1}Ready = 1;
                 }

                 xC${y} = vec4(
                   xTexelC${y}.xy, xTexelC${y+1}.xy);
               `,y+1<c&&(m+=`
                   xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
                 `)));y<c&&(m+=`
             wTexel = getW(r, ${y}, d1, d2);
             dotProd += xC${y}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${y}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,y+1<c&&(m+=`
               wTexel = getW(r, ${y+1}, d1, d2);
               dotProd += xC${y+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${y+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",h="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${h}
         setOutput(result);
       }
     `}}});var Vg,EP=d(()=>{no();ze();Vg=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Xt(this.outputShape.length);let{dataFormat:o}=e,n=se(),s=o==="channelsLast",a=s?1:2,i=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,l="";for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)l+=`
          blockIndex = rc.z + ${u};
          pos = rc.y + ${c};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+u}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+u}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}}});function Gg(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function zg({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let p=r.shape,l=o.texData.get(r.dataId),c=e.inChannels,u=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",h=!1,g=!1,x,y=[];if(s!=null){let I=Gg(s.shape,f);I!=null&&(s=et({inputs:{x:s},backend:o,attrs:{shape:I}}),y.push(s))}if(n!=null){let I=Gg(n.shape,f);I!=null&&(n=et({inputs:{x:n},backend:o,attrs:{shape:I}}),y.push(n))}if(!((u===1||m===1)&&c>Tw)&&l.isPacked&&f&&l.texture!=null&&p[2]%2!==0&&b.arraysEqual(l.shape.slice(-3),p.slice(-3))){let I=p[0]*p[1]*(p[2]+1),$={dataId:r.dataId,shape:[1,I,e.inChannels],dtype:r.dtype},A=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,b.assert(nl(l.shape,$.shape),()=>`packed reshape ${l.shape} to ${$.shape} isn't free`);let F=et({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});y.push(F);let _=hl({a:$,b:F,backend:o,transposeA:h,transposeB:g,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),M=o.texData.get(_.dataId);b.assert(M.isPacked,()=>"batchMatMul result is expected to be packed"),l.shape=A,M.shape=e.outShape,x=fe({inputs:{x:_},backend:o}),x.shape=e.outShape,y.push(_)}else{let I=e.outHeight*e.outWidth,$=et({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,I,e.inChannels]:[e.batchSize,e.inChannels,I]}}),A=et({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),F=hl({a:f?$:A,b:f?A:$,transposeA:!f,transposeB:g,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});x=et({inputs:{x:F},backend:o,attrs:{shape:e.outShape}}),y.push($),y.push(A),y.push(F)}for(let I of y)o.disposeIntermediateTensorInfo(I);return x}function Wg({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:p,filterHeight:l,inChannels:c,outWidth:u,outHeight:m,dataFormat:f}=e,h=f==="channelsLast",g=p*l*c,x=m*u,y=[e.batchSize,g,x],C=!0,S=!1,I=[];if(s!=null){let Y=Gg(s.shape,h);Y!=null&&(s=et({inputs:{x:s},backend:o,attrs:{shape:Y}}),I.push(s))}if(n!=null){let Y=Gg(n.shape,h);Y!=null&&(n=et({inputs:{x:n},backend:o,attrs:{shape:Y}}),I.push(n))}let $=et({inputs:{x:t},backend:o,attrs:{shape:[1,g,b.sizeFromShape(t.shape)/g]}});I.push($);let A=new Vg(y,e),F=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],_=o.runWebGLProgram(A,[r],"float32",F),M=et({inputs:{x:_},backend:o,attrs:{shape:y}});I.push(_),I.push(M);let B=n!=null,z=s!=null,W=i==="leakyrelu",H=i?Gn(i,!0):null,K=new Rc(h?M.shape:$.shape,h?$.shape:M.shape,h?[e.batchSize,x,e.outChannels]:[e.batchSize,e.outChannels,x],C,S,B,H,z,W),q=h?[M,$]:[$,M];if(n&&q.push(n),z&&q.push(s),W){let Y=o.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));q.push(Y),I.push(Y)}let Q=o.runWebGLProgram(K,q,"float32"),J=et({inputs:{x:Q},backend:o,attrs:{shape:e.outShape}});I.push(Q);for(let Y of I)o.disposeIntermediateTensorInfo(Y);return J}var Aw=d(()=>{v();EP();Tt();yw();Er();bg();Wr();jt();});function LQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:l,dimRoundingMode:c}=o,u=k.convertConv2DDataFormat(p),m=k.computeConv2DInfo(n.shape,s.shape,a,l,i,c,!1,u),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=zg({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&u==="channelsLast"&&P().getBool("WEBGL_EXP_CONV")){let g=new Oc(m),x=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",x)}else if(P().getBool("WEBGL_CONV_IM2COL"))f=Wg({x:n,filter:s,convInfo:m,backend:e});else{let g=new _c(m);f=e.runWebGLProgram(g,[n,s],"float32")}let h=et({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),h}var $P,RP=d(()=>{v();Bg();Rw();Aw();jt();$P={kernelName:_a,backendName:"webgl",kernelFunc:LQ}});var Ug,Hg,qg,Kg,uf=d(()=>{Ug=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Hg=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,p=o-1-t.padInfo.left,l=a?1:2,c=a?2:3,u=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${u}];

        ivec2 dyCorner = ivec2(coords[${l}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},qg=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Kg=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=e-1-t.padInfo.front,l=o-1-t.padInfo.top,c=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${l}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}}});function MQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:l,filterShape:c}=o,u=k.convertConv2DDataFormat(p),m=k.computeConv2DInfo(n.shape,c,a,1,i,l,!1,u),f=new Ug(m);return e.runWebGLProgram(f,[n,s],"float32")}var AP,DP=d(()=>{v();uf();AP={kernelName:Oa,backendName:"webgl",kernelFunc:MQ}});function BQ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:l,dimRoundingMode:c}=o,u=k.convertConv2DDataFormat(l),m=k.computeConv2DInfo(a,s.shape,i,1,p,c,!1,u),f=new Hg(m);return e.runWebGLProgram(f,[n,s],"float32")}var FP,_P=d(()=>{v();uf();FP={kernelName:Pa,backendName:"webgl",kernelFunc:BQ}});function VQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,l=k.computeConv3DInfo(n.shape,s.shape,a,p,i),c=new Mg(l);return e.runWebGLProgram(c,[n,s],"float32")}var OP,PP=d(()=>{v();Bg();OP={kernelName:La,backendName:"webgl",kernelFunc:VQ}});function GQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o,l=k.computeConv3DInfo(n.shape,p,a,1,i),c=new qg(l);return e.runWebGLProgram(c,[n,s],"float32")}var LP,MP=d(()=>{v();uf();LP={kernelName:Qc,backendName:"webgl",kernelFunc:GQ}});function zQ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o,l=k.computeConv3DInfo(p,s.shape,i,1,a),c=new Kg(l);return e.runWebGLProgram(c,[n,s],"float32")}var BP,VP=d(()=>{v();uf();BP={kernelName:Ma,backendName:"webgl",kernelFunc:zQ}});var WQ,UQ,GP,zP=d(()=>{v();Tt();WQ=uo+`
  return cos(x);
`,UQ=ft({opSnippet:WQ}),GP={kernelName:"Cos",backendName:"webgl",kernelFunc:UQ}});var HQ,qQ,WP,UP=d(()=>{v();Tt();HQ=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,qQ=ft({opSnippet:HQ}),WP={kernelName:as,backendName:"webgl",kernelFunc:qQ}});var Xg,HP=d(()=>{Xg=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,p,l]=t,[c]=e,[u,m]=o;this.outputShape=[c,u,m,l];let f=n==="bilinear"?1:0,[h,g]=[`${i-1}.0`,`${p-1}.0`],[x,y,C]=u>1?[`${(i-1)/(u-1)}`,"(y2-y1) * height_ratio",`y1*${h} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${h}`],[S,I,$]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${x});
      const float width_ratio = float(${S});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${y};
        float width_scale = ${I};

        float in_y = ${C};
        if( in_y < 0.0 || in_y > ${h} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${$};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}}});var KQ,qP,KP=d(()=>{v();HP();KQ=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:l}=o,c=new Xg(n.shape,s.shape,i,p,l);return e.runWebGLProgram(c,[n,s,a],"float32")},qP={kernelName:za,backendName:"webgl",kernelFunc:KQ}});function XP(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function jP(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}var yl,mf,jg=d(()=>{xe();(function(r){r.Prod="*",r.Sum="+"})(yl||(yl={}));mf=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===yl.Prod?"1.0":"0.0",i=o?a:`getX(${XP(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],l="",c="";o?(l=n?`end != ${p-1}`:"end != 0",c=n?"end + 1":"end - 1"):(l=n?`end + pow2 < ${p}`:"end >= pow2",c=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${Et(s)} coords = getOutputCoords();
        int end = ${jP(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${l}) {
          int idx = ${c};
          ${jP(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${XP(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}}});function Yg(r,t,e,o,n,s){let a=t.shape.length,i=k.getAxesPermutation([o],a),p=t;i!=null&&(p=ee({inputs:{x:t},backend:e,attrs:{perm:i}}));let l=k.getInnerMostAxes(1,a)[0];if(l!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let c=p.shape[l],u=fe({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let f=new mf(r,p.shape,!1,s),h=[[m]],g=u;u=e.runWebGLProgram(f,[u],u.dtype,h),e.disposeIntermediateTensorInfo(g)}if(n){let m=new mf(r,p.shape,n,s),f=u;u=e.runWebGLProgram(m,[u],u.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=k.getUndoAxesPermutation(i),f=ee({inputs:{x:u},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),f}return u}var Dw=d(()=>{v();jg();Wr();Ar();});function XQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Yg(yl.Prod,n,e,s,a,i)}var YP,ZP=d(()=>{v();jg();Dw();YP={kernelName:Va,backendName:"webgl",kernelFunc:XQ}});function jQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Yg(yl.Sum,n,e,s,a,i)}var QP,JP=d(()=>{v();jg();Dw();QP={kernelName:Ga,backendName:"webgl",kernelFunc:jQ}});function YQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.readSync(n.dataId),l=e.readSync(s.dataId),c=pg(p,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),l=e.bufferSync(s),c=EF(p,l,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var tL,eL=d(()=>{v();$t();tL={kernelName:Wa,backendName:"webgl",kernelFunc:YQ}});var Zg,rL=d(()=>{Zg=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}}});function ZQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],l=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],u=p*s,m=l*s,f=c/(s*s),h=a==="NHWC"?[i,u,m,f]:[i,f,u,m],g=new Zg(h,s,a);return e.runWebGLProgram(g,[n],n.dtype)}var oL,nL=d(()=>{v();rL();oL={kernelName:Ua,backendName:"webgl",kernelFunc:ZQ}});var Pc,Fw=d(()=>{ze();Pc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Xt(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,p=t.outChannels/t.inChannels,l="",c="";o&&(n?l=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?l=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:l=`
          float activation(float x) {
            ${o}
          }
        `,c="result = activation(result);");let u=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${u}
        ${c}
        setOutput(result);
      }
    `}}});var Lc,_w=d(()=>{v();ze();Lc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Xt(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,p=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,m=u,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let y=0;y<u;y++)f+=`
          vec4 xTexelC${y*2};
          int xTexelC${y*2}Ready;
          vec4 xTexelC${y*2+1};
          int xTexelC${y*2+1}Ready;
          vec4 xC${y};`;f+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let y=0;y<u;y++)f+=`
          xTexelC${y*2} = vec4(0.0);
          xTexelC${y*2}Ready = 0;
          xTexelC${y*2+1} = vec4(0.0);
          xTexelC${y*2+1}Ready = 0;
          xC${y} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let y=0;y<(m+1)/2;y++){let C=y*2;if(f+=`
          xC = xCCorner + ${C*l};
          `,p===1){if(C<u&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }
              `,l===1&&C>0?f+=`
                xC${C} = vec4(xTexelC${C-2}.zw, xTexelC${C}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${C} = vec4(previous.zw, xTexelC${C}.xy);
                  } else {
                    xC${C} = vec4(0.0, 0.0, xTexelC${C}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xC${C} = xTexelC${C};
                `,C+1<u)){let S=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${S};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                    xTexelC${C+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${C+1}.zw = vec2(0.0);
                    }
                    xTexelC${C+1}Ready = 1;
                  }
                  `,l>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${C+1} = vec4(previous.zw, xTexelC${C+1}.xy);
                    } else {
                     xC${C+1} = vec4(0.0, 0.0, xTexelC${C+1}.xy);
                    }
                    `:f+=`
                    xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.xy);
                    `):S===1?f+=`
                    xC${C+1} = xTexelC${C};
                    `:f+=`
                    xCOffset = xC + ${S};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                      xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${C+1}.zw = vec2(0.0);
                      }
                      xTexelC${C+1}Ready = 1;
                    }

                    xC${C+1} = xTexelC${C+1};
                    `}}else C<u&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.0);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
              `,C+1<u&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${C+1} = vec4(xTexelC${C+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(
                  xTexelC${C}.xy, xTexelC${C+1}.xy);
              `,C+1<u&&(f+=`
                  xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
                `)));C<u&&(f+=`
            wTexel = getW(r, ${C}, d1, q);
            dotProd += xC${C} * vec4(wTexel.xz, wTexel.xz);
          `,C+1<u&&(f+=`
              wTexel = getW(r, ${C+1}, d1, q);
              dotProd += xC${C+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let h="",g="";o&&(n?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:h=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let x=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${h}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${x}
        ${g}
        setOutput(result);
      }
    `}}});function QQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:l}=o,c=p;c==null&&(c=[1,1]),b.assert(k.eitherStridesOrDilationsAreOne(a,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=k.computeConv2DInfo(n.shape,s.shape,a,c,i,l,!0),m;P().getBool("WEBGL_PACK_DEPTHWISECONV")&&u.strideWidth<=2&&u.outChannels/u.inChannels===1?m=new Lc(u):m=new Pc(u);let f=[[u.padInfo.top,u.padInfo.left],[u.strideHeight,u.strideWidth],[u.dilationHeight,u.dilationWidth],[u.inHeight,u.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var sL,aL=d(()=>{v();Fw();_w();sL={kernelName:Ha,backendName:"webgl",kernelFunc:QQ}});var Qg,Jg,Ow=d(()=>{Qg=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Jg=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}}});function JQ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,filterShape:c}=o,u=k.computeConv2DInfo(n.shape,c,a,i,p,l,!0),m=new Qg(u);return e.runWebGLProgram(m,[n,s],"float32")}var iL,pL=d(()=>{v();Ow();iL={kernelName:qa,backendName:"webgl",kernelFunc:JQ}});function t9(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,inputShape:c}=o,u=k.computeConv2DInfo(c,s.shape,a,i,p,l,!0),m=new Jg(u);return e.runWebGLProgram(m,[n,s],"float32")}var lL,cL=d(()=>{v();Ow();lL={kernelName:Ka,backendName:"webgl",kernelFunc:t9}});var tx,uL=d(()=>{tx=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}}});function e9(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=b.sizeFromShape(o.shape),a=et({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new tx(s),p=e.runWebGLProgram(i,[a],a.dtype),l=et({inputs:{x:p},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),l}var mL,fL=d(()=>{v();uL();jt();mL={kernelName:Xa,backendName:"webgl",kernelFunc:e9}});var ex,dL=d(()=>{ex=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:p,dilationHeight:l,dilationWidth:c}=t,{top:u,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${u}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}}});function r9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,l=k.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),c,u=new ex(l);c=e.runWebGLProgram(u,[n,s],"float32");let m=et({inputs:{x:c},backend:e,attrs:{shape:l.outShape}});return e.disposeIntermediateTensorInfo(c),m}var hL,gL=d(()=>{v();dL();jt();hL={kernelName:ja,backendName:"webgl",kernelFunc:r9}});function o9(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=k.decodeEinsumEquation(n,s.length);k.checkEinsumDimSizes(a.length,p,s);let{path:l,steps:c}=k.getEinsumComputePath(i,p),u=c.length,m=null,f=a.length,h=[];for(let g=0;g<u;++g){for(let x of c[g]){let{permutationIndices:y,expandDims:C}=k.getEinsumPermutation(f,p[x]),S;k.isIdentityPermutation(y)?S=s[x]:(S=ee({inputs:{x:s[x]},backend:e,attrs:{perm:y}}),h.push(S));let I=S.shape.slice();for(let $=0;$<C.length;++$)I.splice(C[$],0,1);b.arraysEqual(S.shape,I)||(S=et({inputs:{x:S},backend:e,attrs:{shape:I}}),h.push(S)),m===null?m=S:(m=af({inputs:{a:S,b:m},backend:e}),h.push(m))}g<u-1&&(l[g]>=0&&(m=dl({inputs:{x:m},backend:e,attrs:{axis:l[g]-(a.length-f),keepDims:!1}}),h.push(m)),f--)}for(let g of h)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var xL,yL=d(()=>{v();hg();jt();lf();Ar();xL={kernelName:Ya,backendName:"webgl",kernelFunc:o9}});var n9,s9,a9,bL,CL=d(()=>{v();Tt();n9="return (x >= 0.0) ? x : (exp(x) - 1.0);",s9=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,a9=ft({opSnippet:n9,packedOpSnippet:s9}),bL={kernelName:"Elu",backendName:"webgl",kernelFunc:a9}});var i9,p9,l9,TL,wL=d(()=>{v();Bn();Do();i9="return (b >= 1.0) ? a : a * (b + 1.0);",p9=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,l9=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=P().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new co(p9,o.shape,n.shape):new zr(i9,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},TL={kernelName:Jc,backendName:"webgl",kernelFunc:l9}});var c9,u9,m9,SL,IL=d(()=>{v();Tt();$t();c9=`
  return vec4(equal(a, b));
`,u9="return float(a == b);",m9=Kt({opSnippet:u9,packedOpSnippet:c9,dtype:"bool",cpuKernelImpl:DF}),SL={kernelName:ps,backendName:"webgl",kernelFunc:m9}});var f9,d9,NL,vL=d(()=>{v();Tt();f9=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${k.ERF_P};
  float a1 = ${k.ERF_A1};
  float a2 = ${k.ERF_A2};
  float a3 = ${k.ERF_A3};
  float a4 = ${k.ERF_A4};
  float a5 = ${k.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,d9=ft({opSnippet:f9}),NL={kernelName:"Erf",backendName:"webgl",kernelFunc:d9}});var h9,g9,Pw,kL,Lw=d(()=>{v();Tt();$t();h9=uo+`
  return exp(x);
`,g9=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Pw=ft({opSnippet:h9,packedOpSnippet:g9,cpuKernelImpl:FF,dtype:"float32"}),kL={kernelName:"Exp",backendName:"webgl",kernelFunc:Pw}});function rx(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),p=n;return n<0&&(b.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+n+1),i.splice(p,0,1),et({inputs:{x:s},backend:o,attrs:{shape:i}})}var EL,Mw=d(()=>{v();jt();EL={kernelName:ti,backendName:"webgl",kernelFunc:rx}});var $L,x9,RL,AL=d(()=>{v();Tt();$t();$L="return exp(x) - 1.0;",x9=ft({opSnippet:$L,packedOpSnippet:$L,cpuKernelImpl:_F}),RL={kernelName:ls,backendName:"webgl",kernelFunc:x9}});var ff,DL=d(()=>{ff=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}}});function ox(r,t,e){let o=e.texData.get(r.dataId),n=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=et({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=i.shape,l=new ff("real",p,t),c=new ff("imag",p,t),u=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:p},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(l,u,"float32"),f=e.runWebGLProgram(c,u,"float32"),h=yr({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=et({inputs:{x:h},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(h),g}var Bw=d(()=>{v();DL();Vn();jt();});function y9(r){let{inputs:t,backend:e}=r,{input:o}=t;return ox(o,!1,e)}var FL,_L=d(()=>{v();Bw();FL={kernelName:"FFT",backendName:"webgl",kernelFunc:y9}});var nx,OL=d(()=>{nx=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}}});function Wn(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||b.inferDtype(n),s==="string"){let a=b.getArrayFromDType(s,b.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new nx(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var PL,Mc=d(()=>{v();OL();PL={kernelName:ei,backendName:"webgl",kernelFunc:Wn}});var sx,LL=d(()=>{sx=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}}});var ML,BL=d(()=>{v();LL();ML={kernelName:ri,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new sx(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}}});var VL,b9,GL,zL=d(()=>{v();Tt();$t();VL="return floor(x);",b9=ft({opSnippet:VL,packedOpSnippet:VL,cpuKernelImpl:OF}),GL={kernelName:cs,backendName:"webgl",kernelFunc:b9}});var C9,T9,w9,WL,UL=d(()=>{v();Tt();C9=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,T9=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,w9=Kt({opSnippet:C9,packedOpSnippet:T9,dtype:"int32"}),WL={kernelName:us,backendName:"webgl",kernelFunc:w9}});var ax,HL=d(()=>{no();ax=class{constructor(t){this.variableNames=["A"];let e=se(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}}});var ix,qL=d(()=>{no();ix=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=se(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}}});function S9(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[p,l]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],c=[l,p],u=[l,p,s];if(i||a){let g=P().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Bc==null||g!==Vw)&&(Vw=g,Bc=document.createElement("canvas").getContext("2d",{willReadFrequently:Vw})),Bc.canvas.width=p,Bc.canvas.height=l,Bc.drawImage(n,0,0,p,l),n=Bc.canvas}let m=e.makeTensorInfo(c,"int32");e.texData.get(m.dataId).usage=Ze.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=P().getBool("WEBGL_PACK")?new ix(u):new ax(u),h=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),h}var KL,Bc,Vw,XL=d(()=>{v();v();oo();HL();qL();KL={kernelName:_l,backendName:"webgl",kernelFunc:S9},Vw=P().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU")});function I9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:h}=o,g=k.convertConv2DDataFormat(c),x=k.computeConv2DInfo(n.shape,s.shape,p,u,l,m,!1,g),y,C=[],S=a!=null,I=i!=null,$=f==="leakyrelu",A=()=>{let _=[n,s],M=(B,z)=>{if(z==="NCHW"&&B.shape.length===1&&B.shape[0]!==1){let W=et({inputs:{x:B},backend:e,attrs:{shape:[B.shape[0],1,1]}});return C.push(W),W}return B};if(S&&_.push(M(a,c)),I&&_.push(M(i,c)),$){let B=e.makeTensorInfo([],"float32",b.createScalarValue(h,"float32"));_.push(B),C.push(B)}return _};if(x.filterHeight===1&&x.filterWidth===1&&x.dilationHeight===1&&x.dilationWidth===1&&x.strideHeight===1&&x.strideWidth===1&&(x.padInfo.type==="SAME"||x.padInfo.type==="VALID"))y=zg({x:n,filter:s,convInfo:x,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:h});else if(x.strideWidth<=2&&g==="channelsLast"&&P().getBool("WEBGL_EXP_CONV")){let _=f?Gn(f,!0):null,M=new Oc(x,S,_,I,$),B=[[x.padInfo.top,x.padInfo.left],[x.strideHeight,x.strideWidth],[x.dilationHeight,x.dilationWidth],[x.inHeight,x.inWidth]],z=A();y=e.runWebGLProgram(M,z,"float32",B)}else if(P().getBool("WEBGL_CONV_IM2COL"))y=Wg({x:n,filter:s,convInfo:x,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:h});else{let _=f?Gn(f,!1):null,M=new _c(x,S,_,I,$),B=A();y=e.runWebGLProgram(M,B,"float32")}let F=et({inputs:{x:y},backend:e,attrs:{shape:x.outShape}});return C.push(y),C.forEach(_=>e.disposeIntermediateTensorInfo(_)),F}var jL,YL=d(()=>{v();Bg();Rw();Tt();Aw();jt();jL={kernelName:zs,backendName:"webgl",kernelFunc:I9}});function N9(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dilations:c,dimRoundingMode:u,activation:m,leakyreluAlpha:f}=o,h=[],g=c;g==null&&(g=[1,1]),b.assert(k.eitherStridesOrDilationsAreOne(p,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${g}'`);let x=k.computeConv2DInfo(n.shape,s.shape,p,g,l,u,!0),y=P().getBool("WEBGL_PACK_DEPTHWISECONV")&&x.strideWidth<=2&&x.outChannels/x.inChannels===1,C=m?Gn(m,y):null,S=[n,s],I=a!=null,$=i!=null,A=m==="leakyrelu";if(I&&S.push(a),$&&S.push(i),A){let B=e.makeTensorInfo([],"float32",b.createScalarValue(f,"float32"));S.push(B),h.push(B)}let F;y?F=new Lc(x,I,C,$,A):F=new Pc(x,I,C,$,A);let _=[[x.padInfo.top,x.padInfo.left],[x.strideHeight,x.strideWidth],[x.dilationHeight,x.dilationWidth],[x.inHeight,x.inWidth]],M=e.runWebGLProgram(F,S,"float32",_);return h.forEach(B=>e.disposeIntermediateTensorInfo(B)),M}var ZL,QL=d(()=>{v();Fw();_w();Tt();ZL={kernelName:Ws,backendName:"webgl",kernelFunc:N9}});var px,JL=d(()=>{xe();px=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=Et(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}}});function v9(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=b.sizeFromShape(o.shape),[p,l,c,u]=k.prepareAndValidate(o,n),m=et({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),f=et({inputs:{x:o},backend:e,attrs:{shape:[b.sizeFromShape(o.shape)/c,c]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let y=e.readSync(n.dataId),C=e.bufferSync(o),S=PF(y,C,o.dtype,l,a,c,u,o.shape,i);return e.makeTensorInfo(p,o.dtype,S.values)}let h=new px(a,u,[l,c],o.shape),g=e.runWebGLProgram(h,[f,m],f.dtype),x=et({inputs:{x:g},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),x}var t3,e3=d(()=>{v();JL();$t();jt();t3={kernelName:si,backendName:"webgl",kernelFunc:v9}});function k9(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}var lx,r3=d(()=>{xe();lx=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=Et(this.rank),n=k9(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}}});function Gw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,p=b.parseAxisParam(a,n.shape)[0];if(P().get("DEBUG")){let C=e.readSync(s.dataId),S=n.shape[p];for(let I=0;I<C.length;++I){let $=C[I];b.assert($<=S-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${S-1}]`)}}let l=k.segment_util.collectGatherOpShapeInfo(n,s,p,i),c=b.sizeFromShape(s.shape),u=[],m=et({inputs:{x:n},backend:e,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),f=et({inputs:{x:s},backend:e,attrs:{shape:[l.batchSize,c/l.batchSize]}});u.push(m),u.push(f);let h=[l.batchSize,l.outerSize,c/l.batchSize,l.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let C=e.bufferSync(f),S=e.bufferSync(m),I=LF(S,C,h);return u.forEach($=>e.disposeIntermediateTensorInfo($)),e.makeTensorInfo(l.outputShape,I.dtype,I.values)}let g=new lx(m.shape,h),x=e.runWebGLProgram(g,[m,f],m.dtype);u.push(x);let y=et({inputs:{x},backend:e,attrs:{shape:l.outputShape}});return u.forEach(C=>e.disposeIntermediateTensorInfo(C)),y}var o3,zw=d(()=>{v();r3();$t();jt();o3={kernelName:ni,backendName:"webgl",kernelFunc:Gw}});var E9,$9,R9,n3,s3=d(()=>{v();Tt();$t();E9="return float(a > b);",$9=`
  return vec4(greaterThan(a, b));
`,R9=Kt({opSnippet:E9,packedOpSnippet:$9,cpuKernelImpl:MF,dtype:"bool"}),n3={kernelName:ms,backendName:"webgl",kernelFunc:R9}});var A9,D9,F9,a3,i3=d(()=>{v();Tt();$t();A9="return float(a >= b);",D9=`
  return vec4(greaterThanEqual(a, b));
`,F9=Kt({opSnippet:A9,packedOpSnippet:D9,dtype:"bool",cpuKernelImpl:BF}),a3={kernelName:fs,backendName:"webgl",kernelFunc:F9}});function _9(r){let{inputs:t,backend:e}=r,{input:o}=t;return ox(o,!0,e)}var p3,l3=d(()=>{v();Bw();p3={kernelName:ai,backendName:"webgl",kernelFunc:_9}});var O9,P9,c3,u3=d(()=>{v();Tt();O9="return float(!isnan(x) && !isinf(x));",P9=ft({opSnippet:O9,dtype:"bool"}),c3={kernelName:ds,backendName:"webgl",kernelFunc:P9}});var L9,M9,m3,f3=d(()=>{v();Tt();L9="return float(isinf(x));",M9=ft({opSnippet:L9,dtype:"bool"}),m3={kernelName:hs,backendName:"webgl",kernelFunc:M9}});var B9,V9,d3,h3=d(()=>{v();Tt();B9="return float(isnan(x));",V9=ft({opSnippet:B9,dtype:"bool"}),d3={kernelName:gs,backendName:"webgl",kernelFunc:V9}});var G9,z9,W9,g3,x3=d(()=>{v();Tt();$t();G9="return float(a < b);",z9=`
  return vec4(lessThan(a, b));
`,W9=Kt({opSnippet:G9,packedOpSnippet:z9,cpuKernelImpl:VF,dtype:"bool"}),g3={kernelName:xs,backendName:"webgl",kernelFunc:W9}});var U9,H9,q9,y3,b3=d(()=>{v();Tt();$t();U9="return float(a <= b);",H9=`
  return vec4(lessThanEqual(a, b));
`,q9=Kt({opSnippet:U9,packedOpSnippet:H9,cpuKernelImpl:GF,dtype:"bool"}),y3={kernelName:ys,backendName:"webgl",kernelFunc:q9}});function K9(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=zF(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var C3,T3=d(()=>{v();$t();C3={kernelName:li,backendName:"webgl",kernelFunc:K9}});var X9,j9,Y9,w3,S3=d(()=>{v();Tt();$t();X9=uo+`
  return x < 0.0 ? 0./0. : log(x);
`,j9=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,Y9=ft({opSnippet:X9,packedOpSnippet:j9,cpuKernelImpl:WF}),w3={kernelName:"Log",backendName:"webgl",kernelFunc:Y9}});var Z9,Q9,I3,N3=d(()=>{v();Tt();Z9=uo+`
  return log(1.0 + x);
`,Q9=ft({opSnippet:Z9}),I3={kernelName:bs,backendName:"webgl",kernelFunc:Q9}});var J9,tJ,eJ,v3,k3=d(()=>{v();Tt();J9="return float(a >= 1.0 && b >= 1.0);",tJ=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,eJ=Kt({opSnippet:J9,packedOpSnippet:tJ,dtype:"bool"}),v3={kernelName:Cs,backendName:"webgl",kernelFunc:eJ}});var rJ,oJ,E3,$3=d(()=>{v();Tt();rJ="return float(!(x >= 1.0));",oJ=ft({opSnippet:rJ}),E3={kernelName:Ts,backendName:"webgl",kernelFunc:oJ}});var nJ,sJ,aJ,R3,A3=d(()=>{v();Tt();nJ="return float(a >= 1.0 || b >= 1.0);",sJ=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,aJ=Kt({opSnippet:nJ,packedOpSnippet:sJ,dtype:"bool"}),R3={kernelName:ws,backendName:"webgl",kernelFunc:aJ}});var cx,D3=d(()=>{cx=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let p,l=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${l})`:s===1?p=`1.0/(${l})`:p=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}}});var ux,F3=d(()=>{ux=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let p,l=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${l})`:s===1?p=`1.0/(${l})`:p=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}}});var iJ,_3,O3=d(()=>{v();D3();F3();iJ=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o,l=P().getBool("WEBGL_PACK_NORMALIZATION")?new ux(n.shape,s,a,i,p):new cx(n.shape,s,a,i,p);return e.runWebGLProgram(l,[n],n.dtype)},_3={kernelName:"LRN",backendName:"webgl",kernelFunc:iJ}});var mx,P3=d(()=>{mx=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}}});var pJ,L3,M3=d(()=>{v();P3();pJ=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:l,beta:c}=o,u=new mx(n.shape,i,p,l,c);return e.runWebGLProgram(u,[n,s,a],n.dtype)},L3={kernelName:tu,backendName:"webgl",kernelFunc:pJ}});function B3(r,t,e,o){let n=b.sizeFromShape(t),a=b.sizeFromShape(r.shape)/n,i=et({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Rr(i,r.dtype,"max",o),l=et({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),l}var V3=d(()=>{v();ua();jt();});function Ww(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,p=b.parseAxisParam(s,n.shape),l=p,c=k.getAxesPermutation(l,i),u=c!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(u){if(m){let S=e.texData.get(f.dataId).values,I=new Array(i);for(let F=0;F<I.length;F++)I[F]=n.shape[c[F]];let $=ml(S,n.shape,n.dtype,c,I);f=e.makeTensorInfo(I,n.dtype);let A=e.texData.get(f.dataId);A.values=$}else f=ma(n,c,e);l=k.getInnerMostAxes(l.length,i)}k.assertAxesAreInnerMostDims("max",l,i);let[h,g]=k.computeOutAndReduceShapes(f.shape,l),x=h;a&&(x=k.expandShapeToKeepDim(h,p));let y;if(m){let S=e.texData.get(f.dataId).values,I=UF(S,b.sizeFromShape(g),x,n.dtype);y=e.makeTensorInfo(x,n.dtype);let $=e.texData.get(y.dataId);$.values=I}else y=B3(f,g,x,e);return u&&e.disposeIntermediateTensorInfo(f),y}var G3,Uw=d(()=>{v();v();$t();V3();Ac();G3={kernelName:"Max",backendName:"webgl",kernelFunc:Ww}});var lJ,cJ,uJ,z3,W3=d(()=>{v();Bn();Do();Tt();$t();lJ=$c+`
  return max(a, b);
`,cJ=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+sn+`
  return result;
`,uJ=Kt({opSnippet:lJ,packedOpSnippet:cJ,cpuKernelImpl:HF}),z3={kernelName:Ss,backendName:"webgl",kernelFunc:uJ}});function mJ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;rn(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;b.assert(k.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=k.computePool2DInfo(n.shape,s,a,l,i,p);if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))return fe({inputs:{x:n},backend:e});let u=new Fo(c,"max",!1);return e.runWebGLProgram(u,[n],n.dtype)}var U3,H3=d(()=>{v();da();Er();Wr();U3={kernelName:ui,backendName:"webgl",kernelFunc:mJ}});function fJ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:p,dimRoundingMode:l}=o,c=[1,1,1],u=k.computePool3DInfo(n.shape,s,a,c,i,l,p),m=new fa(u,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var q3,K3=d(()=>{v();da();q3={kernelName:mi,backendName:"webgl",kernelFunc:fJ}});var fx,dx,Hw=d(()=>{fx=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,p=a-1-t.padInfo.left,l=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${l} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},dx=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterDepth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=p-1-t.padInfo.front,m=l-1-t.padInfo.top,f=c-1-t.padInfo.left,h=p*l*c-1;this.userCode=`
      const ivec3 pads = ivec3(${u}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${h} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}}});function dJ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:l,dimRoundingMode:c}=o,u=[1,1,1],m=k.computePool3DInfo(a.shape,i,p,u,l,c),f=new fa(m,"max",!0),h=e.runWebGLProgram(f,[a],a.dtype),g=new dx(m),x=e.runWebGLProgram(g,[n,h],a.dtype);return e.disposeIntermediateTensorInfo(h),x}var X3,j3=d(()=>{v();Hw();da();X3={kernelName:ru,backendName:"webgl",kernelFunc:dJ}});function hJ(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;rn([s,a],"maxPoolGrad");let{filterSize:p,strides:l,pad:c,dimRoundingMode:u}=o,m=k.computePool2DInfo(i.shape,p,l,1,c,u),f=!0,h=new Fo(m,"max",f),g=e.runWebGLProgram(h,[i],i.dtype),x=new fx(m),y=e.runWebGLProgram(x,[n,g],i.dtype);return e.disposeIntermediateTensorInfo(g),y}var Y3,Z3=d(()=>{v();Hw();da();Er();Y3={kernelName:eu,backendName:"webgl",kernelFunc:hJ}});function Q3(r,t,e,o){let n=new Fo(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Fo(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var J3=d(()=>{da();});var tM,eM=d(()=>{v();v();J3();tM={kernelName:fi,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let l=[1,1];b.assert(k.eitherStridesOrDilationsAreOne(s,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${l}'`);let c=k.computePool2DInfo(o.shape,n,s,l,a),[u,m]=Q3(o,i,c,p);return[u,m]}}});function rM(r,t,e,o){let n=b.sizeFromShape(t),a=b.sizeFromShape(r.shape)/n,i=et({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Rr(i,"float32","mean",o),l=et({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),l}var oM=d(()=>{v();ua();jt();});var nM,sM=d(()=>{v();oM();Ac();nM={kernelName:di,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,p=b.parseAxisParam(s,o.shape),l=p,c=k.getAxesPermutation(l,i),u=c!=null,m=a.shouldExecuteOnCPU([o]),f=[],h=o;if(u){if(m){let I=a.texData.get(h.dataId).values,$=new Array(i);for(let _=0;_<$.length;_++)$[_]=o.shape[c[_]];let A=ml(I,o.shape,o.dtype,c,$);h=a.makeTensorInfo($,o.dtype);let F=a.texData.get(h.dataId);F.values=A}else h=ma(o,c,a);f.push(h),l=k.getInnerMostAxes(l.length,i)}k.assertAxesAreInnerMostDims("sum",l,i);let[g,x]=k.computeOutAndReduceShapes(h.shape,l),y=g;n&&(y=k.expandShapeToKeepDim(g,p));let C=rM(h,x,y,a);for(let S of f)a.disposeIntermediateTensorInfo(S);return C}}});function gJ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=b.parseAxisParam(s,n.shape),l=p,c=k.getAxesPermutation(l,i),u=n;c!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:c}}),l=k.getInnerMostAxes(l.length,n.shape.length)),k.assertAxesAreInnerMostDims("min",l,i);let[m,f]=k.computeOutAndReduceShapes(u.shape,l),h=b.sizeFromShape(f),g=et({inputs:{x:u},backend:e,attrs:{shape:[-1,h]}}),x=Rr(g,g.dtype,"min",e),y;if(a){let C=k.expandShapeToKeepDim(m,p);y=et({inputs:{x},backend:e,attrs:{shape:C}})}else y=et({inputs:{x},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),c!=null&&e.disposeIntermediateTensorInfo(u),y}var aM,iM=d(()=>{v();ua();jt();Ar();aM={kernelName:"Min",backendName:"webgl",kernelFunc:gJ}});var xJ,yJ,bJ,pM,lM=d(()=>{v();Bn();Do();Tt();$t();xJ=$c+`
  return min(a, b);
`,yJ=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+sn+`
  return result;
`,bJ=Kt({opSnippet:xJ,packedOpSnippet:yJ,cpuKernelImpl:qF}),pM={kernelName:Is,backendName:"webgl",kernelFunc:bJ}});var hx,cM=d(()=>{xe();hx=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=Et(n),a=e.map(c=>c[0]).join(","),i=e.map((c,u)=>c[0]+t[u]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}}});var gx,uM=d(()=>{Ao();xe();gx=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=Et(n),a=e.map(h=>h[0]).join(","),i=e.map((h,g)=>h[0]+t[g]).join(","),p=me("rc",n),l=me("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,u=n===1?"source":`vec2(${l.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let h=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${h}
        result[0] = getChannel(getX(${l.join()}), ${u});
        ${p[n-1]} += 1;
        if(${c}) {
          ${h}
          result[1] = getChannel(getX(${l.join()}), ${u});
        }
      `}else{let h=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${h}
        result[0] = getChannel(getX(${l.join()}), ${u});
        ${p[n-1]} += 1;
        if(${c}) {
          ${h}
          result[1] = getChannel(getX(${l.join()}), ${u});
        }
        rc = outputLoc;
        ${p[n-2]} += 1;
        if(${p[n-2]} < ${this.outputShape[n-2]}) {
          ${h}
          result[2] = getChannel(getX(${l.join()}), ${u});
          ${p[n-1]} += 1;
          if(${c}) {
            ${h}
            result[3] = getChannel(getX(${l.join()}), ${u});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}}});var CJ,mM,fM=d(()=>{v();cM();uM();CJ=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new gx(o.shape,n,s):new hx(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},mM={kernelName:hi,backendName:"webgl",kernelFunc:CJ}});var TJ,wJ,SJ,dM,hM=d(()=>{v();Do();Tt();TJ=`if (b == 0.0) return NAN;
  return mod(a, b);`,wJ=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+sn+`
  return result;
`,SJ=Kt({opSnippet:TJ,packedOpSnippet:wJ}),dM={kernelName:"Mod",backendName:"webgl",kernelFunc:SJ}});var xx,gM=d(()=>{xx=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}}});var IJ,NJ,qw,xM,Kw=d(()=>{v();Tt();IJ=`
if (a == b) {
  return 1.0;
};
return a / b;`,NJ=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,qw=Kt({opSnippet:IJ,packedOpSnippet:NJ,checkOutOfBounds:!0}),xM={kernelName:is,backendName:"webgl",kernelFunc:qw}});var yM,Xw,bM,jw=d(()=>{v();Tt();$t();yM="return a - b;",Xw=Kt({opSnippet:yM,packedOpSnippet:yM,supportsComplex:!0,cpuKernelImpl:u_}),bM={kernelName:"Sub",backendName:"webgl",kernelFunc:Xw}});function Yw(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=b.parseAxisParam([s],n.shape),i=Ww({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=k.expandShapeToKeepDim(i.shape,a),l=et({inputs:{x:i},backend:e,attrs:{shape:p}}),c=Xw({inputs:{a:n,b:l},backend:e}),u=Pw({inputs:{x:c},backend:e}),m=dl({inputs:{x:u},backend:e,attrs:{axis:a,keepDims:!1}}),f=et({inputs:{x:m},backend:e,attrs:{shape:p}}),h=qw({inputs:{a:u,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),h}var CM,Zw=d(()=>{v();Lw();Uw();Kw();jt();jw();lf();CM={kernelName:Wi,backendName:"webgl",kernelFunc:Yw}});function vJ(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,p=i?n:Yw({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),l=p.shape[0],c=p.shape[1],u=new xx(l,c,s),m=[[a]],f=e.runWebGLProgram(u,[p],"int32",m);return i||e.disposeIntermediateTensorInfo(p),f}var TM,wM=d(()=>{v();gM();Zw();TM={kernelName:xi,backendName:"webgl",kernelFunc:vJ}});function $J(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=XF(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return P().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Gr(o.shape,EJ):n=new or(o.shape,kJ),e.runWebGLProgram(n,[o],o.dtype)}var kJ,EJ,SM,IM=d(()=>{v();$t();nr();Ec();kJ=ve+`
  return -x;
`,EJ=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;SM={kernelName:"Neg",backendName:"webgl",kernelFunc:$J}});function AJ(r){k.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o,l=e.readSync(n.dataId),c=e.readSync(s.dataId),{selectedIndices:u}=RJ(l,c,a,i,p);return e.makeTensorInfo([u.length],"int32",new Int32Array(u))}var RJ,NM,vM=d(()=>{v();RJ=Be.nonMaxSuppressionV3Impl;NM={kernelName:yi,backendName:"webgl",kernelFunc:AJ}});function FJ(r){k.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=DJ(c,u,a,i,p,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var DJ,kM,EM=d(()=>{v();DJ=Be.nonMaxSuppressionV4Impl;kM={kernelName:bi,backendName:"webgl",kernelFunc:FJ}});function OJ(r){k.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),m=a,f=i,h=p,g=l,{selectedIndices:x,selectedScores:y}=_J(c,u,m,f,h,g);return[e.makeTensorInfo([x.length],"int32",new Int32Array(x)),e.makeTensorInfo([y.length],"float32",new Float32Array(y))]}var _J,$M,RM=d(()=>{v();_J=Be.nonMaxSuppressionV5Impl;$M={kernelName:Ci,backendName:"webgl",kernelFunc:OJ}});var yx,AM=d(()=>{yx=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}}});var PJ,DM,FM=d(()=>{v();AM();jt();PJ=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,l=b.sizeFromShape(n.shape),c=new yx(l,a,i,p),u=et({inputs:{x:n},backend:e,attrs:{shape:[l]}}),m=e.runWebGLProgram(c,[u],s);e.disposeIntermediateTensorInfo(u);let f=[...n.shape,a],h=et({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),h},DM={kernelName:wi,backendName:"webgl",kernelFunc:PJ}});function df(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=zn({inputs:{input:o},backend:e}),s=df({inputs:{x:n},backend:e}),a=xl({inputs:{input:o},backend:e}),i=df({inputs:{x:a},backend:e}),p=yr({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Wn({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var _M,Qw=d(()=>{v();Vn();Mc();cf();Dc();_M={kernelName:ap,backendName:"webgl",kernelFunc:df}});function OM(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=zn({inputs:{input:o},backend:e}),s=OM({inputs:{x:n},backend:e}),a=xl({inputs:{input:o},backend:e}),i=df({inputs:{x:a},backend:e}),p=yr({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Wn({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var PM,LM=d(()=>{v();Vn();Mc();cf();Dc();Qw();PM={kernelName:Ti,backendName:"webgl",kernelFunc:OM}});function LJ(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return rx({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{b.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let u=rx({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(u),u}),l=Ew({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var MM,BM=d(()=>{v();$w();Mw();MM={kernelName:Si,backendName:"webgl",kernelFunc:LJ}});var bx,VM=d(()=>{xe();bx=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((l,c)=>l[0]+t[c]+l[1]);let n=t.length,s=Et(n),a=e.map(l=>l[0]).join(","),i=e.map((l,c)=>l[0]+t[c]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}}});var Cx,GM=d(()=>{Ao();xe();Cx=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,x)=>g[0]+t[x]+g[1]);let n=t.length,s=Et(n),a=e.map(g=>g[0]).join(","),i=e.map((g,x)=>g[0]+t[x]).join(","),p=me("rc",n),l=me("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,u=n===1?"source":`vec2(${l.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[n-1]} += 1;
       if(${c}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${p[n-2]} += 1;
       if(${p[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${p[n-1]} += 1;
         if(${c}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",h="";for(let g=0,x=n===1?2:4;g<x;g++)h+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${l.join()}), ${u});
        }
      `;h+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${h}
        setOutput(result);
      }
    `}}});var Jw,zM,tS=d(()=>{v();VM();GM();Mc();Jw=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(b.sizeFromShape(n.shape)===0){let l=s.map((c,u)=>c[0]+n.shape[u]+c[1]);return Wn({backend:e,attrs:{shape:l,value:a,dtype:n.dtype}})}let i=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Cx(n.shape,s,a):new bx(n.shape,s,a),p=[[a]];return e.runWebGLProgram(i,[n],n.dtype,p)},zM={kernelName:Ii,backendName:"webgl",kernelFunc:Jw}});var MJ,BJ,VJ,WM,UM=d(()=>{v();Do();Tt();MJ=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,BJ=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+sn+`
  return result;
`,VJ=Kt({opSnippet:MJ,packedOpSnippet:BJ}),WM={kernelName:"Pow",backendName:"webgl",kernelFunc:VJ}});function GJ(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=[],l=b.parseAxisParam(s,n.shape),c=l,u=k.getAxesPermutation(c,i),m=n;u!=null&&(m=ee({inputs:{x:n},backend:e,attrs:{perm:u}}),c=k.getInnerMostAxes(c.length,i),p.push(m)),k.assertAxesAreInnerMostDims("prod",c,i);let f;if(e.shouldExecuteOnCPU([m])){let h=e.texData.get(m.dataId).values,{outVals:g,outShape:x,outDtype:y}=YF(m.shape,m.dtype,h,c);f=e.makeTensorInfo(x,y,g)}else{let[h,g]=k.computeOutAndReduceShapes(m.shape,c),x=b.sizeFromShape(g),y=et({inputs:{x:m},backend:e,attrs:{shape:[-1,x]}}),C=qs(n.dtype),S=Rr(y,C,"prod",e);f=et({inputs:{x:S},backend:e,attrs:{shape:h}}),p.push(y),p.push(S)}if(a){p.push(f);let h=k.expandShapeToKeepDim(f.shape,l);f=et({inputs:{x:f},backend:e,attrs:{shape:h}})}return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),f}var HM,qM=d(()=>{v();ua();$t();jt();Ar();HM={kernelName:ki,backendName:"webgl",kernelFunc:GJ}});function zJ(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(y=>e.readSync(y.dataId)),l=n.map(y=>y.shape),c=e.readSync(s.dataId),u=e.readSync(a.dataId),[m,f,h]=ZF(p,l,c,s.shape,s.dtype,u,a.shape,i),g=m.map(y=>e.makeTensorInfo([y.length],"int32",y)),x=e.makeTensorInfo(h,s.dtype,f);return g.concat([x])}var KM,XM=d(()=>{v();$t();KM={kernelName:Ei,backendName:"webgl",kernelFunc:zJ}});function WJ(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(a.dataId),m=i.map(x=>e.readSync(x.dataId)),f=i.map(x=>x.shape),[h,g]=QF(l,n.shape,c,s.shape,s.dtype,u,a.shape,m,f,p);return e.makeTensorInfo(h,s.dtype,g)}var jM,YM=d(()=>{v();$t();jM={kernelName:$i,backendName:"webgl",kernelFunc:WJ}});var eS,ZM,rS=d(()=>{v();$t();eS=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=JF(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},ZM={kernelName:Ri,backendName:"webgl",kernelFunc:eS}});var UJ,HJ,QM,JM=d(()=>{v();Tt();UJ="return 1.0 / x;",HJ=ft({opSnippet:UJ}),QM={kernelName:ks,backendName:"webgl",kernelFunc:HJ}});var qJ,KJ,XJ,tB,eB=d(()=>{v();Tt();nr();qJ=ve+`
  return (x < 0.0) ? 0.0 : x;
`,KJ=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,XJ=ft({opSnippet:qJ,packedOpSnippet:KJ}),tB={kernelName:Es,backendName:"webgl",kernelFunc:XJ}});var jJ,YJ,ZJ,rB,oB=d(()=>{v();Tt();nr();jJ=ve+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,YJ=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,ZJ=ft({opSnippet:jJ,packedOpSnippet:YJ}),rB={kernelName:$s,backendName:"webgl",kernelFunc:ZJ}});var Tx,nB=d(()=>{Tx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/u[0]},
          ${c[1]/u[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}}});var wx,sB=d(()=>{wx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/u[0]},
          ${c[1]/u[1]},
          ${c[1]/u[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}}});function QJ(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,l]=i,c=P().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new wx(n.shape,p,l,s,a):new Tx(n.shape,p,l,s,a);return e.runWebGLProgram(c,[n],"float32")}var aB,iB=d(()=>{v();nB();sB();aB={kernelName:_i,backendName:"webgl",kernelFunc:QJ}});var Sx,pB=d(()=>{Sx=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/l[0],u=p[1]/l[1],m=1/c,f=1/u,h=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${u});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${h});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}}});function JJ(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Sx(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var lB,cB=d(()=>{v();pB();lB={kernelName:nu,backendName:"webgl",kernelFunc:JJ}});var Ix,uB=d(()=>{Ix=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/u[0]},
          ${c[1]/u[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}}});var Nx,mB=d(()=>{Nx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/u[0]},
          ${c[1]/u[1]},
          ${c[1]/u[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}}});function ttt(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,l]=i,c=P().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Nx(n.shape,p,l,s,a):new Ix(n.shape,p,l,s,a);return e.runWebGLProgram(c,[n],n.dtype)}var fB,dB=d(()=>{v();uB();mB();fB={kernelName:Fi,backendName:"webgl",kernelFunc:ttt}});var vx,hB=d(()=>{vx=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/l[0],u=p[1]/l[1],m=1/c,f=1/u,h=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${u});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${h});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}}});function ett(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new vx(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var gB,xB=d(()=>{v();hB();gB={kernelName:ou,backendName:"webgl",kernelFunc:ett}});var kx,yB=d(()=>{xe();kx=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,p)=>n(p)).join(","),a=Et(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}}});var Ex,bB=d(()=>{Ao();xe();Ex=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=me("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=Et(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(n.slice())};
          if(${s}){
            result.g = ${l(n.slice())};
          }
          if(${a}) {
            result.b = ${c(n.slice())};
            if(${s}) {
              result.a = ${u(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(h){return m(h)}function l(h){return h[o-1]="("+h[o-1]+" + 1)",m(h)}function c(h){return h[o-2]="("+h[o-2]+" + 1)",m(h)}function u(h){return h[o-1]="("+h[o-1]+" + 1)",h[o-2]="("+h[o-2]+" + 1)",m(h)}function m(h){let g=t.map((C,S)=>f(S,h)),x=g.join(","),y=g.slice(-2).join(",");return`getChannel(getX(${x}), vec2(${y}))`}function f(h,g){return e.indexOf(h)!==-1&&t[h]!==1?`${t[h]} - ${g[h]} - 1`:`${g[h]}`}}}});function rtt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=b.parseAxisParam(s,n.shape);if(a===0)return fe({inputs:{x:n},backend:e});let p=P().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ex(n.shape,i):new kx(n.shape,i);return e.runWebGLProgram(p,[n],n.dtype)}var CB,TB=d(()=>{v();yB();bB();Wr();CB={kernelName:Oi,backendName:"webgl",kernelFunc:rtt}});var $x,wB=d(()=>{$x=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}}});var SB,IB=d(()=>{v();v();wB();SB={kernelName:ip,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=new $x(o.shape,s),[l,c]=k.getImageCenter(a,o.shape[1],o.shape[2]),u=[[l,c,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(p,[o],o.dtype,u)}}});var ott,ntt,NB,vB=d(()=>{v();Tt();ott=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,ntt=ft({opSnippet:ott}),NB={kernelName:Rs,backendName:"webgl",kernelFunc:ntt}});var stt,att,kB,EB=d(()=>{v();Tt();$t();stt="return inversesqrt(x);",att=ft({opSnippet:stt,cpuKernelImpl:t_}),kB={kernelName:As,backendName:"webgl",kernelFunc:att}});var Vc,oS=d(()=>{xe();Vc=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let p=Et(s.length),l=Et(a.length),c="";o===1?c="i":o===2&&(c="i, j");let u=`getIndices(${c})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,h=e>1?"strides[j]":"strides";this.userCode=`
        ${p} strides = ${p}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${u});
              flattenedIndex += index * ${h};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}}});function itt(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:l,strides:c,outputSize:u}=k.calculateShapes(s,n,a),m=[u/l,l];if(u===0)return e.makeTensorInfo(a,n.dtype);let f=et({inputs:{x:n},backend:e,attrs:{shape:[p,i]}}),h=et({inputs:{x:s},backend:e,attrs:{shape:[p,l]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),x=new Vc(p,i,f.shape.length,h.shape.length,c,m),y=e.runWebGLProgram(x,[h,f,g],h.dtype),C=et({inputs:{x:y},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(y),e.disposeIntermediateTensorInfo(g),C}var $B,RB=d(()=>{v();oS();jt();$B={kernelName:Pi,backendName:"webgl",kernelFunc:itt}});var Rx,AB=d(()=>{v();Rx=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=P().getNumber("WEBGL_VERSION")===2?s:a,p=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}}});function ptt(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new Rx(n.shape[0],n.shape[1],s.shape[1],a),p=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",p)}var DB,FB=d(()=>{v();AB();DB={kernelName:Li,backendName:"webgl",kernelFunc:ptt}});var Ax,_B=d(()=>{xe();Ax=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],l=[];for(let c=0;c<e.length;c++)l.push(`${i[c]}`),c<t&&p.push(`${i[c]}`);n=p.join(),s=l.join()}let a=Et(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}}});function ltt(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new Ax(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],de(n.dtype,s.dtype))}var OB,PB=d(()=>{v();_B();OB={kernelName:Mi,backendName:"webgl",kernelFunc:ltt}});var ctt,utt,LB,MB=d(()=>{v();Tt();ctt=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${k.SELU_SCALEALPHA};
  float scale = ${k.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,utt=ft({opSnippet:ctt}),LB={kernelName:Ds,backendName:"webgl",kernelFunc:utt}});var mtt,ftt,dtt,BB,VB=d(()=>{v();Tt();$t();mtt=uo+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,ftt=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,dtt=ft({opSnippet:mtt,packedOpSnippet:ftt,cpuKernelImpl:r_}),BB={kernelName:Os,backendName:"webgl",kernelFunc:dtt}});var htt,gtt,GB,zB=d(()=>{v();Tt();htt=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,gtt=ft({opSnippet:htt}),GB={kernelName:_s,backendName:"webgl",kernelFunc:gtt}});var xtt,ytt,WB,UB=d(()=>{v();Tt();xtt=uo+`
  return sin(x);
`,ytt=ft({opSnippet:xtt}),WB={kernelName:"Sin",backendName:"webgl",kernelFunc:ytt}});var btt,Ctt,HB,qB=d(()=>{v();Tt();btt=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,Ctt=ft({opSnippet:btt}),HB={kernelName:Fs,backendName:"webgl",kernelFunc:Ctt}});var Ttt,wtt,KB,XB=d(()=>{v();Tt();Ttt=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,wtt=ft({opSnippet:Ttt}),KB={kernelName:Ps,backendName:"webgl",kernelFunc:wtt}});var Stt,jB,YB=d(()=>{v();tS();jt();Ar();Stt=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;b.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((y,C)=>y*C),p=[[0,0]];p.push(...a);for(let y=1+s.length;y<n.shape.length;++y)p.push([0,0]);let l=[],c=Jw({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),u=k.getReshaped(c.shape,s,i,!1),m=k.getPermuted(u.length,s.length,!1),f=k.getReshapedPermuted(c.shape,s,i,!1),h=et({inputs:{x:c},backend:e,attrs:{shape:u}}),g=ee({inputs:{x:h},backend:e,attrs:{perm:m}}),x=et({inputs:{x:g},backend:e,attrs:{shape:f}});return l.push(c),l.push(h),l.push(g),l.forEach(y=>e.disposeIntermediateTensorInfo(y)),x},jB={kernelName:Gi,backendName:"webgl",kernelFunc:Stt}});function Itt(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),p=e.readSync(n.dataId),l=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[u,m,f,h,g]=n_(i,o.shape,o.dtype,p,n.dtype,l,c);return[e.makeTensorInfo(m,o.dtype,u),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([h.length],"bool",new Uint8Array(h.map(x=>Number(x)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var ZB,QB=d(()=>{v();$t();ZB={kernelName:Ui,backendName:"webgl",kernelFunc:Itt}});function Ntt(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),p=Array.from(e.readSync(s.dataId)),[l,c,u]=s_(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,l),e.makeTensorInfo([u.length],s.dtype,new Int32Array(u))]}var JB,tV=d(()=>{v();$t();JB={kernelName:Hi,backendName:"webgl",kernelFunc:Ntt}});function vtt(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[l,c]=cg(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,l)}var eV,rV=d(()=>{v();$t();eV={kernelName:qi,backendName:"webgl",kernelFunc:vtt}});function ktt(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[l,c]=cg(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,l)}var oV,nV=d(()=>{v();$t();oV={kernelName:Ki,backendName:"webgl",kernelFunc:ktt}});function Ett(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:l,sliceSize:c,strides:u,outputSize:m}=k.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let y=e.bufferSync(n),C=e.bufferSync(s),S=b.decodeString(e.readSync(a.dataId)[0]),I=e_(y,C,i,m,c,l,p,u,S,f);return e.makeTensorInfo(i,I.dtype,I.values)}let h=new Vc(l,p,n.shape.length,s.shape.length,u,[m,1],f),g=e.runWebGLProgram(h,[s,n,a],s.dtype),x=et({inputs:{x:g},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(g),x}var sV,aV=d(()=>{v();$t();oS();jt();sV={kernelName:Xi,backendName:"webgl",kernelFunc:Ett}});function $tt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=b.parseAxisParam(a,n.shape)[0],p=k.prepareSplitSize(n,s,i),l=n.shape.length,c=new Array(l).fill(0),u=n.shape.slice();return p.map(m=>{let f=[...u];f[i]=m;let h=_o({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[i]+=m,h})}var iV,pV=d(()=>{v();gl();iV={kernelName:zi,backendName:"webgl",kernelFunc:$tt}});var lV,Rtt,cV,uV=d(()=>{v();Tt();$t();lV="return sqrt(x);",Rtt=ft({opSnippet:lV,packedOpSnippet:lV,cpuKernelImpl:a_}),cV={kernelName:Ls,backendName:"webgl",kernelFunc:Rtt}});var Att,Dtt,mV,fV=d(()=>{v();Tt();Att="return x * x;",Dtt=ft({opSnippet:Att}),mV={kernelName:su,backendName:"webgl",kernelFunc:Dtt}});var dV,Ftt,hV,gV=d(()=>{v();Tt();dV="return (a - b) * (a - b);",Ftt=Kt({opSnippet:dV,packedOpSnippet:dV}),hV={kernelName:Ms,backendName:"webgl",kernelFunc:Ftt}});function _tt({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=ve+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new or(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var xV,yV=d(()=>{v();nr();xV={kernelName:Vs,backendName:"webgl",kernelFunc:_tt}});var Dx,bV=d(()=>{xe();Dx=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=Et(o.length),a=Et(o.length),i="";if(n===1)i="coords * strides + begin";else{let p=0;i=o.map((l,c)=>(p++,o.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${p-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}}});function Ott(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:l,ellipsisMask:c,newAxisMask:u,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:h,isIdentity:g,sliceDim0:x,isSimpleSlice:y,begin:C,end:S,strides:I}=$e.sliceInfo(n.shape,s,a,i,p,l,c,u,m),$;if(g)$=et({inputs:{x:n},backend:e,attrs:{shape:h}});else if(x||y){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let F=$e.computeOutShape(C,S,I),_=_o({inputs:{x:n},backend:e,attrs:{begin:C,size:F}});$=et({inputs:{x:_},backend:e,attrs:{shape:h}}),e.disposeIntermediateTensorInfo(_)}else if(e.shouldExecuteOnCPU([n])){let _=e.readSync(n.dataId),M=ct(n.shape,n.dtype,_),B=i_(f,M,I,C);$=e.makeTensorInfo(h,n.dtype,B.values)}else{let _=new Dx(C,I,f);$=e.runWebGLProgram(_,[n],n.dtype)}let A=et({inputs:{x:$},backend:e,attrs:{shape:h}});return e.disposeIntermediateTensorInfo($),A}var CV,TV=d(()=>{v();$t();bV();jt();gl();CV={kernelName:ji,backendName:"webgl",kernelFunc:Ott}});function Ptt(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:l}=o,{data:c,dataSplits:u}=t,m=e.readSync(c.dataId),f=e.readSync(u.dataId),[h,g]=p_(m,f,n,s,a,i,p,l);return[e.makeTensorInfo([h.length],"string",h),e.makeTensorInfo(u.shape,"int32",g)]}var wV,SV=d(()=>{v();$t();wV={kernelName:Yi,backendName:"webgl",kernelFunc:Ptt}});function Ltt(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[l,c,u]=l_(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(u))]}var IV,NV=d(()=>{v();$t();IV={kernelName:Zi,backendName:"webgl",kernelFunc:Ltt}});function Mtt(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=c_(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var vV,kV=d(()=>{v();$t();vV={kernelName:Qi,backendName:"webgl",kernelFunc:Mtt}});var Btt,Vtt,EV,$V=d(()=>{v();Tt();Btt="return tan(x);",Vtt=ft({opSnippet:Btt}),EV={kernelName:"Tan",backendName:"webgl",kernelFunc:Vtt}});var Gtt,ztt,RV,AV=d(()=>{v();Tt();Gtt=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,ztt=ft({opSnippet:Gtt}),RV={kernelName:Bs,backendName:"webgl",kernelFunc:ztt}});function Wtt(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}var Fx,DV=d(()=>{xe();Fx=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=Et(this.rank),s=Wtt(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}}});function nS(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let p=e.readSync(n.dataId),l=n.dtype==="string"?p.map(m=>b.decodeString(m)):p,c=ct(n.shape,n.dtype,l),u=m_(c,s);return e.makeTensorInfo(u.shape,u.dtype,u.values)}let a=new Fx(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var FV,sS=d(()=>{v();$t();DV();FV={kernelName:dn,backendName:"webgl",kernelFunc:nS}});var _x,Ox,_V=d(()=>{_x=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Ox=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}}});function bl(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function OV(r){let t=1;for(;t<r;)t*=2;return t}function Utt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=P().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=P().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),l=n.shape,c=l[l.length-1];if(e.shouldExecuteOnCPU([n])||c<i||s>p){let B=e.readSync(n.dataId),[z,W]=f_(B,l,n.dtype,s,a);return[e.makeTensorInfo(z.shape,z.dtype,z.values),e.makeTensorInfo(W.shape,W.dtype,W.values)]}if(s===0)return l[l.length-1]=0,[e.makeTensorInfo(l,n.dtype,[]),e.makeTensorInfo(l,"int32",[])];if(c===1)return[n,Wn({attrs:{shape:l,dtype:"int32",value:0},backend:e})];let u=e.texData.get(n.dataId),m=u!==null&&u.isPacked,f=m?e.unpackTensor(n):n,g=b.sizeFromShape(l)/c,x=et({inputs:{x:f},attrs:{shape:[g,c]},backend:e});m&&bl(e,f);let y=OV(s),C=OV(c),S=null,I=()=>S===null?[x,x]:[x,S],$=(B,z,W)=>{let H=I(),K=new _x(W),Q=[[c],[S===null?1:0],[Number.NEGATIVE_INFINITY],[B],[z]],J=S;S=e.runWebGLProgram(K,H,"int32",Q),bl(e,J)};for(let B=1;B<y;B*=2){let z=B*2;for(let W=B;W>=1;W/=2)$(z,W,[g,C])}for(let B=C;B>y;B/=2){let z=I(),W=new Ox([g,B/2]),K=[[c],[S===null?1:0],[y]],q=S;S=e.runWebGLProgram(W,z,"int32",K),bl(e,q);let Q=y/2,J=Q*2;for(let Y=Q;Y>=1;Y/=2)$(J,Y,S.shape)}let A=S;S=_o({inputs:{x:S},backend:e,attrs:{begin:0,size:[g,s]}}),bl(e,A);let F=Gw({inputs:{x,indices:S},backend:e,attrs:{axis:1,batchDims:1}});bl(e,x);let _=l.slice(0,-1);_.push(s),A=S,S=et({inputs:{x:S},attrs:{shape:_},backend:e}),bl(e,A);let M=F;return F=et({inputs:{x:F},attrs:{shape:_},backend:e}),bl(e,M),[F,S]}var PV,LV=d(()=>{v();$t();_V();Mc();zw();jt();gl();PV={kernelName:ep,backendName:"webgl",kernelFunc:Utt}});var Px,MV=d(()=>{Px=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,p;switch(n){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}}});function Htt(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:l}=o,[c,u,m,f]=n.shape,[h,g]=l??[u,m],x=[c,h,g,f],y=new Px(u,m,a,i,p,x);return e.runWebGLProgram(y,[n,s],"float32")}var BV,VV=d(()=>{v();MV();BV={kernelName:rp,backendName:"webgl",kernelFunc:Htt}});function qtt(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;rn(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:p,indices:l}=d_(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var GV,zV=d(()=>{v();$t();Er();GV={kernelName:op,backendName:"webgl",kernelFunc:qtt}});function Ktt(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,p=n.shape[s],l=new Array(i-1),c=0;for(let g=0;g<i;g++)g!==s&&(l[c++]=a.shape[g]);let u=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let h=new Array(p);for(let g=0;g<h.length;g++){m[s]=g;let x=_o({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),y=et({inputs:{x},backend:e,attrs:{shape:l}});h[g]=y,u.push(x)}return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var WV,UV=d(()=>{v();jt();gl();WV={kernelName:np,backendName:"webgl",kernelFunc:Ktt}});var Lx,HV=d(()=>{Lx=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let p="0.0",l="sumValue",c=Math.floor(o/4)*4,u=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let h="";s%o>0&&(h=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${h}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${u===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${u===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${u===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${l});
      }
    `}}});function Xtt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,p=[],l=0,c=k.getAxesPermutation([l],i),u=n;c!=null&&(u=ee({inputs:{x:n},backend:e,attrs:{perm:c}}),p.push(u),l=k.getInnerMostAxes(1,i)[0]);let m=k.segment_util.computeOutShape(u.shape,l,a),f=b.sizeFromShape([u.shape[l]]),h=et({inputs:{x:u},backend:e,attrs:{shape:[-1,f]}});p.push(h);let g=qs(n.dtype),x=(I,$,A,F,_)=>{let M=I.shape[0],B=I.shape[1],z=k.segment_util.segOpComputeOptimalWindowSize(B,_),W={windowSize:z,inSize:B,batchSize:M,numSegments:_},H=new Lx(W,$),K=e.compileAndRun(H,[I,A],F);if(p.push(K),K.shape[1]===_)return K;let q=eS({backend:e,attrs:{start:0,stop:_,step:1,dtype:"float32"}}),Q=nS({inputs:{x:q},backend:e,attrs:{reps:[B/z]}});return p.push(q),p.push(Q),x(K,$,Q,F,_)},y=x(h,"unsortedSegmentSum",s,g,a),C=et({inputs:{x:y},backend:e,attrs:{shape:m}}),S=C;if(c!=null){p.push(C);let I=k.getUndoAxesPermutation(c);S=ee({inputs:{x:S},backend:e,attrs:{perm:I}})}return p.forEach(I=>e.disposeIntermediateTensorInfo(I)),S}var qV,KV=d(()=>{v();HV();rS();jt();sS();Ar();qV={kernelName:sp,backendName:"webgl",kernelFunc:Xtt}});var jtt,XV=d(()=>{v();tO();oO();sO();iO();cO();dO();gO();yO();IO();vO();EO();RO();DO();_O();PO();MO();VO();zO();UO();qO();YO();eP();oP();sP();uP();dP();yP();Vn();wP();$w();RP();DP();_P();PP();MP();VP();zP();UP();KP();ZP();JP();eL();nL();aL();pL();cL();fL();gL();yL();CL();wL();IL();vL();Lw();Mw();AL();_L();Mc();BL();zL();UL();XL();YL();QL();e3();zw();s3();i3();Wr();l3();cf();u3();f3();h3();dw();x3();b3();T3();S3();N3();k3();$3();A3();O3();M3();Uw();W3();H3();K3();j3();Z3();eM();sM();iM();lM();fM();hM();wM();hg();IM();vM();EM();RM();vw();FM();LM();BM();tS();UM();xw();qM();XM();YM();rS();Dc();Kw();JM();eB();oB();jt();iB();cB();dB();xB();TB();IB();vB();EB();RB();FB();PB();MB();VB();zB();UB();qB();gl();Zw();XB();YB();QB();tV();rV();nV();aV();pV();uV();fV();gV();yV();TV();SV();NV();kV();jw();lf();$V();AV();sS();LV();VV();Ar();zV();UV();KV();Qw();jtt=[J_,rO,nO,aO,lO,fO,hO,xO,SO,NO,kO,$O,AO,FO,OO,LO,BO,GO,WO,HO,jO,tP,rP,nP,cP,fP,xP,L_,TP,kP,$P,AP,FP,OP,LP,BP,GP,WP,qP,YP,QP,tL,oL,sL,iL,lL,mL,hL,xL,bL,TL,SL,NL,kL,EL,RL,FL,PL,ML,GL,WL,KL,jL,ZL,t3,o3,n3,a3,P_,p3,NP,c3,m3,d3,M_,g3,y3,C3,w3,I3,v3,E3,R3,_3,L3,G3,z3,U3,q3,X3,Y3,tM,nM,aM,pM,mM,dM,TM,G_,SM,NM,kM,$M,aP,DM,PM,MM,zM,WM,B_,HM,KM,jM,ZM,iP,xM,QM,tB,rB,U_,aB,lB,fB,gB,CB,SB,NB,kB,$B,DB,OB,LB,BB,GB,WB,HB,JO,CM,KB,jB,ZB,JB,eV,oV,sV,iV,cV,mV,hV,xV,CV,wV,IV,vV,bM,Z_,EV,RV,FV,PV,BV,Q_,GV,WV,qV,_M];for(let r of jtt)Ll(r)});var jV=d(()=>{O_();XV();});var Ytt,hf,YV=d(()=>{v();ht();Ytt=Be.whereImpl,hf=class r extends Oo{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new jn(this,vo())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,P().get("IS_NODE")&&k.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(a=>b.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return k.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>b.decodeString(n));return ct(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return ct(t.shape,t.dtype,e)}makeOutput(t,e,o){return vo().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=b.now();return t(),{kernelMs:b.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){Z([t],"where");let e=this.readSync(t.dataId);return Ytt(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};hf.nextDataId=0});var ZV=d(()=>{v();YV();Pm("cpu",()=>new hf,1)});var aS,QV,iS=d(()=>{v();Ut();aS=Ct("Elu",r=>r>=0?r:Math.exp(r)-1),QV={kernelName:"Elu",backendName:"cpu",kernelFunc:aS}});function pS(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;Z([n],"leakyRelu");let a=b.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,p=b.getTypedArrayFromDType("float32",a);for(let l=0;l<i.length;l++)p[l]=i[l]<0?s*i[l]:i[l];return e.makeTensorInfo(n.shape,"float32",p)}var JV,lS=d(()=>{v();ht();JV={kernelName:pi,backendName:"cpu",kernelFunc:pS}});function cS(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;Z([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,p]=Ztt(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(p,"float32",i)}var Ztt,tG,uS=d(()=>{v();ht();Ne();Ztt=Ot((r,t)=>r<0?t*r:r);tG={kernelName:vi,backendName:"cpu",kernelFunc:cS}});var mS,eG,fS=d(()=>{v();Ut();mS=Ct(Es,r=>Math.max(0,r)),eG={kernelName:Es,backendName:"cpu",kernelFunc:mS}});var dS,rG,hS=d(()=>{v();Ut();dS=Ct($s,r=>Math.min(Math.max(0,r),6)),rG={kernelName:$s,backendName:"cpu",kernelFunc:dS}});function Cl(r,t,e,o,n){if(e==="linear")return Qe({inputs:{x:t},backend:r});if(e==="relu")return mS({inputs:{x:t},backend:r});if(e==="elu")return aS({inputs:{x:t},backend:r});if(e==="relu6")return dS({inputs:{x:t},backend:r});if(e==="prelu")return cS({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return pS({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return qT({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}var Mx=d(()=>{iS();on();lS();uS();fS();hS();Zh();});function Dt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=b.sizeFromShape(n.shape),i=b.inferFromImplicitShape(s,a),p=b.sizeFromShape(i);b.assert(a===p,()=>`The new shape (${i}) has ${p} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let l=e.data.get(n.dataId);if(l.complexTensorInfos!=null){let c=l.complexTensorInfos.real,u=l.complexTensorInfos.imag;c.shape=i,u.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var oG,We=d(()=>{v();oG={kernelName:Di,backendName:"cpu",kernelFunc:Dt}});function gS(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;Z([n,s],"matMul");let p=n.shape.length,l=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],u=i?s.shape[l-1]:s.shape[l-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[l-2]:s.shape[l-1],h=n.shape.slice(0,-2),g=s.shape.slice(0,-2),x=b.sizeFromShape(h),y=b.sizeFromShape(g),S=wo.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);b.assert(c===u,()=>`Error in matMul: inner shapes (${c}) and (${u}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let I=a?[x,c,m]:[x,m,c],$=i?[y,f,u]:[y,u,f],A=Dt({inputs:{x:n},backend:e,attrs:{shape:I}}),F=Dt({inputs:{x:s},backend:e,attrs:{shape:$}}),_=a?A.shape[1]:A.shape[2],M=a?A.shape[2]:A.shape[1],B=i?F.shape[1]:F.shape[2],z=Math.max(x,y),W=e.data.get(A.dataId).values,H=e.data.get(F.dataId).values,K=b.computeStrides(A.shape),q=b.computeStrides(F.shape),[Q,J,Y]=a?[K[0],1,K[1]]:[K[0],K[1],1],[tt,ot,nt]=i?[1,q[1],q[0]]:[q[1],1,q[0]],it=M*B,st=ct([z,M,B],A.dtype),lt=st.values,at=e.blockSize;for(let mt=0;mt<z;mt++)for(let xt=0;xt<M;xt+=at)for(let St=0;St<B;St+=at)for(let Nt=0;Nt<_;Nt+=at){let _t=Math.min(xt+at,M),Bt=Math.min(St+at,B),Zt=Math.min(Nt+at,_);for(let re=xt;re<_t;re++)for(let ie=St;ie<Bt;ie++){let ue=0;for(let Qt=Nt;Qt<Zt;Qt++){let ye=Math.min(mt,x-1)*Q,Te=Math.min(mt,y-1)*nt,pn=W[ye+re*J+Qt*Y],Ue=H[Qt*tt+ie*ot+Te];ue+=pn*Ue}lt[mt*it+(re*B+ie)]+=ue}}return e.disposeIntermediateTensorInfo(A),e.disposeIntermediateTensorInfo(F),e.makeTensorInfo(S,st.dtype,st.values)}var nG,xS=d(()=>{v();ht();We();nG={kernelName:ka,backendName:"cpu",kernelFunc:gS}});function Qtt(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:l,activation:c,leakyreluAlpha:u}=o,m,f,h,g=[];m=gS({inputs:{a:n,b:s},attrs:{transposeA:p,transposeB:l},backend:e}),a&&(f=nn({inputs:{a:m,b:a},backend:e}),g.push(m),m=f),c&&(h=Cl(e,m,c,i,u),g.push(m),m=h);for(let y of g)e.disposeIntermediateTensorInfo(y);return m}var sG,aG=d(()=>{v();Mx();ll();xS();sG={kernelName:Gs,backendName:"cpu",kernelFunc:Qtt}});var Jtt,iG,pG=d(()=>{v();Ut();Jtt=Ct(Zn,r=>Math.acos(r)),iG={kernelName:Zn,backendName:"cpu",kernelFunc:Jtt}});var tet,lG,cG=d(()=>{v();Ut();tet=Ct(Qn,r=>Math.acosh(r)),lG={kernelName:Qn,backendName:"cpu",kernelFunc:tet}});function eet(r){let{inputs:t,backend:e}=r,o=t;Z(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=ct(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let p=n[i];for(let l=0;l<a.length;l++)a[l]+=p[l]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var uG,mG=d(()=>{v();ht();uG={kernelName:wa,backendName:"cpu",kernelFunc:eet}});function ret(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;Z(n,"all");let i=b.parseAxisParam(s,n.shape),p=i,l=k.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=ae({inputs:{x:n},backend:e,attrs:{perm:l}}),p=k.getInnerMostAxes(p.length,n.shape.length)),k.assertAxesAreInnerMostDims("all",p,c.shape.length);let[u,m]=k.computeOutAndReduceShapes(c.shape,p),f=b.sizeFromShape(m),h=b.makeZerosTypedArray(b.sizeFromShape(u),c.dtype),g=e.data.get(c.dataId).values;for(let y=0;y<h.length;++y){let C=y*f,S=g[C];for(let I=0;I<f;++I){let $=g[C+I];S=S&&$}h[y]=S}l!=null&&e.disposeIntermediateTensorInfo(c);let x=e.makeTensorInfo(u,c.dtype,h);if(a){let y=k.expandShapeToKeepDim(u,i),C=Dt({inputs:{x},backend:e,attrs:{shape:y}});return e.disposeIntermediateTensorInfo(x),C}return x}var fG,dG=d(()=>{v();ht();We();$r();fG={kernelName:"All",backendName:"cpu",kernelFunc:ret}});function oet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;Z(n,"any");let i=b.parseAxisParam(s,n.shape),p=i,l=k.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=ae({inputs:{x:n},backend:e,attrs:{perm:l}}),p=k.getInnerMostAxes(p.length,n.shape.length)),k.assertAxesAreInnerMostDims("any",p,c.shape.length);let[u,m]=k.computeOutAndReduceShapes(c.shape,p),f=b.sizeFromShape(m),h=b.makeZerosTypedArray(b.sizeFromShape(u),c.dtype),g=e.data.get(c.dataId).values;for(let y=0;y<h.length;++y){let C=y*f,S=g[C];for(let I=0;I<f;++I){let $=g[C+I];S=S||$}h[y]=S}l!=null&&e.disposeIntermediateTensorInfo(c);let x=e.makeTensorInfo(u,c.dtype,h);if(a){let y=k.expandShapeToKeepDim(u,i),C=Dt({inputs:{x},backend:e,attrs:{shape:y}});return e.disposeIntermediateTensorInfo(x),C}return x}var hG,gG=d(()=>{v();ht();We();$r();hG={kernelName:"Any",backendName:"cpu",kernelFunc:oet}});function net(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;Z(n,"argMax");let a=b.parseAxisParam(s,n.shape),i=k.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=ae({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=k.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],k.assertAxesAreInnerMostDims("argMax",a,p.shape.length);let[c,u]=k.computeOutAndReduceShapes(p.shape,a),m=b.sizeFromShape(c),f=b.makeZerosTypedArray(m,"int32"),h=b.sizeFromShape(u),g=e.data.get(p.dataId).values;for(let x=0;x<f.length;++x){let y=x*h,C=g[y],S=0;for(let I=0;I<h;++I){let $=g[y+I];$>C&&(C=$,S=I)}f[x]=S}return l.forEach(x=>e.disposeIntermediateTensorInfo(x)),e.makeTensorInfo(c,"int32",f)}var xG,yG=d(()=>{v();ht();$r();xG={kernelName:Sa,backendName:"cpu",kernelFunc:net}});function set(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;Z(n,"argMin");let a=b.parseAxisParam(s,n.shape),i=k.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=ae({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=k.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],k.assertAxesAreInnerMostDims("argMin",a,p.shape.length);let[c,u]=k.computeOutAndReduceShapes(p.shape,a),m=b.sizeFromShape(c),f=b.makeZerosTypedArray(m,"int32"),h=b.sizeFromShape(u),g=e.data.get(p.dataId).values;for(let x=0;x<f.length;++x){let y=x*h,C=g[y],S=0;for(let I=0;I<h;++I){let $=g[y+I];$<C&&(C=$,S=I)}f[x]=S}return l.forEach(x=>e.disposeIntermediateTensorInfo(x)),e.makeTensorInfo(c,"int32",f)}var bG,CG=d(()=>{v();ht();$r();bG={kernelName:Ia,backendName:"cpu",kernelFunc:set}});var aet,TG,wG=d(()=>{v();Ut();aet=Ct(Jn,r=>Math.asin(r)),TG={kernelName:Jn,backendName:"cpu",kernelFunc:aet}});var iet,SG,IG=d(()=>{v();Ut();iet=Ct(ts,r=>Math.asinh(r)),SG={kernelName:ts,backendName:"cpu",kernelFunc:iet}});var pet,NG,vG=d(()=>{v();Ut();pet=Ct(es,r=>Math.atan(r)),NG={kernelName:es,backendName:"cpu",kernelFunc:pet}});var cet,uet,kG,EG=d(()=>{v();Ne();_e();cet=Ot((r,t)=>Math.atan2(r,t)),uet=zt(os,cet),kG={kernelName:os,backendName:"cpu",kernelFunc:uet}});var met,$G,RG=d(()=>{v();Ut();met=Ct(rs,r=>Math.atanh(r)),$G={kernelName:rs,backendName:"cpu",kernelFunc:met}});function Gc(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,p=n.dilationHeight,l=n.dilationWidth,c=n.effectiveFilterHeight,u=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,h=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=ct(n.outShape,e),x=g.values,y=n.outShape[1]*n.outShape[2]*n.outShape[3],C=n.outShape[2]*n.outShape[3],S=n.outShape[3];for(let I=0;I<n.batchSize;++I){let $=I*y,A=I*o[0];for(let F=0;F<n.inChannels;++F)for(let _=0;_<n.outHeight;++_){let M=_*a-m,B=Math.max(0,M),z=Math.min(n.inHeight,c+M),W=$+_*C;for(let H=0;H<n.outWidth;++H){let K=H*i-f,q=Math.max(0,K),Q=Math.min(n.inWidth,u+K),J=h,Y=0,tt=0;for(let nt=B;nt<z;nt+=p){let it=A+nt*o[1];for(let st=q;st<Q;st+=l){let lt=it+st*o[2],at=r[lt+F];s==="max"&&at>J?J=at:s==="avg"&&(Y+=at,tt++)}if(isNaN(J))break}let ot=W+H*S+F;x[ot]=s==="avg"?Y/tt:J}}}return g}function Bx(r,t,e,o,n=!1,s=!1){let a=ct(o.outShape,"int32"),i=o.strideHeight,p=o.strideWidth,l=o.dilationHeight,c=o.dilationWidth,u=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,h=o.padInfo.left,g=ct(t,e,r);for(let x=0;x<o.batchSize;++x)for(let y=0;y<o.inChannels;++y)for(let C=0;C<o.outHeight;++C){let S=C*i-f,I=S;for(;I<0;)I+=l;let $=Math.min(o.inHeight,u+S);for(let A=0;A<o.outWidth;++A){let F=A*p-h,_=F;for(;_<0;)_+=c;let M=Math.min(o.inWidth,m+F),B=Number.NEGATIVE_INFINITY,z=-1;for(let W=I;W<$;W+=l){let H=W-S;for(let K=_;K<M;K+=c){let q=K-F,Q=g.get(x,W,K,y);Q>B&&(B=Q,n?z=s?((x*o.inHeight+W)*o.inWidth+K)*o.inChannels+y:(W*o.inWidth+K)*o.inChannels+y:z=H*m+q)}}a.set(z,x,C,A,y)}}return a}function Vx(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,p=n.strideWidth,l=n.dilationDepth,c=n.dilationHeight,u=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,h=n.effectiveFilterWidth,g=n.padInfo.front,x=n.padInfo.top,y=n.padInfo.left,C=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,S=ct(n.outShape,e),I=S.values,$=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],A=n.outShape[2]*n.outShape[3]*n.outShape[4],F=n.outShape[3]*n.outShape[4],_=n.outShape[4];for(let M=0;M<n.batchSize;++M){let B=M*$,z=M*o[0];for(let W=0;W<n.inChannels;++W)for(let H=0;H<n.outDepth;++H){let K=H*a-g,q=K;for(;q<0;)q+=l;let Q=Math.min(n.inDepth,m+K),J=B+H*A;for(let Y=0;Y<n.outHeight;++Y){let tt=Y*i-x,ot=tt;for(;ot<0;)ot+=c;let nt=Math.min(n.inHeight,f+tt),it=J+Y*F;for(let st=0;st<n.outWidth;++st){let lt=st*p-y,at=lt;for(;at<0;)at+=u;let mt=Math.min(n.inWidth,h+lt),xt=it+st*_,St=C,Nt=0,_t=0;for(let Zt=q;Zt<Q;Zt+=l){let re=z+Zt*o[1];for(let ie=ot;ie<nt;ie+=c){let ue=re+ie*o[2];for(let Qt=at;Qt<mt;Qt+=u){let ye=ue+Qt*o[3],Te=r[ye+W];if(s==="max"&&Te>St?St=Te:s==="avg"&&(Nt+=Te,_t++),isNaN(St))break}if(isNaN(St))break}if(isNaN(St))break}let Bt=xt+W;I[Bt]=s==="avg"?Nt/_t:St}}}}return S}function AG(r,t){let e=ct(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,p=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,h=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let x=0;x<t.inChannels;++x)for(let y=0;y<t.outDepth;++y){let C=y*o-m,S=C;for(;S<0;)S+=a;let I=Math.min(t.inDepth,l+C);for(let $=0;$<t.outHeight;++$){let A=$*n-f,F=A;for(;F<0;)F+=i;let _=Math.min(t.inHeight,c+A);for(let M=0;M<t.outWidth;++M){let B=M*s-h,z=B;for(;z<0;)z+=p;let W=Math.min(t.inWidth,u+B),H=Number.NEGATIVE_INFINITY,K=-1;for(let q=S;q<I;q+=a){let Q=q-C;for(let J=F;J<_;J+=i){let Y=J-A;for(let tt=z;tt<W;tt+=p){let ot=tt-B,nt=r.get(g,q,J,tt,x);nt>=H&&(H=nt,K=Q*c*u+Y*c+ot)}}}e.set(K,g,y,$,M,x)}}}return e}var ha=d(()=>{v();});function fet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Z(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;b.assert(k.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=k.computePool2DInfo(n.shape,s,a,l,i,p),u;if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))u=Qe({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=b.computeStrides(n.shape),h=Gc(m,n.shape,n.dtype,f,c,"avg");u=e.makeTensorInfo(c.outShape,n.dtype,h.values)}return u}var DG,FG=d(()=>{v();ht();ha();on();DG={kernelName:Na,backendName:"cpu",kernelFunc:fet}});function det(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o;Z(n,"avgPool3d");let c=k.computePool3DInfo(n.shape,s,a,1,i,p,l),u=e.data.get(n.dataId).values,m=Vx(u,n.shape,n.dtype,b.computeStrides(n.shape),c,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var _G,OG=d(()=>{v();ht();ha();_G={kernelName:va,backendName:"cpu",kernelFunc:det}});function het(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:l}=o;Z([n,s],"avgPool3DGrad");let c=k.computePool3DInfo(s.shape,a,i,1,p,l),u=c.strideDepth,m=c.strideHeight,f=c.strideWidth,h=c.filterDepth,g=c.filterHeight,x=c.filterWidth,y=c.dilationDepth,C=c.dilationHeight,S=c.dilationWidth,I=c.effectiveFilterDepth,$=c.effectiveFilterHeight,A=c.effectiveFilterWidth,F=I-1-c.padInfo.front,_=A-1-c.padInfo.left,M=$-1-c.padInfo.top,B=ct(s.shape,"float32"),z=1/(h*g*x),W=e.bufferSync(n);for(let H=0;H<c.batchSize;++H)for(let K=0;K<c.inChannels;++K)for(let q=0;q<c.inDepth;++q)for(let Q=0;Q<c.inHeight;++Q)for(let J=0;J<c.inWidth;++J){let Y=q-F,tt=Q-M,ot=J-_,nt=0;for(let it=0;it<I;it+=y){let st=(Y+it)/u;if(!(st<0||st>=c.outDepth||Math.floor(st)!==st))for(let lt=0;lt<$;lt+=C){let at=(tt+lt)/m;if(!(at<0||at>=c.outHeight||Math.floor(at)!==at))for(let mt=0;mt<A;mt+=S){let xt=(ot+mt)/f;if(xt<0||xt>=c.outWidth||Math.floor(xt)!==xt)continue;let St=W.get(H,st,at,xt,K);nt+=St}}}B.set(nt*z,H,q,Q,J,K)}return e.makeTensorInfo(B.shape,B.dtype,B.values)}var PG,LG=d(()=>{v();ht();PG={kernelName:Zc,backendName:"cpu",kernelFunc:het}});function get(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;Z([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:l}=o,c=k.computePool2DInfo(a.shape,i,p,1,l),u=c.strideHeight,m=c.strideWidth,f=c.filterHeight,h=c.filterWidth,g=c.dilationHeight,x=c.dilationWidth,y=c.effectiveFilterHeight,C=c.effectiveFilterWidth,S=C-1-c.padInfo.left,I=y-1-c.padInfo.top,$=ct(a.shape,"float32"),A=1/(f*h),F=e.data.get(n.dataId).values,_=ct(n.shape,"float32",F);for(let M=0;M<c.batchSize;++M)for(let B=0;B<c.inChannels;++B)for(let z=0;z<c.inHeight;++z)for(let W=0;W<c.inWidth;++W){let H=z-I,K=W-S,q=0;for(let Q=0;Q<y;Q+=g){let J=(H+Q)/u;if(!(J<0||J>=c.outHeight||Math.floor(J)!==J))for(let Y=0;Y<C;Y+=x){let tt=(K+Y)/m;if(tt<0||tt>=c.outWidth||Math.floor(tt)!==tt)continue;let ot=_.get(M,J,tt,B);q+=ot}}$.set(q*A,M,z,W,B)}return e.makeTensorInfo($.shape,$.dtype,$.values)}var MG,BG=d(()=>{v();ht();MG={kernelName:Yc,backendName:"cpu",kernelFunc:get}});function xet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:p}=t;b.assert(i.shape.length===p.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),Z([n,i,p,s,a],"batchNorm");let{varianceEpsilon:l}=o;l==null&&(l=.001);let c=e.data.get(n.dataId).values,u=e.data.get(i.dataId).values,m=e.data.get(p.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),h=a?e.data.get(a.dataId).values:new Float32Array([0]),g=new Float32Array(c.length),x=h.length,y=f.length,C=m.length,S=u.length,I=0,$=0,A=0,F=0;for(let _=0;_<c.length;++_)g[_]=h[I++]+(c[_]-u[$++])*f[A++]/Math.sqrt(m[F++]+l),I>=x&&(I=0),$>=S&&($=0),A>=y&&(A=0),F>=C&&(F=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var VG,GG=d(()=>{v();ht();VG={kernelName:oi,backendName:"cpu",kernelFunc:xet}});function yet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;Z([n],"batchToSpaceND");let i=s.reduce((y,C)=>y*C),p=k.getReshaped(n.shape,s,i),l=k.getPermuted(p.length,s.length),c=k.getReshapedPermuted(n.shape,s,i),u=k.getSliceBeginCoords(a,s.length),m=k.getSliceSize(c,a,s.length),f=Dt({inputs:{x:n},backend:e,attrs:{shape:p}}),h=ae({inputs:{x:f},backend:e,attrs:{perm:l}}),g=Dt({inputs:{x:h},backend:e,attrs:{shape:c}}),x=lo({inputs:{x:g},backend:e,attrs:{begin:u,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),x}var zG,WG=d(()=>{v();ht();We();ca();$r();zG={kernelName:Ea,backendName:"cpu",kernelFunc:yet}});function bet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,l=Ic(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var UG,HG=d(()=>{v();Mh();UG={kernelName:$a,backendName:"cpu",kernelFunc:bet}});function Cet(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=k.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var qG,KG=d(()=>{v();qG={kernelName:Ra,backendName:"cpu",kernelFunc:Cet}});var Tet,XG,jG=d(()=>{v();Ut();Tet=Ct(ss,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),XG={kernelName:ss,backendName:"cpu",kernelFunc:Tet}});var wet,YG,ZG=d(()=>{v();wet=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values;for(let l=0;l<i.length;l++){let c=i[l],u=p[l];o[l]=Math.hypot(c,u)}return e.makeOutput(o,t.shape,"float32")},YG={kernelName:Da,backendName:"cpu",kernelFunc:wet}});function an(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var QG,zc=d(()=>{v();QG={kernelName:ii,backendName:"cpu",kernelFunc:an}});function ga(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],a=t.map(g=>g.shape);k.assertParamsConsistent(a,s);let i=k.computeOutShape(t.map(g=>g.shape),s);if(b.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(g=>b.sizeFromShape(g.shape)>0);if(p.length===1)return Qe({inputs:{x:p[0]},backend:e});if(p[0].dtype==="complex64"){let g=p.map(I=>so({inputs:{input:I},backend:e})),x=p.map(I=>an({inputs:{input:I},backend:e})),y=ga({inputs:g,backend:e,attrs:{axis:s}}),C=ga({inputs:x,backend:e,attrs:{axis:s}}),S=Ae({inputs:{real:y,imag:C},backend:e});return g.forEach(I=>e.disposeIntermediateTensorInfo(I)),x.forEach(I=>e.disposeIntermediateTensorInfo(I)),e.disposeIntermediateTensorInfo(y),e.disposeIntermediateTensorInfo(C),S}let l=p.map(g=>{let y=[-1,b.sizeFromShape(g.shape.slice(s))];return Dt({inputs:{x:g},backend:e,attrs:{shape:y}})}),c=l.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));i=k.computeOutShape(l.map(g=>g.shape),1);let u=l[0].shape[0]===1,m=Bh(c,i,t[0].dtype,u),f=k.computeOutShape(p.map(g=>g.shape),s),h=e.makeTensorInfo(f,t[0].dtype,m);return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var JG,Gx=d(()=>{v();Pn();iT();on();zc();il();We();JG={kernelName:Fa,backendName:"cpu",kernelFunc:ga}});function yS(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:l,dimRoundingMode:c}=o;Z([n,s],"conv2d");let u=k.convertConv2DDataFormat(p),m=k.computeConv2DInfo(n.shape,s.shape,a,l,i,c,!1,u),f=m.filterHeight,h=m.filterWidth,g=m.dilationHeight,x=m.dilationWidth,y=m.padInfo.left,C=m.padInfo.top,S=m.dataFormat==="channelsLast",I=new Ht(m.outShape,n.dtype),$=b.computeStrides(n.shape),A=b.computeStrides(s.shape),F=$[0],_=S?$[1]:$[2],M=S?$[2]:1,B=S?1:$[1],z=I.strides[0],W=S?I.strides[1]:I.strides[2],H=S?I.strides[2]:1,K=S?1:I.strides[1],q=e.data.get(n.dataId).values,Q=e.data.get(s.dataId).values,J=I.values;for(let Y=0;Y<m.batchSize;++Y){let tt=Y*F,ot=Y*z;for(let nt=0;nt<m.outHeight;++nt){let it=ot+nt*W,st=nt*m.strideHeight-C;for(let lt=0;lt<f;++lt){let at=st+lt*g;if(at<0||at>=m.inHeight)continue;let mt=lt*A[0],xt=tt+at*_;for(let St=0;St<m.outWidth;++St){let Nt=it+St*H,_t=St*m.strideWidth-y;for(let Bt=0;Bt<h;++Bt){let Zt=_t+Bt*x;if(Zt<0||Zt>=m.inWidth)continue;let re=mt+Bt*A[1],ie=xt+Zt*M,ue=re;for(let Qt=0;Qt<m.inChannels;++Qt){let ye=q[ie+Qt*B];for(let Te=0;Te<m.outChannels;++Te)J[Nt+Te*K]+=ye*Q[ue+Te];ue+=m.outChannels}}}}}}return e.makeTensorInfo(I.shape,I.dtype,J)}var tz,bS=d(()=>{v();ht();tz={kernelName:_a,backendName:"cpu",kernelFunc:yS}});function Iet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:l,filterShape:c}=o;Z([n,s],"conv2dBackpropFilter");let u=k.convertConv2DDataFormat(p),m=k.computeConv2DInfo(n.shape,c,a,1,i,l,!1,u),{strideHeight:f,strideWidth:h,filterHeight:g,filterWidth:x}=m,y=m.dataFormat==="channelsLast",C=new Ht(m.filterShape,"float32"),S=m.padInfo.left,I=m.padInfo.top,$=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,F=new Ht(n.shape,n.dtype,$),_=new Ht(s.shape,s.dtype,A);for(let M=0;M<g;++M){let B=Math.max(0,Math.ceil((I-M)/f)),z=Math.min(m.outHeight,(m.inHeight+I-M)/f);for(let W=0;W<x;++W){let H=Math.max(0,Math.ceil((S-W)/h)),K=Math.min(m.outWidth,(m.inWidth+S-W)/h);for(let q=0;q<m.inChannels;++q)for(let Q=0;Q<m.outChannels;++Q){let J=0;for(let Y=0;Y<m.batchSize;++Y)for(let tt=B;tt<z;++tt){let ot=M+tt*f-I;for(let nt=H;nt<K;++nt){let it=W+nt*h-S;y?J+=F.get(Y,ot,it,q)*_.get(Y,tt,nt,Q):J+=F.get(Y,q,ot,it)*_.get(Y,Q,tt,nt)}}C.set(J,M,W,q,Q)}}}return e.makeTensorInfo(C.shape,C.dtype,C.values)}var ez,rz=d(()=>{v();ht();ez={kernelName:Oa,backendName:"cpu",kernelFunc:Iet}});function Net(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:l,dimRoundingMode:c}=o;Z([n,s],"conv2dBackpropInput");let u=b.computeStrides(s.shape),m=b.computeStrides(n.shape),f=k.convertConv2DDataFormat(l),h=k.computeConv2DInfo(a,s.shape,i,1,p,c,!1,f),g=new Ht(h.inShape,"float32"),x=g.values,y=e.data.get(n.dataId).values,C=e.data.get(s.dataId).values,[S,I,$]=u,{batchSize:A,filterHeight:F,filterWidth:_,inChannels:M,inHeight:B,inWidth:z,outChannels:W,outHeight:H,outWidth:K,strideHeight:q,strideWidth:Q}=h;f=h.dataFormat;let J=F-1-h.padInfo.top,Y=_-1-h.padInfo.left,tt=f==="channelsLast",ot=g.strides[0],nt=tt?g.strides[1]:g.strides[2],it=tt?g.strides[2]:1,st=tt?1:g.strides[1],lt=m[0],at=tt?m[1]:m[2],mt=tt?m[2]:1,xt=tt?1:m[1];for(let St=0;St<A;++St)for(let Nt=0;Nt<M;++Nt)for(let _t=0;_t<B;++_t){let Bt=_t-J,Zt=Math.max(0,Math.ceil(Bt/q)),re=Math.min(H,(F+Bt)/q);for(let ie=0;ie<z;++ie){let ue=ie-Y,Qt=Math.max(0,Math.ceil(ue/Q)),ye=Math.min(K,(_+ue)/Q),Te=0;for(let Ue=Zt;Ue<re;++Ue){let Hn=Ue*q-Bt;for(let Dr=Qt;Dr<ye;++Dr){let xa=Dr*Q-ue,mo=lt*St+at*Ue+mt*Dr,ln=S*(F-1-Hn)+I*(_-1-xa)+$*Nt;for(let qn=0;qn<W;++qn){let Kn=y[mo+xt*qn],Xn=C[ln+qn];Te+=Kn*Xn}}}let pn=ot*St+nt*_t+it*ie+st*Nt;x[pn]=Te}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var oz,nz=d(()=>{v();ht();oz={kernelName:Pa,backendName:"cpu",kernelFunc:Net}});function vet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;Z([n,s],"conv3d");let l=k.computeConv3DInfo(n.shape,s.shape,a,p,i),{filterDepth:c,filterHeight:u,filterWidth:m,dilationDepth:f,dilationHeight:h,dilationWidth:g,padInfo:x}=l,y=x.front,C=x.left,S=x.top,I=new Ht(l.outShape,n.dtype),$=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,F=I.values,_=b.computeStrides(n.shape),M=b.computeStrides(s.shape);for(let B=0;B<l.batchSize;++B){let z=B*_[0],W=B*I.strides[0];for(let H=0;H<l.outDepth;++H){let K=W+H*I.strides[1],q=H*l.strideDepth-y;for(let Q=0;Q<c;++Q){let J=q+Q*f;if(J<0||J>=l.inDepth)continue;let Y=Q*M[0],tt=z+J*_[1];for(let ot=0;ot<l.outHeight;++ot){let nt=K+ot*I.strides[2],it=ot*l.strideHeight-S;for(let st=0;st<u;++st){let lt=it+st*h;if(lt<0||lt>=l.inHeight)continue;let at=Y+st*M[1],mt=tt+lt*_[2];for(let xt=0;xt<l.outWidth;++xt){let St=nt+xt*l.outChannels,Nt=xt*l.strideWidth-C;for(let _t=0;_t<m;++_t){let Bt=Nt+_t*g;if(Bt<0||Bt>=l.inWidth)continue;let Zt=at+_t*M[2],re=mt+Bt*l.inChannels,ie=Zt;for(let ue=0;ue<l.inChannels;++ue){let Qt=$[re+ue];for(let ye=0;ye<l.outChannels;++ye)F[St+ye]+=Qt*A[ie+ye];ie+=l.outChannels}}}}}}}}return e.makeTensorInfo(I.shape,I.dtype,I.values)}var sz,az=d(()=>{v();ht();sz={kernelName:La,backendName:"cpu",kernelFunc:vet}});function ket(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;Z([n,s],"conv3dBackpropFilterV2");let l=b.computeStrides(n.shape),c=b.computeStrides(s.shape),u=k.computeConv3DInfo(n.shape,p,a,1,i),m=u.strideDepth,f=u.strideHeight,h=u.strideWidth,g=u.filterDepth,x=u.filterHeight,y=u.filterWidth,C=new Ht(u.filterShape,"float32"),S=C.values,[I,$,A,F]=C.strides,_=e.data.get(s.dataId).values,[M,B,z,W]=c,H=e.data.get(n.dataId).values,[K,q,Q,J]=l,Y=u.padInfo.front,tt=u.padInfo.left,ot=u.padInfo.top;for(let nt=0;nt<g;++nt){let it=Math.max(0,Math.ceil((Y-nt)/m)),st=Math.min(u.outDepth,(u.inDepth+Y-nt)/m),lt=nt*I;for(let at=0;at<x;++at){let mt=Math.max(0,Math.ceil((ot-at)/f)),xt=Math.min(u.outHeight,(u.inHeight+ot-at)/f),St=at*$+lt;for(let Nt=0;Nt<y;++Nt){let _t=Math.max(0,Math.ceil((tt-Nt)/h)),Bt=Math.min(u.outWidth,(u.inWidth+tt-Nt)/h),Zt=Nt*A+St;for(let re=0;re<u.inChannels;++re){let ie=re*F+Zt;for(let ue=0;ue<u.outChannels;++ue){let Qt=0;for(let ye=0;ye<u.batchSize;++ye){let Te=ye*K,pn=ye*M;for(let Ue=it;Ue<st;++Ue){let Dr=(nt+Ue*m-Y)*q+Te,xa=Ue*B+pn;for(let mo=mt;mo<xt;++mo){let qn=(at+mo*f-ot)*Q+Dr,Kn=mo*z+xa;for(let Xn=_t;Xn<Bt;++Xn){let Yx=(Nt+Xn*h-tt)*J+qn,Zx=Xn*W+Kn;Qt+=H[Yx+re]*_[Zx+ue]}}}}S[ie+ue]=Qt}}}}}return e.makeTensorInfo(C.shape,C.dtype,C.values)}var iz,pz=d(()=>{v();ht();iz={kernelName:Qc,backendName:"cpu",kernelFunc:ket}});function Eet(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;Z([n],"conv3dBackpropInputV2");let l=b.computeStrides(n.shape),c=b.computeStrides(s.shape),u=k.computeConv3DInfo(p,s.shape,i,1,a),m=new Ht(u.inShape,"float32"),f=m.values,[h,g,x,y]=m.strides,C=e.data.get(n.dataId).values,[S,I,$,A]=l,F=e.data.get(s.dataId).values,[_,M,B,z]=c,{batchSize:W,filterDepth:H,filterHeight:K,filterWidth:q,inChannels:Q,inDepth:J,inHeight:Y,inWidth:tt,outChannels:ot,outDepth:nt,outHeight:it,outWidth:st,strideDepth:lt,strideHeight:at,strideWidth:mt}=u,xt=H-1-u.padInfo.front,St=K-1-u.padInfo.top,Nt=q-1-u.padInfo.left;for(let _t=0;_t<W;++_t)for(let Bt=0;Bt<Q;++Bt)for(let Zt=0;Zt<J;++Zt){let re=Zt-xt,ie=Math.max(0,Math.ceil(re/lt)),ue=Math.min(nt,(H+re)/lt);for(let Qt=0;Qt<Y;++Qt){let ye=Qt-St,Te=Math.max(0,Math.ceil(ye/at)),pn=Math.min(it,(K+ye)/at);for(let Ue=0;Ue<tt;++Ue){let Hn=Ue-Nt,Dr=Math.max(0,Math.ceil(Hn/mt)),xa=Math.min(st,(q+Hn)/mt),mo=0;for(let ln=ie;ln<ue;++ln){let qn=ln*lt-re;for(let Kn=Te;Kn<pn;++Kn){let Xn=Kn*at-ye;for(let Hc=Dr;Hc<xa;++Hc){let Yx=Hc*mt-Hn,Zx=S*_t+I*ln+$*Kn+A*Hc,lH=_*(H-1-qn)+M*(K-1-Xn)+B*(q-1-Yx)+z*Bt;for(let If=0;If<ot;++If){let cH=C[Zx+If],uH=F[lH+If];mo+=cH*uH}}}}f[h*_t+g*Zt+x*Qt+y*Ue+Bt]=mo}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var lz,cz=d(()=>{v();ht();lz={kernelName:Ma,backendName:"cpu",kernelFunc:Eet}});var $et,uz,mz=d(()=>{v();Ut();$et=Ct("Cos",r=>Math.cos(r)),uz={kernelName:"Cos",backendName:"cpu",kernelFunc:$et}});var Ret,fz,dz=d(()=>{v();Ut();Ret=Ct(as,r=>Math.cosh(r)),fz={kernelName:as,backendName:"cpu",kernelFunc:Ret}});function Aet(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:l}=o,[c,u,m,f]=n.shape,h=s.shape[0],[g,x]=i,y=ct([h,g,x,f],"float32"),C=e.data.get(s.dataId).values,S=e.data.get(a.dataId).values,I=e.data.get(n.dataId).values,$=b.computeStrides(n.shape),A=b.computeStrides(y.shape);for(let F=0;F<h;F++){let _=F*4,M=C[_],B=C[_+1],z=C[_+2],W=C[_+3],H=S[F];if(H>=c)continue;let K=g>1?(z-M)*(u-1)/(g-1):0,q=x>1?(W-B)*(m-1)/(x-1):0;for(let Q=0;Q<g;Q++){let J=g>1?M*(u-1)+Q*K:.5*(M+z)*(u-1);if(J<0||J>u-1){for(let Y=0;Y<x;Y++)for(let tt=0;tt<f;tt++){let ot=tt+Y*A[2]+Q*A[1]+F*A[0];y.values[ot]=l}continue}if(p==="bilinear"){let Y=Math.floor(J),tt=Math.ceil(J),ot=J-Y;for(let nt=0;nt<x;nt++){let it=x>1?B*(m-1)+nt*q:.5*(B+W)*(m-1);if(it<0||it>m-1){for(let mt=0;mt<f;mt++){let xt=mt+nt*A[2]+Q*A[1]+F*A[0];y.values[xt]=l}continue}let st=Math.floor(it),lt=Math.ceil(it),at=it-st;for(let mt=0;mt<f;mt++){let xt=mt+st*$[2]+Y*$[1]+H*$[0],St=I[xt];xt=mt+lt*$[2]+Y*$[1]+H*$[0];let Nt=I[xt];xt=mt+st*$[2]+tt*$[1]+H*$[0];let _t=I[xt];xt=mt+lt*$[2]+tt*$[1]+H*$[0];let Bt=I[xt],Zt=St+(Nt-St)*at,re=_t+(Bt-_t)*at;xt=mt+nt*A[2]+Q*A[1]+F*A[0],y.values[xt]=Zt+(re-Zt)*ot}}}else for(let Y=0;Y<x;++Y){let tt=x>1?B*(m-1)+Y*q:.5*(B+W)*(m-1);if(tt<0||tt>m-1){for(let it=0;it<f;it++){let st=it+Y*A[2]+Q*A[1]+F*A[0];y.values[st]=l}continue}let ot=Math.round(tt),nt=Math.round(J);for(let it=0;it<f;it++){let st=it+ot*$[2]+nt*$[1]+H*$[0],lt=it+Y*A[2]+Q*A[1]+F*A[0];y.values[lt]=I[st]}}}}return e.makeTensorInfo(y.shape,y.dtype,y.values)}var hz,gz=d(()=>{v();hz={kernelName:za,backendName:"cpu",kernelFunc:Aet}});function Det(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;Z(n,"cumprod");let p=k.getAxesPermutation([s],n.shape.length),l=n;p!=null&&(l=ae({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=k.getInnerMostAxes(1,n.shape.length)[0];if(c!==l.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${c}`);let u=de(l.dtype,"int32"),m=b.makeOnesTypedArray(b.sizeFromShape(l.shape),u),f=e.data.get(l.dataId).values,h=l.shape[l.shape.length-1],g=i?(y,C)=>y+h-C-1:(y,C)=>y+C;for(let y=0;y<f.length;y+=h)for(let C=0;C<h;C++){let S=g(y,C);if(C===0)m[S]=a?1:f[S];else{let I=g(y,C-1);m[S]=a?f[I]*m[I]:f[S]*m[I]}}let x=e.makeTensorInfo(l.shape,u,m);if(p!=null){let y=k.getUndoAxesPermutation(p),C=ae({inputs:{x},backend:e,attrs:{perm:y}});return e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(l),C}return x}var xz,yz=d(()=>{v();ht();$r();xz={kernelName:Va,backendName:"cpu",kernelFunc:Det}});function Fet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;Z(n,"cumsum");let p=k.getAxesPermutation([s],n.shape.length),l=n;p!=null&&(l=ae({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=k.getInnerMostAxes(1,n.shape.length)[0];if(c!==l.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${c}`);let u=de(l.dtype,"int32"),m=b.makeZerosTypedArray(b.sizeFromShape(l.shape),u),f=e.data.get(l.dataId).values,h=l.shape[l.shape.length-1],g=i?(y,C)=>y+h-C-1:(y,C)=>y+C;for(let y=0;y<f.length;y+=h)for(let C=0;C<h;C++){let S=g(y,C);if(C===0)m[S]=a?0:f[S];else{let I=g(y,C-1);m[S]=a?f[I]+m[I]:f[S]+m[I]}}let x=e.makeTensorInfo(l.shape,u,m);if(p!=null){let y=k.getUndoAxesPermutation(p),C=ae({inputs:{x},backend:e,attrs:{perm:y}});return e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(l),C}return x}var bz,Cz=d(()=>{v();ht();$r();bz={kernelName:Ga,backendName:"cpu",kernelFunc:Fet}});function _et(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=Ic(p,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),l=e.bufferSync(s),c=Lh(p,l,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var Tz,wz=d(()=>{v();Mh();Tz={kernelName:Wa,backendName:"cpu",kernelFunc:_et}});function Oet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;b.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],p=n.shape[1],l=n.shape[2],c=n.shape[3],u=p*s,m=l*s,f=c/(s*s),h=e.data.get(n.dataId).values,g=new Float32Array(i*u*m*f),x=0;for(let y=0;y<i;++y)for(let C=0;C<u;++C){let S=Math.floor(C/s),I=C%s;for(let $=0;$<m;++$){let A=Math.floor($/s),F=$%s,_=(I*s+F)*f;for(let M=0;M<f;++M){let z=M+_+c*(A+l*(S+p*y));g[x++]=h[z]}}}return e.makeTensorInfo([i,u,m,f],n.dtype,g)}var Sz,Iz=d(()=>{v();Sz={kernelName:Ua,backendName:"cpu",kernelFunc:Oet}});function CS(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:l}=o;Z([n,s],"depthwiseConv2DNative");let c=b.computeStrides(n.shape),u=b.computeStrides(s.shape),m=p;m==null&&(m=[1,1]),b.assert(k.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=k.computeConv2DInfo(n.shape,s.shape,a,m,i,l,!0),{filterHeight:h,filterWidth:g,dilationHeight:x,dilationWidth:y,padInfo:C}=f,S=C.left,I=C.top,$=f.outChannels/f.inChannels,A=new Ht(f.outShape,n.dtype),F=e.data.get(n.dataId).values,_=e.data.get(s.dataId).values,M=A.values;for(let B=0;B<f.batchSize;++B){let z=B*c[0],W=B*A.strides[0];for(let H=0;H<f.outHeight;++H){let K=W+H*A.strides[1],q=H*f.strideHeight-I;for(let Q=0;Q<h;++Q){let J=q+Q*x;if(J<0||J>=f.inHeight)continue;let Y=Q*u[0],tt=z+J*c[1];for(let ot=0;ot<f.outWidth;++ot){let nt=K+ot*A.strides[2],it=ot*f.strideWidth-S;for(let st=0;st<g;++st){let lt=it+st*y;if(lt<0||lt>=f.inWidth)continue;let at=Y+st*u[1],mt=tt+lt*f.inChannels,xt=nt,St=at;for(let Nt=0;Nt<f.inChannels;++Nt){let _t=F[mt+Nt];for(let Bt=0;Bt<$;++Bt)M[xt+Bt]+=_t*_[St+Bt];xt+=$,St+=$}}}}}}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var Nz,TS=d(()=>{v();ht();Nz={kernelName:Ha,backendName:"cpu",kernelFunc:CS}});function Pet(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,filterShape:c}=o;Z([n,s],"depthwiseConv2dNativeBackpropFilter");let u=k.computeConv2DInfo(n.shape,c,a,i,p,l,!0),{strideHeight:m,strideWidth:f,filterHeight:h,filterWidth:g}=u,x=new Ht(u.filterShape,"float32"),y=u.padInfo.left,C=u.padInfo.top,S=u.outChannels/u.inChannels,I=e.data.get(n.dataId).values,$=new Ht(n.shape,n.dtype,I),A=e.data.get(s.dataId).values,F=new Ht(s.shape,s.dtype,A);for(let _=0;_<h;++_){let M=Math.max(0,Math.ceil((C-_)/m)),B=Math.min(u.outHeight,(u.inHeight+C-_)/m);for(let z=0;z<g;++z){let W=Math.max(0,Math.ceil((y-z)/f)),H=Math.min(u.outWidth,(u.inWidth+y-z)/f);for(let K=0;K<u.outChannels;++K){let q=Math.trunc(K/S),Q=K%S,J=0;for(let Y=0;Y<u.batchSize;++Y)for(let tt=M;tt<B;++tt){let ot=_+tt*m-C;for(let nt=W;nt<H;++nt){let it=z+nt*f-y;J+=$.get(Y,ot,it,q)*F.get(Y,tt,nt,K)}}x.set(J,_,z,q,Q)}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var vz,kz=d(()=>{v();ht();vz={kernelName:qa,backendName:"cpu",kernelFunc:Pet}});function Let(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,inputShape:c}=o;Z([n,s],"depthwiseConv2DNativeBackpropInput");let u=b.computeStrides(n.shape),m=b.computeStrides(s.shape),f=k.computeConv2DInfo(c,s.shape,a,i,p,l,!0),h=new Ht(f.inShape,"float32"),g=h.values,[x,y,C]=h.strides,S=e.data.get(n.dataId).values,[I,$,A]=u,F=e.data.get(s.dataId).values,[_,M,B]=m,{batchSize:z,filterHeight:W,filterWidth:H,inChannels:K,inHeight:q,inWidth:Q,outChannels:J,outHeight:Y,outWidth:tt,strideHeight:ot,strideWidth:nt}=f,it=W-1-f.padInfo.top,st=H-1-f.padInfo.left,lt=J/K;for(let at=0;at<z;++at)for(let mt=0;mt<K;++mt)for(let xt=0;xt<q;++xt){let St=xt-it,Nt=Math.max(0,Math.ceil(St/ot)),_t=Math.min(Y,(W+St)/ot);for(let Bt=0;Bt<Q;++Bt){let Zt=Bt-st,re=Math.max(0,Math.ceil(Zt/nt)),ie=Math.min(tt,(H+Zt)/nt),ue=0;for(let Qt=Nt;Qt<_t;++Qt){let ye=Qt*ot-St;for(let Te=re;Te<ie;++Te){let pn=Te*nt-Zt,Ue=I*at+$*Qt+A*Te,Hn=_*(W-1-ye)+M*(H-1-pn)+B*mt;for(let Dr=0;Dr<lt;++Dr){let xa=mt*lt+Dr,mo=S[Ue+xa],ln=F[Hn+Dr];ue+=mo*ln}}}g[x*at+y*xt+C*Bt+mt]=ue}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var Ez,$z=d(()=>{v();ht();Ez={kernelName:Ka,backendName:"cpu",kernelFunc:Let}});function Met(r){let{inputs:t,backend:e}=r,{x:o}=t,n=b.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=ct([n,n],o.dtype),i=a.values;for(let l=0;l<s.length;l++)i[l*n+l]=s[l];let p=[...o.shape,...o.shape];return e.makeTensorInfo(p,a.dtype,a.values)}var Rz,Az=d(()=>{v();Rz={kernelName:Xa,backendName:"cpu",kernelFunc:Met}});var Dz,Fz=d(()=>{v();Dz={kernelName:ja,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,p=t,l=p.data.get(o.dataId).values,c=o.shape.length,u=p.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:h,inWidth:g,inChannels:x,outHeight:y,outWidth:C,padInfo:S,strideHeight:I,strideWidth:$,filterHeight:A,filterWidth:F,dilationHeight:_,dilationWidth:M,outShape:B}=k.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),z=b.sizeFromShape(B),W=B.length,H=b.getArrayFromDType(o.dtype,z);for(let q=0;q<f;++q)for(let Q=0;Q<y;++Q){let J=Q*I-S.top;for(let Y=0;Y<C;++Y){let tt=Y*$-S.left;for(let ot=0;ot<x;++ot){let nt=Number.MIN_SAFE_INTEGER;for(let st=0;st<A;++st){let lt=J+st*_;if(lt>=0&&lt<h)for(let at=0;at<F;++at){let mt=tt+at*M;if(mt>=0&&mt<g){let xt=b.locToIndex([q,lt,mt,ot],c,b.computeStrides(o.shape)),St=b.locToIndex([st,at,ot],m,b.computeStrides(n.shape)),Nt=l[xt]+u[St];Nt>nt&&(nt=Nt)}}}let it=b.locToIndex([q,Q,Y,ot],W,b.computeStrides(B));H[it]=nt}}}return{dataId:p.write(b.toTypedArray(H,o.dtype),B,o.dtype),shape:B,dtype:o.dtype}}}});var _z,Oz=d(()=>{v();_z={kernelName:Rf,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,l=t,c=b.toNestedArray(o.shape,l.data.get(o.dataId).values),u=b.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:h,inChannels:g,outHeight:x,outWidth:y,padInfo:C,strideHeight:S,strideWidth:I,filterHeight:$,filterWidth:A,dilationHeight:F,dilationWidth:_,outShape:M}=k.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);b.assert(s.rank===M.length,()=>`Error in ${Rf}, dy must have the same rank as output ${M.length}, but got ${s.rank}`);let B=b.toNestedArray(M,l.data.get(s.dataId).values),z=b.makeZerosNestedTypedArray(n.shape,n.dtype);for(let H=0;H<m;++H)for(let K=0;K<x;++K){let q=K*S-C.top;for(let Q=0;Q<y;++Q){let J=Q*I-C.left;for(let Y=0;Y<g;++Y){let tt=Number.MIN_SAFE_INTEGER,ot=0,nt=0;for(let it=0;it<$;++it){let st=q+it*F;if(st>=0&&st<f)for(let lt=0;lt<A;++lt){let at=J+lt*_;if(at>=0&&at<h){let mt=c[H][st][at][Y]+u[it][lt][Y];mt>tt&&(tt=mt,ot=it,nt=lt)}}}z[ot][nt][Y]+=B[H][K][Q][Y]}}}return{dataId:l.write(b.toTypedArray(z,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}}});var Pz,Lz=d(()=>{v();Pz={kernelName:$f,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,l=t,c=b.toNestedArray(o.shape,l.data.get(o.dataId).values),u=b.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:h,inChannels:g,outHeight:x,outWidth:y,padInfo:C,strideHeight:S,strideWidth:I,filterHeight:$,filterWidth:A,dilationHeight:F,dilationWidth:_,outShape:M}=k.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);b.assert(s.rank===M.length,()=>`Error in ${$f}, dy must have the same rank as output ${M.length}, but got ${s.rank}`);let B=b.toNestedArray(M,l.data.get(s.dataId).values),z=b.makeZerosNestedTypedArray(o.shape,o.dtype);for(let H=0;H<m;++H)for(let K=0;K<x;++K){let q=K*S-C.top;for(let Q=0;Q<y;++Q){let J=Q*I-C.left;for(let Y=0;Y<g;++Y){let tt=Number.MIN_SAFE_INTEGER,ot=q<0?0:q,nt=J<0?0:J;for(let it=0;it<$;++it){let st=q+it*F;if(st>=0&&st<f)for(let lt=0;lt<A;++lt){let at=J+lt*_;if(at>=0&&at<h){let mt=c[H][st][at][Y]+u[it][lt][Y];mt>tt&&(tt=mt,ot=st,nt=at)}}}z[H][ot][nt][Y]+=B[H][K][Q][Y]}}}return{dataId:l.write(b.toTypedArray(z,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}}});function Un(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;Z(n,"sum");let i;n.dtype==="bool"?i=ao({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=Qe({inputs:{x:n},backend:e});let p=i.shape.length,l=b.parseAxisParam(s,i.shape),c=k.getAxesPermutation(l,p),u=l,m=i;c!=null&&(m=ae({inputs:{x:i},backend:e,attrs:{perm:c}}),u=k.getInnerMostAxes(u.length,p)),k.assertAxesAreInnerMostDims("sum",u,m.shape.length);let[f,h]=k.computeOutAndReduceShapes(m.shape,u),g=k.upcastType(m.dtype,"int32"),x=wc(e,f,g),y=b.sizeFromShape(h),C=e.data.get(x.dataId).values,S=e.data.get(m.dataId).values;for(let I=0;I<C.length;++I){let $=I*y,A=0;for(let F=0;F<y;++F)A+=S[$+F];C[I]=A}if(a){let I=k.expandShapeToKeepDim(x.shape,l),$=x;x=Dt({inputs:{x},backend:e,attrs:{shape:I}}),e.disposeIntermediateTensorInfo($)}return e.disposeIntermediateTensorInfo(i),c!=null&&e.disposeIntermediateTensorInfo(m),x}var Mz,Wc=d(()=>{v();ht();rT();pl();on();We();$r();Mz={kernelName:"Sum",backendName:"cpu",kernelFunc:Un}});function Bet(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=k.decodeEinsumEquation(n,s.length);k.checkEinsumDimSizes(a.length,p,s);let{path:l,steps:c}=k.getEinsumComputePath(i,p),u=c.length,m=null,f=a.length,h=[];for(let g=0;g<u;++g){for(let x of c[g]){let{permutationIndices:y,expandDims:C}=k.getEinsumPermutation(f,p[x]),S;k.isIdentityPermutation(y)?S=s[x]:(S=ae({inputs:{x:s[x]},backend:e,attrs:{perm:y}}),h.push(S));let I=S.shape.slice();for(let $=0;$<C.length;++$)I.splice(C[$],0,1);b.arraysEqual(S.shape,I)||(S=Dt({inputs:{x:S},backend:e,attrs:{shape:I}}),h.push(S)),m===null?m=S:(m=cl({inputs:{a:S,b:m},backend:e}),h.push(m))}g<u-1&&(l[g]>=0&&(m=Un({inputs:{x:m},backend:e,attrs:{axis:l[g]-(a.length-f),keepDims:!1}}),h.push(m)),f--)}for(let g of h)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var Bz,Vz=d(()=>{v();ul();We();Wc();$r();Bz={kernelName:Ya,backendName:"cpu",kernelFunc:Bet}});function Vet(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;Z([o,n],"eluGrad");let s=new Float32Array(b.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let p=0;p<a.length;++p){let l=a[p];l>=1?s[p]=i[p]:s[p]=i[p]*(l+1)}return e.makeTensorInfo(n.shape,"float32",s)}var Gz,zz=d(()=>{v();ht();Gz={kernelName:Jc,backendName:"cpu",kernelFunc:Vet}});var Get,zet,Wet,Uet,Het,qet,Ket,Wz,Uz=d(()=>{v();Ut();Get=k.ERF_P,zet=k.ERF_A1,Wet=k.ERF_A2,Uet=k.ERF_A3,Het=k.ERF_A4,qet=k.ERF_A5,Ket=Ct("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+Get*e);return t*(1-((((qet*o+Het)*o+Uet)*o+Wet)*o+zet)*o*Math.exp(-e*e))}),Wz={kernelName:"Erf",backendName:"cpu",kernelFunc:Ket}});function Uc(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(b.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),Dt({inputs:{x:n},backend:e,attrs:{shape:i}})}var Hz,zx=d(()=>{v();We();Hz={kernelName:ti,backendName:"cpu",kernelFunc:Uc}});var Xet,gf,xf,yf=d(()=>{v();Ne();_e();Xet=Ot((r,t)=>r/t),gf=zt(is,Xet),xf={kernelName:is,backendName:"cpu",kernelFunc:gf}});function Wx(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,p=a.complexTensorInfos.imag,l=[n,s],c=b.sizeFromShape(l),u=b.getTypedArrayFromDType("float32",c),m=b.getTypedArrayFromDType("float32",c);for(let x=0;x<n;x++){let y=lo({inputs:{x:i},backend:e,attrs:{begin:[x,0],size:[1,s]}}),C=lo({inputs:{x:p},backend:e,attrs:{begin:[x,0],size:[1,s]}}),S=Ae({inputs:{real:y,imag:C},backend:e}),{real:I,imag:$}=jet(S,t,e),A=k.mergeRealAndImagArrays(I,$);for(let F=0;F<s;F++){let _=k.getComplexWithIndex(A,F);u[x*s+F]=_.real,m[x*s+F]=_.imag}e.disposeIntermediateTensorInfo(y),e.disposeIntermediateTensorInfo(C),e.disposeIntermediateTensorInfo(S)}let f=e.makeTensorInfo(l,"float32",u),h=e.makeTensorInfo(l,"float32",m),g=Ae({inputs:{real:f,imag:h},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}function jet(r,t,e){let o=b.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(Yet(o)){let i=wS(s,a,o,t,e),p=[r.shape[0],r.shape[1]];if(t){let l=e.makeTensorInfo(p,"float32",i.real),c=e.makeTensorInfo(p,"float32",i.imag),u=e.makeTensorInfo([],"float32",b.createScalarValue(o,"float32")),m=Qe({inputs:{x:u},backend:e}),f=xf.kernelFunc({inputs:{a:l,b:u},backend:e}),h=xf.kernelFunc({inputs:{a:c,b:m},backend:e}),g=e.data.get(f.dataId).values,x=e.data.get(h.dataId).values;return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),{real:g,imag:x}}return i}else{let i=k.mergeRealAndImagArrays(s,a),p=Zet(i,o,t);return k.splitRealAndImagArrays(p)}}function Yet(r){return(r&r-1)===0}function wS(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=k.mergeRealAndImagArrays(r,t),a=e/2,i=k.complexWithEvenIndex(s),p=i.real,l=i.imag,c=[p.length],u=n.makeTensorInfo(c,"float32",p),m=n.makeTensorInfo(c,"float32",l),f=Ae({inputs:{real:u,imag:m},backend:n}),h=k.complexWithOddIndex(s),g=h.real,x=h.imag,y=[g.length],C=n.makeTensorInfo(y,"float32",g),S=n.makeTensorInfo(y,"float32",x),I=Ae({inputs:{real:C,imag:S},backend:n}),$=wS(p,l,a,o,n),A=$.real,F=$.imag,_=[A.length],M=n.makeTensorInfo(_,"float32",A),B=n.makeTensorInfo(_,"float32",F),z=Ae({inputs:{real:M,imag:B},backend:n}),W=wS(g,x,a,o,n),H=W.real,K=W.imag,q=[H.length],Q=n.makeTensorInfo(q,"float32",H),J=n.makeTensorInfo(q,"float32",K),Y=Ae({inputs:{real:Q,imag:J},backend:n}),tt=k.exponents(e,o),ot=[tt.real.length],nt=n.makeTensorInfo(ot,"float32",tt.real),it=n.makeTensorInfo(ot,"float32",tt.imag),st=Ae({inputs:{real:nt,imag:it},backend:n}),lt=cl({inputs:{a:st,b:Y},backend:n}),at=nn({inputs:{a:z,b:lt},backend:n}),mt=ef({inputs:{a:z,b:lt},backend:n}),xt=so({inputs:{input:at},backend:n}),St=so({inputs:{input:mt},backend:n}),Nt=an({inputs:{input:at},backend:n}),_t=an({inputs:{input:mt},backend:n}),Bt=ga({inputs:[xt,St],backend:n,attrs:{axis:0}}),Zt=ga({inputs:[Nt,_t],backend:n,attrs:{axis:0}}),re=n.data.get(Bt.dataId).values,ie=n.data.get(Zt.dataId).values;return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(C),n.disposeIntermediateTensorInfo(S),n.disposeIntermediateTensorInfo(I),n.disposeIntermediateTensorInfo(M),n.disposeIntermediateTensorInfo(B),n.disposeIntermediateTensorInfo(z),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(J),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(nt),n.disposeIntermediateTensorInfo(it),n.disposeIntermediateTensorInfo(st),n.disposeIntermediateTensorInfo(lt),n.disposeIntermediateTensorInfo(at),n.disposeIntermediateTensorInfo(mt),n.disposeIntermediateTensorInfo(xt),n.disposeIntermediateTensorInfo(Nt),n.disposeIntermediateTensorInfo(St),n.disposeIntermediateTensorInfo(_t),n.disposeIntermediateTensorInfo(Bt),n.disposeIntermediateTensorInfo(Zt),{real:re,imag:ie}}function Zet(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let p=k.exponent(n*i,t,e),l=k.getComplexWithIndex(r,i);s+=l.real*p.real-l.imag*p.imag,a+=l.real*p.imag+l.imag*p.real}e&&(s/=t,a/=t),k.assignToTypedArray(o,s,a,n)}return o}var SS=d(()=>{v();ll();Pn();Gx();on();zc();ul();il();yf();ca();rf();});function Qet(r){let{inputs:t,backend:e}=r,{input:o}=t,n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=Dt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Wx(i,!1,e),l=Dt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),l}var qz,Kz=d(()=>{v();SS();We();qz={kernelName:"FFT",backendName:"cpu",kernelFunc:Qet}});function bf(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||b.inferDtype(n),i=b.getArrayFromDType(a,b.sizeFromShape(o));return Jet(i,n,a),t.makeTensorInfo(o,a,i)}function Jet(r,t,e){r.fill(t)}var Xz,Ux=d(()=>{v();Xz={kernelName:ei,backendName:"cpu",kernelFunc:bf}});var jz,Yz=d(()=>{v();jz={kernelName:ri,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=b.getTypedArrayFromDType(o.dtype,b.sizeFromShape(o.shape)),[a,i,p,l]=o.shape,c=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*p*i*l;for(let h=0;h<i;h++){let g=h*(p*l);for(let x=0;x<p;x++){let y=x*l;for(let C=0;C<l;C++){let S=Math.round(p-x-1),I=f+g+y+C,$=c[I];if(S>=0&&S<p){let A=S*l,F=f+g+A+C;$=c[F]}s[I]=$}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}}});var trt,ert,Zz,Qz=d(()=>{v();Ne();_e();trt=Ot((r,t)=>Math.floor(r/t)),ert=zt(us,trt,null,"int32"),Zz={kernelName:us,backendName:"cpu",kernelFunc:ert}});function rrt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:h}=o,g=yS({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m}});if(a){let x=g;if(c==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let y=Dt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=nn({inputs:{a:g,b:y},backend:e}),e.disposeIntermediateTensorInfo(y)}else g=nn({inputs:{a:g,b:a},backend:e});e.disposeIntermediateTensorInfo(x)}if(f){let x=g;if(c==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let y=Dt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=Cl(e,g,f,y,h),e.disposeIntermediateTensorInfo(y)}else g=Cl(e,g,f,i,h);e.disposeIntermediateTensorInfo(x)}return g}var Jz,tW=d(()=>{v();Mx();ll();bS();We();Jz={kernelName:zs,backendName:"cpu",kernelFunc:rrt}});function ort(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:h}=o,g=CS({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m}});if(a){let x=g;g=nn({inputs:{a:g,b:a},backend:e}),e.disposeIntermediateTensorInfo(x)}if(f){let x=g;g=Cl(e,g,f,i,h),e.disposeIntermediateTensorInfo(x)}return g}var eW,rW=d(()=>{v();Mx();ll();TS();eW={kernelName:Ws,backendName:"cpu",kernelFunc:ort}});function nrt(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=b.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[p,l,c,u]=k.prepareAndValidate(o,n);if(l===0)return e.makeTensorInfo(p,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),h=zh(m,f,o.dtype,l,i,c,u,o.shape,s);return e.makeTensorInfo(p,o.dtype,h.values)}var oW,nW=d(()=>{v();gT();oW={kernelName:si,backendName:"cpu",kernelFunc:nrt}});function srt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;Z([n,s],"gatherV2");let p=b.parseAxisParam(a,n.shape)[0],l=e.data.get(s.dataId).values,c=n.shape[p];for(let I=0;I<l.length;++I){let $=l[I];b.assert($<=c-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${c-1}]`)}let u=i;i==null&&(u=0);let m=b.sizeFromShape(s.shape),f=k.segment_util.collectGatherOpShapeInfo(n,s,p,u),h=Dt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=Dt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),x=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],y=e.bufferSync(g),C=e.bufferSync(h),S=Wh(C,y,x);return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,S.dtype,S.values)}var sW,aW=d(()=>{v();ht();xT();We();sW={kernelName:ni,backendName:"cpu",kernelFunc:srt}});function art(r){let{inputs:t,backend:e}=r,{input:o}=t,n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=Dt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Wx(i,!0,e),l=Dt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),l}var iW,pW=d(()=>{v();SS();We();iW={kernelName:ai,backendName:"cpu",kernelFunc:art}});var irt,lW,cW=d(()=>{v();Ut();irt=Ct(ds,r=>Number.isFinite(r)?1:0,"bool"),lW={kernelName:ds,backendName:"cpu",kernelFunc:irt}});var prt,uW,mW=d(()=>{v();Ut();prt=Ct(hs,r=>Math.abs(r)===1/0?1:0,"bool"),uW={kernelName:hs,backendName:"cpu",kernelFunc:prt}});var lrt,fW,dW=d(()=>{v();Ut();lrt=Ct(gs,r=>Number.isNaN(r)?1:0,"bool"),fW={kernelName:gs,backendName:"cpu",kernelFunc:lrt}});function crt(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=Uh(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var hW,gW=d(()=>{v();vT();hW={kernelName:li,backendName:"cpu",kernelFunc:crt}});var urt,xW,yW=d(()=>{v();Ut();urt=Ct(bs,r=>Math.log1p(r)),xW={kernelName:bs,backendName:"cpu",kernelFunc:urt}});var mrt,frt,bW,CW=d(()=>{v();Ne();_e();mrt=Ot((r,t)=>r&&t),frt=zt(Cs,mrt,null,"bool"),bW={kernelName:Cs,backendName:"cpu",kernelFunc:frt}});var drt,TW,wW=d(()=>{v();Ut();drt=Ct(Ts,r=>r?0:1,"bool"),TW={kernelName:Ts,backendName:"cpu",kernelFunc:drt}});var hrt,grt,SW,IW=d(()=>{v();Ne();_e();hrt=Ot((r,t)=>r||t),grt=zt(ws,hrt,null,"bool"),SW={kernelName:ws,backendName:"cpu",kernelFunc:grt}});function xrt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;Z(n,"LRN");let l=n.shape[3],c=l-1,u=e.data.get(n.dataId).values,m=b.sizeFromShape(n.shape),f=new Float32Array(m);function h(g){let x=g%l,y=g-x+Math.max(0,x-s),C=g-x+Math.min(x+s,c),S=0;for(;y<=C;y++){let I=u[y];S+=I*I}return S}for(let g=0;g<m;g++){let x=h(g),y=u[g]*Math.pow(a+i*x,-p);f[g]=y}return e.makeTensorInfo(n.shape,n.dtype,f)}var NW,vW=d(()=>{v();ht();NW={kernelName:"LRN",backendName:"cpu",kernelFunc:xrt}});function yrt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:l,beta:c}=o;Z(a,"LRNGrad");let u=b.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,h=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,x=new Float32Array(u),y=u;for(let C=0;C<y;C++){let S=C%m,I=C-S+Math.max(0,S-i),$=C-S+Math.min(m,S+i+1),A=0;for(let F=I;F<$;F++)A+=Math.pow(h[F],2);A=l*A+p;for(let F=I;F<$;F++){let _=-2*l*c*h[F]*g[C]/A;C===F&&(_+=Math.pow(A,-c)),_*=f[C],x[F]+=_}}return e.makeTensorInfo(a.shape,n.dtype,x)}var kW,EW=d(()=>{v();ht();kW={kernelName:tu,backendName:"cpu",kernelFunc:yrt}});function IS(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,p=n.shape,l=p.length,c=b.parseAxisParam(s,p),u=c,m=k.getAxesPermutation(u,l),f=i.data.get(n.dataId).values;if(m!=null){let I=new Array(l);for(let $=0;$<I.length;$++)I[$]=p[m[$]];f=Nc(f,p,n.dtype,m,I),u=k.getInnerMostAxes(u.length,l),p=I}Z(n,"max"),k.assertAxesAreInnerMostDims("max",u,l);let[h,g]=k.computeOutAndReduceShapes(p,u),x=b.sizeFromShape(g),y=Hh(f,x,h,n.dtype),C=i.write(y,h,n.dtype),S=h;return a&&(S=k.expandShapeToKeepDim(h,c)),{dataId:C,shape:S,dtype:n.dtype}}var $W,NS=d(()=>{v();v();v();ht();$T();qh();$W={kernelName:"Max",backendName:"cpu",kernelFunc:IS}});function brt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Z(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;b.assert(k.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=k.computePool2DInfo(n.shape,s,a,l,i,p),u;if(c.filterWidth===1&&c.filterHeight===1&&b.arraysEqual(c.inShape,c.outShape))u=Qe({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=b.computeStrides(n.shape),h=Gc(m,n.shape,n.dtype,f,c,"max");u=e.makeTensorInfo(c.outShape,n.dtype,h.values)}return u}var RW,AW=d(()=>{v();ht();ha();on();RW={kernelName:ui,backendName:"cpu",kernelFunc:brt}});function Crt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o;Z(n,"maxPool3d");let c=k.computePool3DInfo(n.shape,s,a,1,i,p,l),u=e.data.get(n.dataId).values,m=Vx(u,n.shape,n.dtype,b.computeStrides(n.shape),c,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var DW,FW=d(()=>{v();ht();ha();DW={kernelName:mi,backendName:"cpu",kernelFunc:Crt}});function Trt(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:l}=o;Z([n,s],"maxPool3DGrad");let c=k.computePool3DInfo(s.shape,a,i,1,p,l),u=e.bufferSync(s),m=AG(u,c),f=c.strideDepth,h=c.strideHeight,g=c.strideWidth,x=c.dilationDepth,y=c.dilationHeight,C=c.dilationWidth,S=c.effectiveFilterDepth,I=c.effectiveFilterHeight,$=c.effectiveFilterWidth,A=S-1-c.padInfo.front,F=$-1-c.padInfo.left,_=I-1-c.padInfo.top,M=ct(s.shape,"float32"),B=e.bufferSync(n);for(let z=0;z<c.batchSize;++z)for(let W=0;W<c.inChannels;++W)for(let H=0;H<c.inDepth;++H)for(let K=0;K<c.inHeight;++K)for(let q=0;q<c.inWidth;++q){let Q=H-A,J=K-_,Y=q-F,tt=0;for(let ot=0;ot<S;ot+=x){let nt=(Q+ot)/f;if(!(nt<0||nt>=c.outDepth||Math.floor(nt)!==nt))for(let it=0;it<I;it+=y){let st=(J+it)/h;if(!(st<0||st>=c.outHeight||Math.floor(st)!==st))for(let lt=0;lt<$;lt+=C){let at=(Y+lt)/g;if(at<0||at>=c.outWidth||Math.floor(at)!==at)continue;let mt=S*I*$-1-m.get(z,nt,st,at,W),xt=ot*I*$+it*$+lt,St=mt===xt?1:0;if(St===0)continue;let Nt=B.get(z,nt,st,at,W);tt+=Nt*St}}}M.set(tt,z,H,K,q,W)}return e.makeTensorInfo(M.shape,M.dtype,M.values)}var _W,OW=d(()=>{v();ht();ha();_W={kernelName:ru,backendName:"cpu",kernelFunc:Trt}});function wrt(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;Z([s,a],"maxPoolGrad");let{filterSize:p,strides:l,pad:c,dimRoundingMode:u}=o,m=k.computePool2DInfo(i.shape,p,l,1,c,u),f=e.data.get(i.dataId).values,h=ct(m.outShape,i.dtype,Bx(f,i.shape,i.dtype,m).values),g=m.strideHeight,x=m.strideWidth,y=m.dilationHeight,C=m.dilationWidth,S=m.effectiveFilterHeight,I=m.effectiveFilterWidth,$=I-1-m.padInfo.left,A=S-1-m.padInfo.top,F=ct(i.shape,"float32"),_=e.data.get(n.dataId).values,M=ct(n.shape,"float32",_);for(let B=0;B<m.batchSize;++B)for(let z=0;z<m.inChannels;++z)for(let W=0;W<m.inHeight;++W)for(let H=0;H<m.inWidth;++H){let K=W-A,q=H-$,Q=0;for(let J=0;J<S;J+=y){let Y=(K+J)/g;if(!(Y<0||Y>=m.outHeight||Math.floor(Y)!==Y))for(let tt=0;tt<I;tt+=C){let ot=(q+tt)/x;if(ot<0||ot>=m.outWidth||Math.floor(ot)!==ot)continue;let nt=S*I-1-h.get(B,Y,ot,z),it=J*I+tt,st=nt===it?1:0;if(st===0)continue;let lt=M.get(B,Y,ot,z);Q+=lt*st}}F.set(Q,B,W,H,z)}return e.makeTensorInfo(F.shape,F.dtype,F.values)}var PW,LW=d(()=>{v();ht();ha();PW={kernelName:eu,backendName:"cpu",kernelFunc:wrt}});function MW(r,t,e,o,n){let s=b.computeStrides(t),a=Gc(r,t,e,s,n,"max"),i=Bx(r,t,e,n,!0,o);return[a.values,i.values]}var BW=d(()=>{v();ha();});var VW,GW=d(()=>{v();v();ht();BW();VW={kernelName:fi,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;Z(o,"MaxPoolWithArgmax");let l=p.data.get(o.dataId).values,c=k.computePool2DInfo(o.shape,n,s,[1,1],a),[u,m]=MW(l,o.shape,o.dtype,i,c),f=p.write(u,c.outShape,o.dtype),h=p.write(m,c.outShape,o.dtype);return[{dataId:f,shape:c.outShape,dtype:o.dtype},{dataId:h,shape:c.outShape,dtype:"int32"}]}}});function Srt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=b.parseAxisParam(s,n.shape),l=k.computeOutAndReduceShapes(n.shape,i)[1],c=b.sizeFromShape(l),u=[],m=e.makeTensorInfo([],"float32",new Float32Array([c]));u.push(m);let f=ao({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});u.push(f);let h=gf({inputs:{a:f,b:m},backend:e});u.push(h);let g=Un({inputs:{x:h},backend:e,attrs:{axis:s,keepDims:a}});return u.forEach(x=>e.disposeIntermediateTensorInfo(x)),g}var zW,WW=d(()=>{v();pl();yf();Wc();zW={kernelName:di,backendName:"cpu",kernelFunc:Srt}});function Irt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;Z(n,"min");let i=b.parseAxisParam(s,n.shape),p=i,l=k.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=ae({inputs:{x:n},backend:e,attrs:{perm:l}}),p=k.getInnerMostAxes(p.length,n.shape.length)),k.assertAxesAreInnerMostDims("min",p,c.shape.length);let[u,m]=k.computeOutAndReduceShapes(c.shape,p),f=b.sizeFromShape(m),h=b.makeZerosTypedArray(b.sizeFromShape(u),c.dtype),g=e.data.get(c.dataId).values;for(let y=0;y<h.length;++y){let C=y*f,S=g[C];for(let I=0;I<f;++I){let $=g[C+I];(Number.isNaN($)||$<S)&&(S=$)}h[y]=S}l!=null&&e.disposeIntermediateTensorInfo(c);let x=e.makeTensorInfo(u,c.dtype,h);if(a){let y=k.expandShapeToKeepDim(u,i),C=Dt({inputs:{x},backend:e,attrs:{shape:y}});return e.disposeIntermediateTensorInfo(x),C}return x}var UW,HW=d(()=>{v();ht();We();$r();UW={kernelName:"Min",backendName:"cpu",kernelFunc:Irt}});function Nrt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;Z(n,"mirrorPad");let i=s.map((S,I)=>S[0]+n.shape[I]+S[1]),p=s.map(S=>S[0]),l=s.map((S,I)=>S[0]+n.shape[I]),c=a==="reflect"?0:1,u=e.data.get(n.dataId).values,m=n.shape.length,f=b.computeStrides(n.shape),h=b.sizeFromShape(i),g=i.length,x=b.computeStrides(i),y=b.getTypedArrayFromDType(n.dtype,h);for(let S=0;S<h;S++){let I=b.indexToLoc(S,g,x);for(let A=0;A<g;A++)I[A]<p[A]?I[A]=p[A]*2-I[A]-c:I[A]>=l[A]&&(I[A]=(l[A]-1)*2-I[A]+c);I=I.map((A,F)=>A-p[F]);let $=b.locToIndex(I,m,f);y[S]=u[$]}return{dataId:e.write(y,i,n.dtype),shape:i,dtype:n.dtype}}var qW,KW=d(()=>{v();ht();qW={kernelName:hi,backendName:"cpu",kernelFunc:Nrt}});var vrt,krt,XW,jW=d(()=>{v();Ne();_e();vrt=Ot(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),krt=zt("Mod",vrt),XW={kernelName:"Mod",backendName:"cpu",kernelFunc:krt}});function vS(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let p=b.parseAxisParam([i],n.shape),l=IS({inputs:{x:n},backend:e,attrs:{reductionIndices:p,keepDims:!1}}),c=k.expandShapeToKeepDim(l.shape,p),u=Dt({inputs:{x:l},backend:e,attrs:{shape:c}}),m=ef({inputs:{a:n,b:u},backend:e}),f=uT({inputs:{x:m},backend:e}),h=Un({inputs:{x:f},backend:e,attrs:{axis:p,keepDims:!1}}),g=Dt({inputs:{x:h},backend:e,attrs:{shape:c}}),x=gf({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),x}var YW,kS=d(()=>{v();Gh();NS();yf();We();rf();Wc();YW={kernelName:Wi,backendName:"cpu",kernelFunc:vS}});function Ert(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;Z(n,"multinomial");let p=i?n:vS({inputs:{logits:n},backend:e,attrs:{dim:-1}}),l=p.shape[0],c=p.shape[1],u=e.data.get(p.dataId).values,m=[l,s],f=b.makeZerosTypedArray(b.sizeFromShape(m),"int32");for(let h=0;h<l;++h){let g=h*c,x=new Float32Array(c-1);x[0]=u[g];for(let S=1;S<x.length;++S)x[S]=x[S-1]+u[g+S];let y=ZW.alea(a.toString()),C=h*s;for(let S=0;S<s;++S){let I=y();f[C+S]=x.length;for(let $=0;$<x.length;$++)if(I<x[$]){f[C+S]=$;break}}}return i||e.disposeIntermediateTensorInfo(p),e.makeTensorInfo(m,"int32",f)}var ZW,QW,JW=d(()=>{v();ZW=Jx(Vb());ht();kS();QW={kernelName:xi,backendName:"cpu",kernelFunc:Ert}});function Rrt(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o;Z(n,"NonMaxSuppression");let l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,{selectedIndices:u}=$rt(l,c,a,i,p);return e.makeTensorInfo([u.length],"int32",new Int32Array(u))}var $rt,t4,e4=d(()=>{v();ht();$rt=Be.nonMaxSuppressionV3Impl;t4={kernelName:yi,backendName:"cpu",kernelFunc:Rrt}});function Drt(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:l}=o;Z(n,"NonMaxSuppressionPadded");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=Art(c,u,a,i,p,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Art,r4,o4=d(()=>{v();ht();Art=Be.nonMaxSuppressionV4Impl;r4={kernelName:bi,backendName:"cpu",kernelFunc:Drt}});function _rt(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:l}=o;Z(n,"NonMaxSuppressionWithScore");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,m=a,f=i,h=p,g=l,{selectedIndices:x,selectedScores:y}=Frt(c,u,m,f,h,g);return[e.makeTensorInfo([x.length],"int32",new Int32Array(x)),e.makeTensorInfo([y.length],"float32",new Float32Array(y))]}var Frt,n4,s4=d(()=>{v();ht();Frt=Be.nonMaxSuppressionV5Impl;n4={kernelName:Ci,backendName:"cpu",kernelFunc:_rt}});function Ort(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o;Z(n,"oneHot");let l=b.sizeFromShape(n.shape),c=new Float32Array(l*a);c.fill(p);let u=e.data.get(n.dataId).values;for(let m=0;m<l;++m)u[m]>=0&&u[m]<a&&(c[m*a+u[m]]=i);return e.makeTensorInfo([...n.shape,a],s,c)}var a4,i4=d(()=>{v();ht();a4={kernelName:wi,backendName:"cpu",kernelFunc:Ort}});function Cf(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=so({inputs:{input:o},backend:e}),s=Cf({inputs:{x:n},backend:e}),a=an({inputs:{input:o},backend:e}),i=Cf({inputs:{x:a},backend:e}),p=Ae({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return bf({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var p4,ES=d(()=>{v();Pn();Ux();zc();il();p4={kernelName:ap,backendName:"cpu",kernelFunc:Cf}});function l4(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=so({inputs:{input:o},backend:e}),s=l4({inputs:{x:n},backend:e}),a=an({inputs:{input:o},backend:e}),i=Cf({inputs:{x:a},backend:e}),p=Ae({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return bf({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var c4,u4=d(()=>{v();Pn();Ux();zc();il();ES();c4={kernelName:Ti,backendName:"cpu",kernelFunc:l4}});function $S(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Uc({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{b.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),b.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let u=Uc({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(u),u}),l=ga({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var m4,RS=d(()=>{v();Gx();zx();m4={kernelName:Si,backendName:"cpu",kernelFunc:$S}});function Prt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;Z(n,"pad");let i=s.map((C,S)=>C[0]+n.shape[S]+C[1]),p=s.map(C=>C[0]),l=e.data.get(n.dataId).values,c=b.sizeFromShape(n.shape),u=n.shape.length,m=b.computeStrides(n.shape),f=b.sizeFromShape(i),h=i.length,g=b.computeStrides(i),x=b.getTypedArrayFromDType(n.dtype,f);a!==0&&x.fill(a);for(let C=0;C<c;C++){let I=b.indexToLoc(C,u,m).map((A,F)=>A+p[F]),$=b.locToIndex(I,h,g);x[$]=l[C]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var Hx,AS=d(()=>{v();ht();Hx={kernelName:Ii,backendName:"cpu",kernelFunc:Prt}});var Lrt,Mrt,f4,d4=d(()=>{v();Ne();_e();Lrt=Ot((r,t)=>Math.pow(r,t)),Mrt=zt("Pow",Lrt),f4={kernelName:"Pow",backendName:"cpu",kernelFunc:Mrt}});function Brt(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(y=>e.data.get(y.dataId).values),l=n.map(y=>y.shape),c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values,[m,f,h]=Kh(p,l,c,s.shape,s.dtype,u,a.shape,i),g=m.map(y=>e.makeTensorInfo([y.length],"int32",y)),x=e.makeTensorInfo(h,s.dtype,f);return g.concat([x])}var h4,g4=d(()=>{v();VT();h4={kernelName:Ei,backendName:"cpu",kernelFunc:Brt}});function Vrt(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values,m=i.map(x=>e.data.get(x.dataId).values),f=i.map(x=>x.shape),[h,g]=Xh(l,n.shape,c,s.shape,s.dtype,u,a.shape,m,f,p);return e.makeTensorInfo(h,s.dtype,g)}var x4,y4=d(()=>{v();zT();x4={kernelName:$i,backendName:"cpu",kernelFunc:Vrt}});function Grt(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=jh(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var b4,C4=d(()=>{v();WT();b4={kernelName:Ri,backendName:"cpu",kernelFunc:Grt}});var zrt,T4,w4=d(()=>{v();Ut();zrt=Ct(ks,r=>1/r),T4={kernelName:ks,backendName:"cpu",kernelFunc:zrt}});function Wrt(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;Z(n,"resizeBilinear");let p=b.computeStrides(n.shape),[l,c]=i,[u,m,f,h]=n.shape,g=e.data.get(n.dataId).values,x=new Float32Array(b.sizeFromShape([u,l,c,h])),y=[s&&l>1?m-1:m,s&&c>1?f-1:f],C=[s&&l>1?l-1:l,s&&c>1?c-1:c],S=0,I=y[0]/C[0],$=y[1]/C[1];for(let A=0;A<u;A++)for(let F=0;F<l;F++){let _;a?_=I*(F+.5)-.5:_=I*F;let M=Math.max(0,Math.floor(_)),B=_-M,z=Math.min(m-1,Math.ceil(_)),W=A*p[0]+M*p[1],H=A*p[0]+z*p[1];for(let K=0;K<c;K++){let q;a?q=$*(K+.5)-.5:q=$*K;let Q=Math.max(0,Math.floor(q)),J=q-Q,Y=Math.min(f-1,Math.ceil(q)),tt=W+Q*p[2],ot=H+Q*p[2],nt=W+Y*p[2],it=H+Y*p[2];for(let st=0;st<h;st++){let lt=g[tt+st],at=g[ot+st],mt=g[nt+st],xt=g[it+st],St=lt+(mt-lt)*J,Nt=at+(xt-at)*J,_t=St+(Nt-St)*B;x[S++]=_t}}}return e.makeTensorInfo([u,l,c,h],"float32",x)}var S4,I4=d(()=>{v();ht();S4={kernelName:_i,backendName:"cpu",kernelFunc:Wrt}});function Urt(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;Z([s,n],"resizeBilinearGrad");let i=b.computeStrides(n.shape),[p,l,c,u]=n.shape,[,m,f]=s.shape,h=new Float32Array(p*l*c*u),g=[a&&m>1?l-1:l,a&&f>1?c-1:c],x=[a&&m>1?m-1:m,a&&f>1?f-1:f],y=g[0]/x[0],C=g[1]/x[1],S=e.data.get(s.dataId).values,I=0;for(let $=0;$<p;$++){let A=$*i[0];for(let F=0;F<m;F++){let _=F*y,M=Math.floor(_),B=Math.min(Math.ceil(_),l-1),z=A+M*i[1],W=A+B*i[1],H=_-M,K=1-H;for(let q=0;q<f;q++){let Q=q*C,J=Math.floor(Q),Y=Math.min(Math.ceil(Q),c-1),tt=Q-J,ot=1-tt,nt=z+J*i[2],it=z+Y*i[2],st=W+J*i[2],lt=W+Y*i[2],at=K*ot,mt=K*tt,xt=H*ot,St=H*tt;for(let Nt=0;Nt<u;Nt++){let _t=S[I++];h[nt+Nt]+=_t*at,h[it+Nt]+=_t*mt,h[st+Nt]+=_t*xt,h[lt+Nt]+=_t*St}}}}return e.makeTensorInfo([p,c,l,u],"float32",h)}var N4,v4=d(()=>{v();ht();N4={kernelName:nu,backendName:"cpu",kernelFunc:Urt}});function Hrt(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;Z(n,"resizeNearestNeighbor");let p=b.computeStrides(n.shape),[l,c]=i,[u,m,f,h]=n.shape,g=e.data.get(n.dataId).values,x=new Float32Array(u*l*c*h),y=[s&&l>1?m-1:m,s&&c>1?f-1:f],C=[s&&l>1?l-1:l,s&&c>1?c-1:c],S=y[0]/C[0],I=y[1]/C[1],$=0;for(let A=0;A<u;A++){let F=A*p[0];for(let _=0;_<l;_++){let M=a?S*(_+.5):S*_,B=Math.min(m-1,s?Math.round(M):Math.floor(M));a&&(B=Math.max(0,B));let z=F+B*p[1];for(let W=0;W<c;W++){let H=a?I*(W+.5):I*W,K=Math.min(f-1,s?Math.round(H):Math.floor(H));a&&(K=Math.max(0,K));let q=z+K*p[2];for(let Q=0;Q<h;Q++){let J=g[q+Q];x[$++]=J}}}}return e.makeTensorInfo([u,l,c,h],n.dtype,x)}var k4,E4=d(()=>{v();ht();k4={kernelName:Fi,backendName:"cpu",kernelFunc:Hrt}});function qrt(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;Z([s,n],"resizeNearestNeighborGrad");let i=b.computeStrides(n.shape),p=b.computeStrides(s.shape),[l,c,u,m]=n.shape,[,f,h]=s.shape,g=new Float32Array(l*c*u*m),x=e.data.get(s.dataId).values,y=[a&&f>1?c-1:c,a&&h>1?u-1:u],C=[a&&f>1?f-1:f,a&&h>1?h-1:h],S=y[0]/C[0],I=y[1]/C[1],$=1/S,A=1/I,F=Math.ceil($)*2+2,_=Math.ceil(A)*2+2;for(let M=0;M<l;M++){let B=M*i[0];for(let z=0;z<c;z++){let W=B+z*i[1],H=Math.floor(z*$),K=Math.floor(H-F/2);for(let q=0;q<u;q++){let Q=W+q*i[2],J=Math.floor(q*A),Y=Math.floor(J-_/2);for(let tt=0;tt<m;tt++){let ot=0;for(let nt=0;nt<F;nt++){let it=nt+K;if(it<0||it>=f)continue;let st=B+it*p[1],lt=it*S,at=Math.min(c-1,a?Math.round(lt):Math.floor(lt));if(z===at)for(let mt=0;mt<_;mt++){let xt=mt+Y;if(xt<0||xt>=h)continue;let St=st+xt*p[2],Nt=xt*I,_t=Math.min(u-1,a?Math.round(Nt):Math.floor(Nt));q===_t&&(ot+=x[St+tt])}}g[Q+tt]=ot}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var $4,R4=d(()=>{v();ht();$4={kernelName:ou,backendName:"cpu",kernelFunc:qrt}});function Krt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;Z(n,"reverse");let a=n.shape.length,i=b.parseAxisParam(s,n.shape);if(a===0)return Qe({inputs:{x:n},backend:e});let p=new Ht(n.shape,n.dtype),l=e.bufferSync(n);for(let c=0;c<p.size;c++){let u=p.indexToLoc(c),m=u.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),p.set(l.get(...m),...u)}return e.makeTensorInfo(p.shape,p.dtype,p.values)}var A4,D4=d(()=>{v();ht();on();A4={kernelName:Oi,backendName:"cpu",kernelFunc:Krt}});var F4,_4=d(()=>{v();F4={kernelName:ip,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=b.getTypedArrayFromDType(o.dtype,b.sizeFromShape(o.shape)),[l,c,u,m]=o.shape,[f,h]=k.getImageCenter(a,c,u),g=255,x=Math.sin(n),y=Math.cos(n),C=i.data.get(o.dataId).values;for(let I=0;I<l;I++){let $=I*u*c*m;for(let A=0;A<c;A++){let F=A*(u*m);for(let _=0;_<u;_++){let M=_*m;for(let B=0;B<m;B++){let z=[l,A,_,B],W=z[2],H=z[1],K=(W-f)*y-(H-h)*x,q=(W-f)*x+(H-h)*y;K=Math.round(K+f),q=Math.round(q+h);let Q=s;if(typeof s!="number"&&(B===3?Q=g:Q=s[B]),K>=0&&K<u&&q>=0&&q<c){let Y=q*(u*m),tt=K*m,ot=$+Y+tt+B;Q=C[ot]}let J=$+F+M+B;p[J]=Q}}}}return{dataId:i.write(p,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}}});var Xrt,O4,P4=d(()=>{v();Ut();Xrt=Ct(Rs,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),O4={kernelName:Rs,backendName:"cpu",kernelFunc:Xrt}});function jrt(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:l,strides:c,outputSize:u}=k.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),h=e.bufferSync(s),g=Mn(f,h,a,u,l,p,i,c,0,m);return e.makeTensorInfo(a,g.dtype,g.values)}var L4,M4=d(()=>{v();Yh();L4={kernelName:Pi,backendName:"cpu",kernelFunc:jrt}});function Yrt(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function Zrt(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function B4(r,t,e,o,n,s){let a=b.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let p=r.slice(i*o,(i+1)*o),l=i*n;for(let c=0;c<n;++c)a[l+c]=s==="left"?Yrt(p,t[c+l]):Zrt(p,t[c+l])}return a}var V4=d(()=>{v();});function Qrt(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,l=B4(i,p,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",l)}var G4,z4=d(()=>{v();V4();G4={kernelName:Li,backendName:"cpu",kernelFunc:Qrt}});function Jrt(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;Z([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=de(n.dtype,s.dtype),u=b.makeZerosTypedArray(b.sizeFromShape(n.shape),c),m=0,f=a===0||a>1||n.shape.length===1?1:b.sizeFromShape(n.shape.slice(1));for(let h=0;h<i.length;h++)for(let g=0;g<f;g++)i[h]===1?u[m++]=p[h]:u[m++]=l[h];return e.makeTensorInfo(n.shape,c,u)}var W4,U4=d(()=>{v();ht();W4={kernelName:Mi,backendName:"cpu",kernelFunc:Jrt}});var tot,eot,rot,H4,q4=d(()=>{v();Ut();tot=k.SELU_SCALEALPHA,eot=k.SELU_SCALE,rot=Ct(Ds,r=>r>=0?eot*r:tot*(Math.exp(r)-1)),H4={kernelName:Ds,backendName:"cpu",kernelFunc:rot}});var oot,K4,X4=d(()=>{v();Ut();oot=Ct(_s,r=>r<0?-1:r>0?1:0),K4={kernelName:_s,backendName:"cpu",kernelFunc:oot}});var not,j4,Y4=d(()=>{v();Ut();not=Ct("Sin",r=>Math.sin(r)),j4={kernelName:"Sin",backendName:"cpu",kernelFunc:not}});var sot,Z4,Q4=d(()=>{v();Ut();sot=Ct(Fs,r=>Math.sinh(r)),Z4={kernelName:Fs,backendName:"cpu",kernelFunc:sot}});var aot,J4,iot,tU,eU=d(()=>{v();Ut();aot=11920928955078125e-23,J4=Math.log(aot)+2,iot=Ct(Ps,r=>{let t=r>-J4,e=r<J4,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),tU={kernelName:Ps,backendName:"cpu",kernelFunc:iot}});function pot(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;Z([n],"spaceToBatchND");let i=b.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let A=1+s.length;A<n.shape.length;++A)p.push([0,0]);let l=Hx.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=k.getReshaped(l.shape,s,i,!1),u=k.getPermuted(c.length,s.length,!1),m=k.getReshapedPermuted(l.shape,s,i,!1),g=Dt({inputs:{x:l},backend:e,attrs:{shape:c}}),C=ae({inputs:{x:g},backend:e,attrs:{perm:u}}),$=Dt({inputs:{x:C},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(C),$}var rU,oU=d(()=>{v();ht();AS();We();$r();rU={kernelName:Gi,backendName:"cpu",kernelFunc:pot}});function lot(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[u,m,f,h,g]=Qh(i,o.shape,o.dtype,p,n.dtype,l,c);return[e.makeTensorInfo(m,o.dtype,u),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([h.length],"bool",new Uint8Array(h.map(x=>Number(x)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var nU,sU=d(()=>{v();XT();nU={kernelName:Ui,backendName:"cpu",kernelFunc:lot}});function cot(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,p=Array.from(e.data.get(s.dataId).values),[l,c,u]=Jh(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,l),e.makeTensorInfo([u.length],s.dtype,new Int32Array(u))]}var aU,iU=d(()=>{v();jT();aU={kernelName:Hi,backendName:"cpu",kernelFunc:cot}});function uot(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[l,c]=vc(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,l)}var pU,lU=d(()=>{v();tg();pU={kernelName:qi,backendName:"cpu",kernelFunc:uot}});function mot(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[l,c]=vc(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,l)}var cU,uU=d(()=>{v();tg();cU={kernelName:Ki,backendName:"cpu",kernelFunc:mot}});function fot(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:l,sliceSize:c,strides:u,outputSize:m}=k.calculateShapes(s,n,i),f=!1,h=e.bufferSync(n),g;switch(s.dtype){case"bool":{let x=e.bufferSync(s),y=!!e.data.get(a.dataId).values[0];g=Mn(h,x,i,m,c,l,p,u,y,f);break}case"float32":{let x=e.bufferSync(s),y=e.data.get(a.dataId).values[0];g=Mn(h,x,i,m,c,l,p,u,y,f);break}case"int32":{let x=e.bufferSync(s),y=e.data.get(a.dataId).values[0];g=Mn(h,x,i,m,c,l,p,u,y,f);break}case"string":{let x=e.bufferSync(s),y=b.decodeString(e.data.get(a.dataId).values[0]);g=Mn(h,x,i,m,c,l,p,u,y,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,g.dtype,g.values)}var mU,fU=d(()=>{v();Yh();mU={kernelName:Xi,backendName:"cpu",kernelFunc:fot}});function dot(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=b.parseAxisParam(a,n.shape)[0],p=k.prepareSplitSize(n,s,i),l=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(u=>{let m=[...c];m[i]=u;let f=lo({inputs:{x:n},backend:e,attrs:{begin:l,size:m}});return l[i]+=u,f})}var dU,hU=d(()=>{v();v();ca();dU={kernelName:zi,backendName:"cpu",kernelFunc:dot}});var gU,xU=d(()=>{v();ht();gU={kernelName:su,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;Z(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let p=n[i];s[i]=p*p}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}}});var hot,yU,bU=d(()=>{v();Ut();hot=Ct(Vs,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),yU={kernelName:Vs,backendName:"cpu",kernelFunc:hot}});function got(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:l,ellipsisMask:c,newAxisMask:u,shrinkAxisMask:m}=o;Z(n,"stridedSlice");let{finalShapeSparse:f,finalShape:h,isIdentity:g,sliceDim0:x,isSimpleSlice:y,begin:C,end:S,strides:I}=$e.sliceInfo(n.shape,s,a,i,p,l,c,u,m),$;if(g)$=Dt({inputs:{x:n},backend:e,attrs:{shape:h}});else if(x||y){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let A=$e.computeOutShape(C,S,I),F=lo({inputs:{x:n},backend:e,attrs:{begin:C,size:A}});$=Dt({inputs:{x:F},backend:e,attrs:{shape:h}}),e.disposeIntermediateTensorInfo(F)}else{let A=e.bufferSync(n),F=eg(f,A,I,C);$=e.makeTensorInfo(h,F.dtype,F.values)}return $}var CU,TU=d(()=>{v();ht();We();ca();JT();CU={kernelName:ji,backendName:"cpu",kernelFunc:got}});function xot(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:l}=o,{data:c,dataSplits:u}=t,m=e.data.get(c.dataId).values,f=e.data.get(u.dataId).values,[h,g]=rg(m,f,n,s,a,i,p,l);return[e.makeTensorInfo([h.length],"string",h),e.makeTensorInfo(u.shape,"int32",g)]}var wU,SU=d(()=>{v();ew();wU={kernelName:Yi,backendName:"cpu",kernelFunc:xot}});function yot(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values[0],[l,c,u]=og(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(u))]}var IU,NU=d(()=>{v();rw();IU={kernelName:Zi,backendName:"cpu",kernelFunc:yot}});function bot(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=ng(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var vU,kU=d(()=>{v();ow();vU={kernelName:Qi,backendName:"cpu",kernelFunc:bot}});var Cot,EU,$U=d(()=>{v();Ut();Cot=Ct("Tan",r=>Math.tan(r)),EU={kernelName:"Tan",backendName:"cpu",kernelFunc:Cot}});var Tot,RU,AU=d(()=>{v();Ut();Tot=Ct(Bs,r=>Math.tanh(r)),RU={kernelName:Bs,backendName:"cpu",kernelFunc:Tot}});function wot(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;Z(n,"tile");let a=sg(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var DU,FU=d(()=>{v();ht();sw();DU={kernelName:dn,backendName:"cpu",kernelFunc:wot}});function Sot(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;Z(n,"topk");let i=e.data.get(n.dataId).values,[p,l]=ag(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(p.shape,p.dtype,p.values),e.makeTensorInfo(l.shape,l.dtype,l.values)]}var _U,OU=d(()=>{v();ht();aw();_U={kernelName:ep,backendName:"cpu",kernelFunc:Sot}});function Iot(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:l}=e,[c,u,m,f]=n.shape,[h,g]=l??[u,m],x=[c,h,g,f],y=b.computeStrides(n.shape),C=y[0],S=y[1],I=y[2],$=b.computeStrides(x),A=$[0],F=$[1],_=$[2],M=b.getTypedArrayFromDType(n.dtype,b.sizeFromShape(x));M.fill(p);let B=o.data.get(n.dataId).values,z=o.data.get(s.dataId).values;for(let H=0;H<c;++H){let K=s.shape[0]===1?z:z.subarray(H*8,H*8+8);for(let q=0;q<h;++q)for(let Q=0;Q<g;++Q)for(let J=0;J<f;++J){let Y,tt=K[6]*Q+K[7]*q+1;if(tt===0)continue;let ot=(K[0]*Q+K[1]*q+K[2])/tt,nt=(K[3]*Q+K[4]*q+K[5])/tt,it=PU(ot,m,i),st=PU(nt,u,i);switch(a){case"nearest":Y=$ot(B,u,m,C,S,I,H,st,it,J,p);break;case"bilinear":Y=Rot(B,u,m,C,S,I,H,st,it,J,p);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let lt=H*A+q*F+Q*_+J;M[lt]=Y}return o.makeTensorInfo(x,n.dtype,M)}return{dataId:o.write(M,x,n.dtype),shape:n.shape,dtype:n.dtype}}function PU(r,t,e){switch(e){case"reflect":return Not(r,t);case"wrap":return vot(r,t);case"nearest":return Eot(r,t);default:return kot(r,t)}}function Not(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return b.clamp(0,e,t-1)}function vot(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return b.clamp(0,e,t-1)}function kot(r,t){return r}function Eot(r,t){return b.clamp(0,r,t-1)}function Tf(r,t,e,o,n,s,a,i,p,l,c){let u=a*o+i*n+p*s+l;return 0<=i&&i<t&&0<=p&&p<e?r[u]:c}function $ot(r,t,e,o,n,s,a,i,p,l,c){let u=Math.round(i),m=Math.round(p);return Tf(r,t,e,o,n,s,a,u,m,l,c)}function Rot(r,t,e,o,n,s,a,i,p,l,c){let u=Math.floor(i),m=Math.floor(p),f=u+1,h=m+1,g=(h-p)*Tf(r,t,e,o,n,s,a,u,m,l,c)+(p-m)*Tf(r,t,e,o,n,s,a,u,h,l,c),x=(h-p)*Tf(r,t,e,o,n,s,a,f,m,l,c)+(p-m)*Tf(r,t,e,o,n,s,a,f,h,l,c);return(f-i)*g+(i-u)*x}var LU,MU=d(()=>{v();LU={kernelName:rp,backendName:"cpu",kernelFunc:Iot}});function Aot(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;Z(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:p,indices:l}=ig(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var BU,VU=d(()=>{v();ht();iw();BU={kernelName:op,backendName:"cpu",kernelFunc:Aot}});function Dot(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],p=new Array(a-1),l=0;for(let f=0;f<a;f++)f!==s&&(p[l++]=n.shape[f]);let c=new Array(a).fill(0),u=n.shape.slice();u[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){c[s]=f;let h=lo({inputs:{x:n},backend:e,attrs:{begin:c,size:u}});m[f]=Dt({inputs:{x:h},backend:e,attrs:{shape:p}}),e.disposeIntermediateTensorInfo(h)}return m}var GU,zU=d(()=>{v();We();ca();GU={kernelName:np,backendName:"cpu",kernelFunc:Dot}});function Fot(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;Z(n,"unsortedSegmentSum");let i=n.shape.length,p=s.shape.length,l=[],c=[],u=i-p,m=s;for(let h=0;h<u;++h){let g=Uc({inputs:{input:m},backend:e,attrs:{dim:h+1}});m=g,c.push(g)}for(let h=0;h<a;++h){let g=b.createScalarValue(h,"int32"),x=e.makeTensorInfo([],"int32",g),y=lT({inputs:{a:x,b:m},backend:e}),C=ao({inputs:{x:y},backend:e,attrs:{dtype:"float32"}}),S=cl({inputs:{a:C,b:n},backend:e}),I=Un({inputs:{x:S},backend:e,attrs:{axis:0,keepDims:!1}});l.push(I),c.push(x),c.push(y),c.push(C),c.push(S),c.push(I)}let f=$S({inputs:l,backend:e,attrs:{axis:0}});return c.forEach(h=>e.disposeIntermediateTensorInfo(h)),f}var WU,UU=d(()=>{v();ht();pl();Vh();zx();ul();RS();Wc();WU={kernelName:sp,backendName:"cpu",kernelFunc:Fot}});var _ot,HU=d(()=>{v();aG();eT();pG();cG();ll();mG();dG();gG();yG();CG();wG();IG();vG();EG();RG();FG();OG();LG();BG();xS();GG();WG();HG();KG();pl();aT();jG();Pn();ZG();Gx();bS();rz();nz();az();pz();cz();mz();dz();gz();yz();Cz();wz();Iz();TS();kz();$z();Az();Fz();Oz();Lz();Vz();iS();zz();Vh();Uz();Gh();zx();fT();Kz();Ux();Yz();hT();Qz();tW();rW();nW();aW();bT();TT();on();pW();zc();cW();mW();dW();lS();ST();NT();gW();ET();yW();CW();wW();IW();vW();EW();NS();AT();AW();FW();OW();LW();GW();WW();HW();FT();KW();jW();JW();ul();OT();e4();o4();s4();LT();i4();u4();RS();AS();d4();uS();BT();g4();y4();C4();il();yf();w4();fS();hS();We();I4();v4();E4();R4();D4();_4();P4();HT();M4();z4();U4();q4();Zh();X4();Y4();Q4();ca();kS();eU();oU();sU();iU();lU();uU();fU();hU();YT();xU();QT();bU();TU();SU();NU();kU();rf();Wc();$U();AU();FU();OU();MU();$r();VU();zU();UU();ES();_ot=[sG,HD,iG,lG,YD,uG,fG,hG,xG,bG,TG,SG,NG,kG,$G,DG,_G,PG,MG,nG,VG,zG,UG,qG,jD,ZD,XG,qD,YG,JG,tz,ez,oz,sz,iz,lz,uz,fz,hz,xz,bz,Tz,Sz,Nz,vz,Ez,Rz,Dz,_z,Pz,Bz,QV,Gz,QD,Wz,JD,Hz,tF,qz,Xz,jz,eF,Zz,Jz,eW,oW,sW,rF,oF,KD,iW,QG,lW,uW,fW,JV,nF,sF,hW,aF,xW,bW,TW,SW,NW,kW,$W,iF,RW,DW,_W,PW,VW,zW,UW,pF,qW,XW,QW,lF,cF,t4,r4,n4,uF,a4,c4,m4,Hx,f4,tG,fF,h4,x4,b4,XD,xf,T4,eG,rG,oG,S4,N4,k4,$4,A4,F4,O4,xF,L4,G4,W4,H4,bF,K4,j4,Z4,CF,YW,tU,rU,nU,aU,pU,cU,mU,dU,wF,gU,SF,yU,CU,wU,IU,vU,IF,Mz,EU,RU,DU,_U,LU,mF,BU,GU,WU,p4];for(let r of _ot)Ll(r)});var qU=d(()=>{ZV();HU();});var DS=d(()=>{K$();v();zA();jV();qU()});var FS,KU,wf,_S,Pot,Lot,jU,YU,XU,qx,Mot,Kx,ZU=d(()=>{DS();FS={contours:"Identity",onsets:"Identity_2",frames:"Identity_1"},KU=1,wf=22050,_S=256,Pot=Math.floor(wf/_S),Lot=2,jU=wf*Lot-_S,YU=30,XU=Math.floor(YU/2),qx=YU*_S,Mot=jU-qx,Kx=class{constructor(t){if(qx%2!==0)throw new Error(`OVERLAP_LENGTH_FRAMES is not divisible by 2! Is ${qx}`);this.model=typeof t=="string"?Th(t):t}adjustNoteStart(t,e){return t.map(o=>({startTimeSeconds:o.startTimeSeconds+e,durationSeconds:o.durationSeconds,pitch_midi:o.pitchMidi,amplitude:o.amplitude,pitchBends:o.pitchBends}))}async evaluateSingleFrame(t,e){let o=await this.model,n=At(t,e,1),s=o.execute(n,[FS.frames,FS.onsets,FS.contours]);return[s[0],s[1],s[2]]}async prepareData(t){let e=$u([gr([Math.floor(qx/2)],"float32"),Me(t)]);return[Sr(Gd.frame(e,jU,Mot,!0,0),-1),t.length]}unwrapOutput(t){let e=t;e=t.slice([0,XU,0],[-1,t.shape[1]-2*XU,-1]);let o=e.shape;return e.reshape([o[0]*o[1],o[2]])}async evaluateModel(t,e,o){let n;if(t instanceof Float32Array)n=t;else{if(t.sampleRate!==wf)throw new Error(`Input audio buffer is not at correct sample rate! Is ${t.sampleRate}. Should be ${wf}`);if(t.numberOfChannels!==KU)throw new Error(`Input audio buffer is not mono! Number of channels is ${t.numberOfChannels}. Should be ${KU}`);n=t.getChannelData(0)}let[s,a]=await this.prepareData(n),i=Math.floor(a*(Pot/wf)),p=0;for(let l=0;l<s.shape[0];++l){o(l/s.shape[0]);let[c,u,m]=await this.evaluateSingleFrame(s,l),f=this.unwrapOutput(c),h=this.unwrapOutput(u),g=this.unwrapOutput(m),x=f.shape[0];if(!(p>=i)){if(x+p>=i){let y=i-p;f=f.slice([0,0],[y,-1]),h=h.slice([0,0],[y,-1]),g=g.slice([0,0],[y,-1])}p+=x,e(await f.array(),await h.array(),await g.array())}}o(1)}}});var QU=d(()=>{});function nH(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}function qot(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function Kot(r){let[t,e,o]=r.reduce((a,i)=>{let[p,l,c]=i.reduce((u,m)=>[u[0]+m,u[1]+m*m,u[2]+1],[0,0,0]);return[a[0]+p,a[1]+l,a[2]+c]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function LS(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function Xot(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function jot(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function Yot(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function Zot(r){return r!==null}function Qot(r,t,e,o){if(e){let n=tH(e)-Xx;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=tH(o)-Xx;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function Jot(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let p=Array(i).fill(Array(t[0].length).fill(0)).concat(t),l=p.slice(i),c=p.slice(0,-i);if(l.length!==c.length)throw new Error(`nPlus length !== minusN length: ${l.length} !== ${c.length}`);return l.map((u,m)=>u.map((f,h)=>f-c[m][h]))}),n=Xot(o);n=n.map(i=>i.map(p=>Math.max(p,0))),n=n.map((i,p)=>p<e?i.fill(0):i);let s=LS(r),a=LS(n);return n=n.map(i=>i.map(p=>s*p/a)),Yot([r,n])}function sH(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,p=!0,l=11){let c=o;if(c===null){let[C,S]=Kot(r);c=C+S}let u=r.length;Qot(t,r,a,i);let m=t;s&&(m=Jot(t,r));let f=m.map(C=>C.map(()=>0));jot(m).forEach(([C,S])=>{f[C][S]=m[C][S]});let[h,g]=qot(f,e);h.reverse(),g.reverse();let x=r.map(C=>C.slice()),y=h.map((C,S)=>{let I=g[S];if(C>=u-1)return null;let $=C+1,A=0;for(;$<u-1&&A<l;)x[$][I]<c?A+=1:A=0,$+=1;if($-=A,$-C<=n)return null;for(let _=C;_<$;++_)x[_][I]=0,I<OS&&(x[_][I+1]=0),I>0&&(x[_][I-1]=0);let F=r.slice(C,$).reduce((_,M)=>_+M[I],0)/($-C);return{startFrame:C,durationFrames:$-C,pitchMidi:I+Xx,amplitude:F}}).filter(Zot);if(p===!0)for(;LS(x)>c;){let[C,S]=x.reduce((M,B,z)=>{let W=nH(B);return B[W]>x[M[0]][M[1]]?[z,W]:M},[0,0]);x[C][S]=0;let I=C+1,$=0;for(;I<u-1&&$<l;)x[I][S]<c?$+=1:$=0,x[I][S]=0,S<OS&&(x[I][S+1]=0),S>0&&(x[I][S-1]=0),I+=1;let A=I-1-$;for(I=C-1,$=0;I>0&&$<l;)x[I][S]<c?$+=1:$=0,x[I][S]=0,S<OS&&(x[I][S+1]=0),S>0&&(x[I][S-1]=0),I-=1;let F=I+1+$;if(F<0)throw new Error(`iStart is not positive! value: ${F}`);if(A>=u)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${A}, ${u})`);let _=r.slice(F,A).reduce((M,B)=>M+B[S],0)/(A-F);A-F<=n||y.push({startFrame:F,durationFrames:A-F,pitchMidi:S+Xx,amplitude:_})}return y}function aH(r,t,e=25){let o=e*2+1,n=tnt(o,5);return t.map(s=>{let a=Math.floor(Math.round(ent(s.pitchMidi))),i=Math.max(a-e,0),p=Math.min(JU,a+e+1),l=n.slice(Math.max(0,e-a),o-Math.max(0,a-(JU-e-1))),c=r.slice(s.startFrame,s.startFrame+s.durationFrames).map(f=>f.slice(i,p).map((h,g)=>h*l[g])),u=e-Math.max(0,e-a),m=Hot(c).map(f=>f-u);return Object.assign(Object.assign({},s),{pitchBends:m})})}var Xx,jx,eH,Sf,Bot,rH,Vot,Got,OS,oH,zot,Wot,JU,tH,Uot,PS,Hot,tnt,ent,iH,pH=d(()=>{QU();Xx=21,jx=22050,eH=2,Sf=256,Bot=Math.floor(jx/Sf),rH=Bot*eH,Vot=jx*eH-Sf,Got=Sf/jx*(rH-Vot/Sf)+.0018,OS=87,oH=3,zot=27.5,Wot=88,JU=Wot*oH,tH=r=>12*(Math.log2(r)-Math.log2(440))+69,Uot=r=>440*2**((r-69)/12),PS=r=>r*Sf/jx-Got*Math.floor(r/rH);Hot=r=>r.map(t=>nH(t));tnt=(r,t)=>Array.from(Array(r).keys()).map(e=>Math.exp(-1*(e-(r-1)/2)**2/(2*t**2))),ent=r=>12*oH*Math.log2(Uot(r)/zot);iH=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:PS(t.startFrame),durationSeconds:PS(t.startFrame+t.durationFrames)-PS(t.startFrame)}))});var rnt=Fr(()=>{DS();v();ZU();pH();self.BasicPitchLib={tf:Um,BasicPitch:Kx,outputToNotesPoly:sH,addPitchBendsToNoteEvents:aH,noteFramesToTime:iH}});rnt();})();
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/add_n.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/atan2.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/basic_lstm_cell.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/conv3d.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/dense_bincount.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/diag.js:
@tensorflow/tfjs-core/dist/ops/dilation2d.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/ops/dot.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/eye.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/logical_or.js:
@tensorflow/tfjs-core/dist/ops/logical_xor.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/ops/mod.js:
@tensorflow/tfjs-core/dist/ops/moments.js:
@tensorflow/tfjs-core/dist/ops/multinomial.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/prod.js:
@tensorflow/tfjs-core/dist/ops/rand.js:
@tensorflow/tfjs-core/dist/ops/random_gamma.js:
@tensorflow/tfjs-core/dist/ops/random_normal.js:
@tensorflow/tfjs-core/dist/ops/random_uniform.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/reverse_1d.js:
@tensorflow/tfjs-core/dist/ops/reverse_2d.js:
@tensorflow/tfjs-core/dist/ops/reverse_3d.js:
@tensorflow/tfjs-core/dist/ops/reverse_4d.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/spectral/fft.js:
@tensorflow/tfjs-core/dist/ops/spectral/ifft.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squared_difference.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/truncated_normal.js:
@tensorflow/tfjs-core/dist/ops/unique.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/where_async.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/linalg/band_part.js:
@tensorflow/tfjs-core/dist/ops/linalg/gram_schmidt.js:
@tensorflow/tfjs-core/dist/ops/linalg/qr.js:
@tensorflow/tfjs-core/dist/ops/loss_ops_utils.js:
@tensorflow/tfjs-core/dist/ops/losses/absolute_difference.js:
@tensorflow/tfjs-core/dist/ops/losses/huber_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/log_loss.js:
@tensorflow/tfjs-core/dist/ops/losses/mean_squared_error.js:
@tensorflow/tfjs-core/dist/ops/losses/sigmoid_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/losses/softmax_cross_entropy.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/public/chained_ops/abs.js:
@tensorflow/tfjs-core/dist/public/chained_ops/acos.js:
@tensorflow/tfjs-core/dist/public/chained_ops/acosh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/add.js:
@tensorflow/tfjs-core/dist/public/chained_ops/all.js:
@tensorflow/tfjs-core/dist/public/chained_ops/any.js:
@tensorflow/tfjs-core/dist/public/chained_ops/arg_max.js:
@tensorflow/tfjs-core/dist/public/chained_ops/arg_min.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as_scalar.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as_type.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as1d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as3d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as4d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/as5d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/asin.js:
@tensorflow/tfjs-core/dist/public/chained_ops/asinh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atan2.js:
@tensorflow/tfjs-core/dist/public/chained_ops/atanh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/public/chained_ops/batchnorm.js:
@tensorflow/tfjs-core/dist/public/chained_ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cast.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ceil.js:
@tensorflow/tfjs-core/dist/public/chained_ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/public/chained_ops/concat.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv1d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv2d_transpose.js:
@tensorflow/tfjs-core/dist/public/chained_ops/conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cos.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cosh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cumsum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/public/chained_ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/dilation2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/div_no_nan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/div.js:
@tensorflow/tfjs-core/dist/public/chained_ops/dot.js:
@tensorflow/tfjs-core/dist/public/chained_ops/elu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/erf.js:
@tensorflow/tfjs-core/dist/public/chained_ops/exp.js:
@tensorflow/tfjs-core/dist/public/chained_ops/expand_dims.js:
@tensorflow/tfjs-core/dist/public/chained_ops/expm1.js:
@tensorflow/tfjs-core/dist/public/chained_ops/fft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/flatten.js:
@tensorflow/tfjs-core/dist/public/chained_ops/floor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/floorDiv.js:
@tensorflow/tfjs-core/dist/public/chained_ops/gather.js:
@tensorflow/tfjs-core/dist/public/chained_ops/greater_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/greater.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ifft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/irfft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_finite.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_inf.js:
@tensorflow/tfjs-core/dist/public/chained_ops/is_nan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/less_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/less.js:
@tensorflow/tfjs-core/dist/public/chained_ops/local_response_normalization.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_softmax.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log.js:
@tensorflow/tfjs-core/dist/public/chained_ops/log1p.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_and.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_not.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_or.js:
@tensorflow/tfjs-core/dist/public/chained_ops/logical_xor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mat_mul.js:
@tensorflow/tfjs-core/dist/public/chained_ops/max.js:
@tensorflow/tfjs-core/dist/public/chained_ops/maximum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mean.js:
@tensorflow/tfjs-core/dist/public/chained_ops/min.js:
@tensorflow/tfjs-core/dist/public/chained_ops/minimum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mirror_pad.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/mul.js:
@tensorflow/tfjs-core/dist/public/chained_ops/neg.js:
@tensorflow/tfjs-core/dist/public/chained_ops/norm.js:
@tensorflow/tfjs-core/dist/public/chained_ops/not_equal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/one_hot.js:
@tensorflow/tfjs-core/dist/public/chained_ops/ones_like.js:
@tensorflow/tfjs-core/dist/public/chained_ops/pad.js:
@tensorflow/tfjs-core/dist/public/chained_ops/pow.js:
@tensorflow/tfjs-core/dist/public/chained_ops/prelu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/prod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reciprocal.js:
@tensorflow/tfjs-core/dist/public/chained_ops/relu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/relu6.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reshape_as.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reshape.js:
@tensorflow/tfjs-core/dist/public/chained_ops/resize_bilinear.js:
@tensorflow/tfjs-core/dist/public/chained_ops/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/public/chained_ops/reverse.js:
@tensorflow/tfjs-core/dist/public/chained_ops/rfft.js:
@tensorflow/tfjs-core/dist/public/chained_ops/round.js:
@tensorflow/tfjs-core/dist/public/chained_ops/rsqrt.js:
@tensorflow/tfjs-core/dist/public/chained_ops/selu.js:
@tensorflow/tfjs-core/dist/public/chained_ops/separable_conv2d.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sigmoid.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sign.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sin.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sinh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/slice.js:
@tensorflow/tfjs-core/dist/public/chained_ops/softmax.js:
@tensorflow/tfjs-core/dist/public/chained_ops/softplus.js:
@tensorflow/tfjs-core/dist/public/chained_ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/public/chained_ops/split.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sqrt.js:
@tensorflow/tfjs-core/dist/public/chained_ops/square.js:
@tensorflow/tfjs-core/dist/public/chained_ops/squared_difference.js:
@tensorflow/tfjs-core/dist/public/chained_ops/squeeze.js:
@tensorflow/tfjs-core/dist/public/chained_ops/stack.js:
@tensorflow/tfjs-core/dist/public/chained_ops/step.js:
@tensorflow/tfjs-core/dist/public/chained_ops/strided_slice.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sub.js:
@tensorflow/tfjs-core/dist/public/chained_ops/sum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tan.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tanh.js:
@tensorflow/tfjs-core/dist/public/chained_ops/tile.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_bool.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_float.js:
@tensorflow/tfjs-core/dist/public/chained_ops/to_int.js:
@tensorflow/tfjs-core/dist/public/chained_ops/topk.js:
@tensorflow/tfjs-core/dist/public/chained_ops/transpose.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unique.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/public/chained_ops/unstack.js:
@tensorflow/tfjs-core/dist/public/chained_ops/where.js:
@tensorflow/tfjs-core/dist/public/chained_ops/zeros_like.js:
@tensorflow/tfjs-core/dist/public/chained_ops/register_all_chained_ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-core/dist/ops/ops_for_converter.js:
@tensorflow/tfjs-converter/dist/executor/tensor_utils.js:
@tensorflow/tfjs-converter/dist/executor/tensor_list.js:
@tensorflow/tfjs-converter/dist/executor/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/executors/hash_table_executor.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-cpu/dist/base.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fused_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/All.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Any.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-cpu/dist/utils/pool_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fft_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Min.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Select.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-cpu/dist/index.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/test_util.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/acos.js:
@tensorflow/tfjs-core/dist/ops/acosh.js:
@tensorflow/tfjs-core/dist/ops/asin.js:
@tensorflow/tfjs-core/dist/ops/asinh.js:
@tensorflow/tfjs-core/dist/ops/atan.js:
@tensorflow/tfjs-core/dist/ops/atanh.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/ceil.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/expm1.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/is_finite.js:
@tensorflow/tfjs-core/dist/ops/is_inf.js:
@tensorflow/tfjs-core/dist/ops/is_nan.js:
@tensorflow/tfjs-core/dist/ops/linspace.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/log_sigmoid.js:
@tensorflow/tfjs-core/dist/ops/max_pool_with_argmax.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/pool.js:
@tensorflow/tfjs-core/dist/ops/rand_util.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reciprocal.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sign.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/slice1d.js:
@tensorflow/tfjs-core/dist/ops/slice2d.js:
@tensorflow/tfjs-core/dist/ops/slice3d.js:
@tensorflow/tfjs-core/dist/ops/slice4d.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/spectral/irfft.js:
@tensorflow/tfjs-core/dist/ops/spectral/rfft.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/strided_slice.js:
@tensorflow/tfjs-core/dist/ops/tan.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor2d.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/ops/tensor5d.js:
@tensorflow/tfjs-core/dist/ops/tensor6d.js:
@tensorflow/tfjs-core/dist/ops/topk.js:
@tensorflow/tfjs-core/dist/ops/variable.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/boolean_mask.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/moving_average.js:
@tensorflow/tfjs-core/dist/ops/scatter_nd.js:
@tensorflow/tfjs-core/dist/ops/sparse_to_dense.js:
@tensorflow/tfjs-core/dist/ops/gather_nd.js:
@tensorflow/tfjs-core/dist/ops/dropout.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/ops/confusion_matrix.js:
@tensorflow/tfjs-core/dist/math.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer_constructors.js:
@tensorflow/tfjs-core/dist/train.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-converter/dist/operations/executors/utils.js:
@tensorflow/tfjs-converter/dist/operations/operation_mapper.js:
@tensorflow/tfjs-converter/dist/operations/executors/arithmetic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/basic_math_executor.js:
@tensorflow/tfjs-converter/dist/executor/tensor_array.js:
@tensorflow/tfjs-converter/dist/operations/executors/control_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/convolution_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/creation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/dynamic_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/evaluation_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/graph_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/image_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/logical_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/matrices_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/normalization_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/reduction_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/slice_join_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/spectral_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/transformation_executor.js:
@tensorflow/tfjs-converter/dist/operations/operation_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_executor.js:
@tensorflow/tfjs-converter/dist/executor/graph_model.js:
@tensorflow/tfjs-converter/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/dropout_util.js:
@tensorflow/tfjs-core/dist/ops/signal_ops_util.js:
@tensorflow/tfjs-core/dist/ops/in_top_k.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/ops/signal/hamming_window.js:
@tensorflow/tfjs-core/dist/ops/signal/hann_window.js:
@tensorflow/tfjs-core/dist/ops/signal/frame.js:
@tensorflow/tfjs-core/dist/ops/signal/stft.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/register.js:
@tensorflow/tfjs-converter/dist/operations/custom_op/node_value_impl.js:
@tensorflow/tfjs-converter/dist/executor/model_analysis.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/webgl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Square.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_args.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/meshgrid.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_mean.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/string/string_n_grams.js:
@tensorflow/tfjs-core/dist/ops/string/string_split.js:
@tensorflow/tfjs-core/dist/ops/string/string_to_hash_bucket_fast.js:
@tensorflow/tfjs-core/dist/public/chained_ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-converter/dist/flags.js:
@tensorflow/tfjs-converter/dist/operations/executors/sparse_executor.js:
@tensorflow/tfjs-converter/dist/operations/executors/string_executor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-cpu/dist/backend_cpu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/arg_min.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/ops/setdiff1d_async.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
@tensorflow/tfjs-core/dist/public/chained_ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/euclidean_norm.js:
@tensorflow/tfjs-core/dist/ops/search_sorted.js:
@tensorflow/tfjs-core/dist/ops/lower_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_gather.js:
@tensorflow/tfjs-core/dist/ops/ragged_tensor_to_tensor.js:
@tensorflow/tfjs-core/dist/ops/random_standard_normal.js:
@tensorflow/tfjs-core/dist/ops/upper_bound.js:
@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-converter/dist/operations/op_list/arithmetic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/basic_math.js:
@tensorflow/tfjs-converter/dist/operations/op_list/control.js:
@tensorflow/tfjs-converter/dist/operations/op_list/convolution.js:
@tensorflow/tfjs-converter/dist/operations/op_list/creation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/dynamic.js:
@tensorflow/tfjs-converter/dist/operations/op_list/evaluation.js:
@tensorflow/tfjs-converter/dist/operations/op_list/graph.js:
@tensorflow/tfjs-converter/dist/operations/op_list/hash_table.js:
@tensorflow/tfjs-converter/dist/operations/op_list/image.js:
@tensorflow/tfjs-converter/dist/operations/op_list/logical.js:
@tensorflow/tfjs-converter/dist/operations/op_list/matrices.js:
@tensorflow/tfjs-converter/dist/operations/op_list/normalization.js:
@tensorflow/tfjs-converter/dist/operations/op_list/reduction.js:
@tensorflow/tfjs-converter/dist/operations/op_list/slice_join.js:
@tensorflow/tfjs-converter/dist/operations/op_list/sparse.js:
@tensorflow/tfjs-converter/dist/operations/op_list/spectral.js:
@tensorflow/tfjs-converter/dist/operations/op_list/string.js:
@tensorflow/tfjs-converter/dist/operations/op_list/transformation.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/version.js:
@tensorflow/tfjs-converter/dist/version.js:
  (** @license See the LICENSE file. *)

@tensorflow/tfjs-converter/dist/data/compiled_api.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Round.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Step.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
