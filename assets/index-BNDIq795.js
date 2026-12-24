var wS=Object.defineProperty;var RS=(s,t,n)=>t in s?wS(s,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):s[t]=n;var gl=(s,t,n)=>RS(s,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var td={exports:{}},vl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function CS(){if($v)return vl;$v=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:s,type:a,key:u,ref:o!==void 0?o:null,props:c}}return vl.Fragment=t,vl.jsx=n,vl.jsxs=n,vl}var t_;function DS(){return t_||(t_=1,td.exports=CS()),td.exports}var k=DS(),ed={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_;function US(){if(e_)return me;e_=1;var s=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function x(O){return O===null||typeof O!="object"?null:(O=v&&O[v]||O["@@iterator"],typeof O=="function"?O:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function S(O,q,nt){this.props=O,this.context=q,this.refs=w,this.updater=nt||_}S.prototype.isReactComponent={},S.prototype.setState=function(O,q){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,q,"setState")},S.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function y(){}y.prototype=S.prototype;function U(O,q,nt){this.props=O,this.context=q,this.refs=w,this.updater=nt||_}var R=U.prototype=new y;R.constructor=U,M(R,S.prototype),R.isPureReactComponent=!0;var b=Array.isArray,A={H:null,A:null,T:null,S:null,V:null},D=Object.prototype.hasOwnProperty;function N(O,q,nt,at,_t,yt){return nt=yt.ref,{$$typeof:s,type:O,key:q,ref:nt!==void 0?nt:null,props:yt}}function P(O,q){return N(O.type,q,void 0,void 0,void 0,O.props)}function T(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function C(O){var q={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(nt){return q[nt]})}var F=/\/+/g;function V(O,q){return typeof O=="object"&&O!==null&&O.key!=null?C(""+O.key):q.toString(36)}function W(){}function K(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(W,W):(O.status="pending",O.then(function(q){O.status==="pending"&&(O.status="fulfilled",O.value=q)},function(q){O.status==="pending"&&(O.status="rejected",O.reason=q)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function Z(O,q,nt,at,_t){var yt=typeof O;(yt==="undefined"||yt==="boolean")&&(O=null);var Q=!1;if(O===null)Q=!0;else switch(yt){case"bigint":case"string":case"number":Q=!0;break;case"object":switch(O.$$typeof){case s:case t:Q=!0;break;case g:return Q=O._init,Z(Q(O._payload),q,nt,at,_t)}}if(Q)return _t=_t(O),Q=at===""?"."+V(O,0):at,b(_t)?(nt="",Q!=null&&(nt=Q.replace(F,"$&/")+"/"),Z(_t,q,nt,"",function(Rt){return Rt})):_t!=null&&(T(_t)&&(_t=P(_t,nt+(_t.key==null||O&&O.key===_t.key?"":(""+_t.key).replace(F,"$&/")+"/")+Q)),q.push(_t)),1;Q=0;var rt=at===""?".":at+":";if(b(O))for(var vt=0;vt<O.length;vt++)at=O[vt],yt=rt+V(at,vt),Q+=Z(at,q,nt,yt,_t);else if(vt=x(O),typeof vt=="function")for(O=vt.call(O),vt=0;!(at=O.next()).done;)at=at.value,yt=rt+V(at,vt++),Q+=Z(at,q,nt,yt,_t);else if(yt==="object"){if(typeof O.then=="function")return Z(K(O),q,nt,at,_t);throw q=String(O),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Q}function B(O,q,nt){if(O==null)return O;var at=[],_t=0;return Z(O,at,"","",function(yt){return q.call(nt,yt,_t++)}),at}function G(O){if(O._status===-1){var q=O._result;q=q(),q.then(function(nt){(O._status===0||O._status===-1)&&(O._status=1,O._result=nt)},function(nt){(O._status===0||O._status===-1)&&(O._status=2,O._result=nt)}),O._status===-1&&(O._status=0,O._result=q)}if(O._status===1)return O._result.default;throw O._result}var X=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function tt(){}return me.Children={map:B,forEach:function(O,q,nt){B(O,function(){q.apply(this,arguments)},nt)},count:function(O){var q=0;return B(O,function(){q++}),q},toArray:function(O){return B(O,function(q){return q})||[]},only:function(O){if(!T(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},me.Component=S,me.Fragment=n,me.Profiler=o,me.PureComponent=U,me.StrictMode=a,me.Suspense=p,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=A,me.__COMPILER_RUNTIME={__proto__:null,c:function(O){return A.H.useMemoCache(O)}},me.cache=function(O){return function(){return O.apply(null,arguments)}},me.cloneElement=function(O,q,nt){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var at=M({},O.props),_t=O.key,yt=void 0;if(q!=null)for(Q in q.ref!==void 0&&(yt=void 0),q.key!==void 0&&(_t=""+q.key),q)!D.call(q,Q)||Q==="key"||Q==="__self"||Q==="__source"||Q==="ref"&&q.ref===void 0||(at[Q]=q[Q]);var Q=arguments.length-2;if(Q===1)at.children=nt;else if(1<Q){for(var rt=Array(Q),vt=0;vt<Q;vt++)rt[vt]=arguments[vt+2];at.children=rt}return N(O.type,_t,void 0,void 0,yt,at)},me.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},me.createElement=function(O,q,nt){var at,_t={},yt=null;if(q!=null)for(at in q.key!==void 0&&(yt=""+q.key),q)D.call(q,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(_t[at]=q[at]);var Q=arguments.length-2;if(Q===1)_t.children=nt;else if(1<Q){for(var rt=Array(Q),vt=0;vt<Q;vt++)rt[vt]=arguments[vt+2];_t.children=rt}if(O&&O.defaultProps)for(at in Q=O.defaultProps,Q)_t[at]===void 0&&(_t[at]=Q[at]);return N(O,yt,void 0,void 0,null,_t)},me.createRef=function(){return{current:null}},me.forwardRef=function(O){return{$$typeof:h,render:O}},me.isValidElement=T,me.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:G}},me.memo=function(O,q){return{$$typeof:d,type:O,compare:q===void 0?null:q}},me.startTransition=function(O){var q=A.T,nt={};A.T=nt;try{var at=O(),_t=A.S;_t!==null&&_t(nt,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(tt,X)}catch(yt){X(yt)}finally{A.T=q}},me.unstable_useCacheRefresh=function(){return A.H.useCacheRefresh()},me.use=function(O){return A.H.use(O)},me.useActionState=function(O,q,nt){return A.H.useActionState(O,q,nt)},me.useCallback=function(O,q){return A.H.useCallback(O,q)},me.useContext=function(O){return A.H.useContext(O)},me.useDebugValue=function(){},me.useDeferredValue=function(O,q){return A.H.useDeferredValue(O,q)},me.useEffect=function(O,q,nt){var at=A.H;if(typeof nt=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return at.useEffect(O,q)},me.useId=function(){return A.H.useId()},me.useImperativeHandle=function(O,q,nt){return A.H.useImperativeHandle(O,q,nt)},me.useInsertionEffect=function(O,q){return A.H.useInsertionEffect(O,q)},me.useLayoutEffect=function(O,q){return A.H.useLayoutEffect(O,q)},me.useMemo=function(O,q){return A.H.useMemo(O,q)},me.useOptimistic=function(O,q){return A.H.useOptimistic(O,q)},me.useReducer=function(O,q,nt){return A.H.useReducer(O,q,nt)},me.useRef=function(O){return A.H.useRef(O)},me.useState=function(O){return A.H.useState(O)},me.useSyncExternalStore=function(O,q,nt){return A.H.useSyncExternalStore(O,q,nt)},me.useTransition=function(){return A.H.useTransition()},me.version="19.1.0",me}var n_;function em(){return n_||(n_=1,ed.exports=US()),ed.exports}var Kt=em(),nd={exports:{}},_l={},id={exports:{}},ad={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i_;function NS(){return i_||(i_=1,function(s){function t(B,G){var X=B.length;B.push(G);t:for(;0<X;){var tt=X-1>>>1,O=B[tt];if(0<o(O,G))B[tt]=G,B[X]=O,X=tt;else break t}}function n(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var G=B[0],X=B.pop();if(X!==G){B[0]=X;t:for(var tt=0,O=B.length,q=O>>>1;tt<q;){var nt=2*(tt+1)-1,at=B[nt],_t=nt+1,yt=B[_t];if(0>o(at,X))_t<O&&0>o(yt,at)?(B[tt]=yt,B[_t]=X,tt=_t):(B[tt]=at,B[nt]=X,tt=nt);else if(_t<O&&0>o(yt,X))B[tt]=yt,B[_t]=X,tt=_t;else break t}}return G}function o(B,G){var X=B.sortIndex-G.sortIndex;return X!==0?X:B.id-G.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var p=[],d=[],g=1,v=null,x=3,_=!1,M=!1,w=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function b(B){for(var G=n(d);G!==null;){if(G.callback===null)a(d);else if(G.startTime<=B)a(d),G.sortIndex=G.expirationTime,t(p,G);else break;G=n(d)}}function A(B){if(w=!1,b(B),!M)if(n(p)!==null)M=!0,D||(D=!0,V());else{var G=n(d);G!==null&&Z(A,G.startTime-B)}}var D=!1,N=-1,P=5,T=-1;function C(){return S?!0:!(s.unstable_now()-T<P)}function F(){if(S=!1,D){var B=s.unstable_now();T=B;var G=!0;try{t:{M=!1,w&&(w=!1,U(N),N=-1),_=!0;var X=x;try{e:{for(b(B),v=n(p);v!==null&&!(v.expirationTime>B&&C());){var tt=v.callback;if(typeof tt=="function"){v.callback=null,x=v.priorityLevel;var O=tt(v.expirationTime<=B);if(B=s.unstable_now(),typeof O=="function"){v.callback=O,b(B),G=!0;break e}v===n(p)&&a(p),b(B)}else a(p);v=n(p)}if(v!==null)G=!0;else{var q=n(d);q!==null&&Z(A,q.startTime-B),G=!1}}break t}finally{v=null,x=X,_=!1}G=void 0}}finally{G?V():D=!1}}}var V;if(typeof R=="function")V=function(){R(F)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,K=W.port2;W.port1.onmessage=F,V=function(){K.postMessage(null)}}else V=function(){y(F,0)};function Z(B,G){N=y(function(){B(s.unstable_now())},G)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_next=function(B){switch(x){case 1:case 2:case 3:var G=3;break;default:G=x}var X=x;x=G;try{return B()}finally{x=X}},s.unstable_requestPaint=function(){S=!0},s.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var X=x;x=B;try{return G()}finally{x=X}},s.unstable_scheduleCallback=function(B,G,X){var tt=s.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?tt+X:tt):X=tt,B){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=X+O,B={id:g++,callback:G,priorityLevel:B,startTime:X,expirationTime:O,sortIndex:-1},X>tt?(B.sortIndex=X,t(d,B),n(p)===null&&B===n(d)&&(w?(U(N),N=-1):w=!0,Z(A,X-tt))):(B.sortIndex=O,t(p,B),M||_||(M=!0,D||(D=!0,V()))),B},s.unstable_shouldYield=C,s.unstable_wrapCallback=function(B){var G=x;return function(){var X=x;x=G;try{return B.apply(this,arguments)}finally{x=X}}}}(ad)),ad}var a_;function LS(){return a_||(a_=1,id.exports=NS()),id.exports}var sd={exports:{}},Fn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var s_;function OS(){if(s_)return Fn;s_=1;var s=em();function t(p){var d="https://react.dev/errors/"+p;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)d+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(p,d,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:p,containerInfo:d,implementation:g}}var u=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,d){if(p==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Fn.createPortal=function(p,d){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(t(299));return c(p,d,null,g)},Fn.flushSync=function(p){var d=u.T,g=a.p;try{if(u.T=null,a.p=2,p)return p()}finally{u.T=d,a.p=g,a.d.f()}},Fn.preconnect=function(p,d){typeof p=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,a.d.C(p,d))},Fn.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},Fn.preinit=function(p,d){if(typeof p=="string"&&d&&typeof d.as=="string"){var g=d.as,v=h(g,d.crossOrigin),x=typeof d.integrity=="string"?d.integrity:void 0,_=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;g==="style"?a.d.S(p,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:v,integrity:x,fetchPriority:_}):g==="script"&&a.d.X(p,{crossOrigin:v,integrity:x,fetchPriority:_,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Fn.preinitModule=function(p,d){if(typeof p=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var g=h(d.as,d.crossOrigin);a.d.M(p,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&a.d.M(p)},Fn.preload=function(p,d){if(typeof p=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var g=d.as,v=h(g,d.crossOrigin);a.d.L(p,g,{crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Fn.preloadModule=function(p,d){if(typeof p=="string")if(d){var g=h(d.as,d.crossOrigin);a.d.m(p,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else a.d.m(p)},Fn.requestFormReset=function(p){a.d.r(p)},Fn.unstable_batchedUpdates=function(p,d){return p(d)},Fn.useFormState=function(p,d,g){return u.H.useFormState(p,d,g)},Fn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Fn.version="19.1.0",Fn}var r_;function PS(){if(r_)return sd.exports;r_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),sd.exports=OS(),sd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var o_;function zS(){if(o_)return _l;o_=1;var s=LS(),t=em(),n=PS();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)i+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,r=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(r=i.return),e=i.return;while(e)}return i.tag===3?r:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(c(e)!==e)throw Error(a(188))}function p(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var r=e,l=i;;){var f=r.return;if(f===null)break;var m=f.alternate;if(m===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===r)return h(f),e;if(m===l)return h(f),i;m=m.sibling}throw Error(a(188))}if(r.return!==l.return)r=f,l=m;else{for(var E=!1,z=f.child;z;){if(z===r){E=!0,r=f,l=m;break}if(z===l){E=!0,l=f,r=m;break}z=z.sibling}if(!E){for(z=m.child;z;){if(z===r){E=!0,r=m,l=f;break}if(z===l){E=!0,l=m,r=f;break}z=z.sibling}if(!E)throw Error(a(189))}}if(r.alternate!==l)throw Error(a(190))}if(r.tag!==3)throw Error(a(188));return r.stateNode.current===r?e:i}function d(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=d(e),i!==null)return i;e=e.sibling}return null}var g=Object.assign,v=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),_=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),w=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),y=Symbol.for("react.provider"),U=Symbol.for("react.consumer"),R=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),A=Symbol.for("react.suspense"),D=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),P=Symbol.for("react.lazy"),T=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),F=Symbol.iterator;function V(e){return e===null||typeof e!="object"?null:(e=F&&e[F]||e["@@iterator"],typeof e=="function"?e:null)}var W=Symbol.for("react.client.reference");function K(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===W?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case M:return"Fragment";case S:return"Profiler";case w:return"StrictMode";case A:return"Suspense";case D:return"SuspenseList";case T:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case _:return"Portal";case R:return(e.displayName||"Context")+".Provider";case U:return(e._context.displayName||"Context")+".Consumer";case b:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case N:return i=e.displayName||null,i!==null?i:K(e.type)||"Memo";case P:i=e._payload,e=e._init;try{return K(e(i))}catch{}}return null}var Z=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},tt=[],O=-1;function q(e){return{current:e}}function nt(e){0>O||(e.current=tt[O],tt[O]=null,O--)}function at(e,i){O++,tt[O]=e.current,e.current=i}var _t=q(null),yt=q(null),Q=q(null),rt=q(null);function vt(e,i){switch(at(Q,i),at(yt,e),at(_t,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?wv(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=wv(i),e=Rv(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}nt(_t),at(_t,e)}function Rt(){nt(_t),nt(yt),nt(Q)}function wt(e){e.memoizedState!==null&&at(rt,e);var i=_t.current,r=Rv(i,e.type);i!==r&&(at(yt,e),at(_t,r))}function Xt(e){yt.current===e&&(nt(_t),nt(yt)),rt.current===e&&(nt(rt),fl._currentValue=X)}var Re=Object.prototype.hasOwnProperty,Y=s.unstable_scheduleCallback,he=s.unstable_cancelCallback,ee=s.unstable_shouldYield,Wt=s.unstable_requestPaint,Pt=s.unstable_now,De=s.unstable_getCurrentPriorityLevel,Yt=s.unstable_ImmediatePriority,At=s.unstable_UserBlockingPriority,lt=s.unstable_NormalPriority,Lt=s.unstable_LowPriority,H=s.unstable_IdlePriority,L=s.log,ct=s.unstable_setDisableYieldValue,xt=null,St=null;function dt(e){if(typeof L=="function"&&ct(e),St&&typeof St.setStrictMode=="function")try{St.setStrictMode(xt,e)}catch{}}var Bt=Math.clz32?Math.clz32:ne,Ot=Math.log,$t=Math.LN2;function ne(e){return e>>>=0,e===0?32:31-(Ot(e)/$t|0)|0}var Ct=256,Ht=4194304;function se(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Jt(e,i,r){var l=e.pendingLanes;if(l===0)return 0;var f=0,m=e.suspendedLanes,E=e.pingedLanes;e=e.warmLanes;var z=l&134217727;return z!==0?(l=z&~m,l!==0?f=se(l):(E&=z,E!==0?f=se(E):r||(r=z&~e,r!==0&&(f=se(r))))):(z=l&~m,z!==0?f=se(z):E!==0?f=se(E):r||(r=l&~e,r!==0&&(f=se(r)))),f===0?0:i!==0&&i!==f&&(i&m)===0&&(m=f&-f,r=i&-i,m>=r||m===32&&(r&4194048)!==0)?i:f}function It(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function pe(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function et(){var e=Ct;return Ct<<=1,(Ct&4194048)===0&&(Ct=256),e}function Nt(){var e=Ht;return Ht<<=1,(Ht&62914560)===0&&(Ht=4194304),e}function zt(e){for(var i=[],r=0;31>r;r++)i.push(e);return i}function qt(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Dt(e,i,r,l,f,m){var E=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var z=e.entanglements,j=e.expirationTimes,ft=e.hiddenUpdates;for(r=E&~r;0<r;){var Mt=31-Bt(r),Et=1<<Mt;z[Mt]=0,j[Mt]=-1;var ht=ft[Mt];if(ht!==null)for(ft[Mt]=null,Mt=0;Mt<ht.length;Mt++){var pt=ht[Mt];pt!==null&&(pt.lane&=-536870913)}r&=~Et}l!==0&&Tt(e,l,0),m!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=m&~(E&~i))}function Tt(e,i,r){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Bt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|r&4194090}function Qt(e,i){var r=e.entangledLanes|=i;for(e=e.entanglements;r;){var l=31-Bt(r),f=1<<l;f&i|e[l]&i&&(e[l]|=i),r&=~f}}function de(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Fe(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ne(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Yv(e.type))}function Ri(e,i){var r=G.p;try{return G.p=e,i()}finally{G.p=r}}var gn=Math.random().toString(36).slice(2),vn="__reactFiber$"+gn,an="__reactProps$"+gn,ki="__reactContainer$"+gn,or="__reactEvents$"+gn,Yl="__reactListeners$"+gn,lr="__reactHandles$"+gn,bo="__reactResources$"+gn,Xi="__reactMarker$"+gn;function cr(e){delete e[vn],delete e[an],delete e[or],delete e[Yl],delete e[lr]}function oa(e){var i=e[vn];if(i)return i;for(var r=e.parentNode;r;){if(i=r[ki]||r[vn]){if(r=i.alternate,i.child!==null||r!==null&&r.child!==null)for(e=Nv(e);e!==null;){if(r=e[vn])return r;e=Nv(e)}return i}e=r,r=e.parentNode}return null}function Oa(e){if(e=e[vn]||e[ki]){var i=e.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return e}return null}function xs(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function Pa(e){var i=e[bo];return i||(i=e[bo]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function hn(e){e[Xi]=!0}var jl=new Set,Zl={};function I(e,i){it(e,i),it(e+"Capture",i)}function it(e,i){for(Zl[e]=i,e=0;e<i.length;e++)jl.add(i[e])}var mt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),gt={},ot={};function Ut(e){return Re.call(ot,e)?!0:Re.call(gt,e)?!1:mt.test(e)?ot[e]=!0:(gt[e]=!0,!1)}function Ft(e,i,r){if(Ut(i))if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+r)}}function jt(e,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+r)}}function Vt(e,i,r,l){if(l===null)e.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(i,r,""+l)}}var oe,ce;function te(e){if(oe===void 0)try{throw Error()}catch(r){var i=r.stack.trim().match(/\n( *(at )?)/);oe=i&&i[1]||"",ce=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+oe+e+ce}var _e=!1;function Le(e,i){if(!e||_e)return"";_e=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var Et=function(){throw Error()};if(Object.defineProperty(Et.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Et,[])}catch(pt){var ht=pt}Reflect.construct(e,[],Et)}else{try{Et.call()}catch(pt){ht=pt}e.call(Et.prototype)}}else{try{throw Error()}catch(pt){ht=pt}(Et=e())&&typeof Et.catch=="function"&&Et.catch(function(){})}}catch(pt){if(pt&&ht&&typeof pt.stack=="string")return[pt.stack,ht.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=l.DetermineComponentFrameRoot(),E=m[0],z=m[1];if(E&&z){var j=E.split(`
`),ft=z.split(`
`);for(f=l=0;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;for(;f<ft.length&&!ft[f].includes("DetermineComponentFrameRoot");)f++;if(l===j.length||f===ft.length)for(l=j.length-1,f=ft.length-1;1<=l&&0<=f&&j[l]!==ft[f];)f--;for(;1<=l&&0<=f;l--,f--)if(j[l]!==ft[f]){if(l!==1||f!==1)do if(l--,f--,0>f||j[l]!==ft[f]){var Mt=`
`+j[l].replace(" at new "," at ");return e.displayName&&Mt.includes("<anonymous>")&&(Mt=Mt.replace("<anonymous>",e.displayName)),Mt}while(1<=l&&0<=f);break}}}finally{_e=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?te(r):""}function $e(e){switch(e.tag){case 26:case 27:case 5:return te(e.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 15:return Le(e.type,!1);case 11:return Le(e.type.render,!1);case 1:return Le(e.type,!0);case 31:return te("Activity");default:return""}}function Ve(e){try{var i="";do i+=$e(e),e=e.return;while(e);return i}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}function xe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function re(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Je(e){var i=re(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,i),l=""+e[i];if(!e.hasOwnProperty(i)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var f=r.get,m=r.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(E){l=""+E,m.call(this,E)}}),Object.defineProperty(e,i,{enumerable:r.enumerable}),{getValue:function(){return l},setValue:function(E){l=""+E},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function Te(e){e._valueTracker||(e._valueTracker=Je(e))}function zn(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var r=i.getValue(),l="";return e&&(l=re(e)?e.checked?"true":"false":e.value),e=l,e!==r?(i.setValue(e),!0):!1}function Ci(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Xn=/[\n"\\]/g;function bn(e){return e.replace(Xn,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function je(e,i,r,l,f,m,E,z){e.name="",E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.type=E:e.removeAttribute("type"),i!=null?E==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+xe(i)):e.value!==""+xe(i)&&(e.value=""+xe(i)):E!=="submit"&&E!=="reset"||e.removeAttribute("value"),i!=null?Bn(e,E,xe(i)):r!=null?Bn(e,E,xe(r)):l!=null&&e.removeAttribute("value"),f==null&&m!=null&&(e.defaultChecked=!!m),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),z!=null&&typeof z!="function"&&typeof z!="symbol"&&typeof z!="boolean"?e.name=""+xe(z):e.removeAttribute("name")}function Wn(e,i,r,l,f,m,E,z){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.type=m),i!=null||r!=null){if(!(m!=="submit"&&m!=="reset"||i!=null))return;r=r!=null?""+xe(r):"",i=i!=null?""+xe(i):r,z||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=z?e.checked:!!l,e.defaultChecked=!!l,E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"&&(e.name=E)}function Bn(e,i,r){i==="number"&&Ci(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function sn(e,i,r,l){if(e=e.options,i){i={};for(var f=0;f<r.length;f++)i["$"+r[f]]=!0;for(r=0;r<e.length;r++)f=i.hasOwnProperty("$"+e[r].value),e[r].selected!==f&&(e[r].selected=f),f&&l&&(e[r].defaultSelected=!0)}else{for(r=""+xe(r),i=null,f=0;f<e.length;f++){if(e[f].value===r){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function Un(e,i,r){if(i!=null&&(i=""+xe(i),i!==e.value&&(e.value=i),r==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=r!=null?""+xe(r):""}function ur(e,i,r,l){if(i==null){if(l!=null){if(r!=null)throw Error(a(92));if(Z(l)){if(1<l.length)throw Error(a(93));l=l[0]}r=l}r==null&&(r=""),i=r}r=xe(i),e.defaultValue=r,l=e.textContent,l===r&&l!==""&&l!==null&&(e.value=l)}function Qn(e,i){if(i){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=i;return}}e.textContent=i}var Ex=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function wm(e,i,r){var l=i.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,r):typeof r!="number"||r===0||Ex.has(i)?i==="float"?e.cssFloat=r:e[i]=(""+r).trim():e[i]=r+"px"}function Rm(e,i,r){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var f in i)l=i[f],i.hasOwnProperty(f)&&r[f]!==l&&wm(e,f,l)}else for(var m in i)i.hasOwnProperty(m)&&wm(e,m,i[m])}function Ju(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ax=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Kl(e){return Ax.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var $u=null;function tf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fr=null,hr=null;function Cm(e){var i=Oa(e);if(i&&(e=i.stateNode)){var r=e[an]||null;t:switch(e=i.stateNode,i.type){case"input":if(je(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),i=r.name,r.type==="radio"&&i!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+bn(""+i)+'"][type="radio"]'),i=0;i<r.length;i++){var l=r[i];if(l!==e&&l.form===e.form){var f=l[an]||null;if(!f)throw Error(a(90));je(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<r.length;i++)l=r[i],l.form===e.form&&zn(l)}break t;case"textarea":Un(e,r.value,r.defaultValue);break t;case"select":i=r.value,i!=null&&sn(e,!!r.multiple,i,!1)}}}var ef=!1;function Dm(e,i,r){if(ef)return e(i,r);ef=!0;try{var l=e(i);return l}finally{if(ef=!1,(fr!==null||hr!==null)&&(Pc(),fr&&(i=fr,e=hr,hr=fr=null,Cm(i),e)))for(i=0;i<e.length;i++)Cm(e[i])}}function Eo(e,i){var r=e.stateNode;if(r===null)return null;var l=r[an]||null;if(l===null)return null;r=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(a(231,i,typeof r));return r}var la=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nf=!1;if(la)try{var To={};Object.defineProperty(To,"passive",{get:function(){nf=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{nf=!1}var za=null,af=null,Ql=null;function Um(){if(Ql)return Ql;var e,i=af,r=i.length,l,f="value"in za?za.value:za.textContent,m=f.length;for(e=0;e<r&&i[e]===f[e];e++);var E=r-e;for(l=1;l<=E&&i[r-l]===f[m-l];l++);return Ql=f.slice(e,1<l?1-l:void 0)}function Jl(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function $l(){return!0}function Nm(){return!1}function Jn(e){function i(r,l,f,m,E){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var z in e)e.hasOwnProperty(z)&&(r=e[z],this[z]=r?r(m):m[z]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?$l:Nm,this.isPropagationStopped=Nm,this}return g(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=$l)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=$l)},persist:function(){},isPersistent:$l}),i}var ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},tc=Jn(ys),Ao=g({},ys,{view:0,detail:0}),wx=Jn(Ao),sf,rf,wo,ec=g({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:lf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wo&&(wo&&e.type==="mousemove"?(sf=e.screenX-wo.screenX,rf=e.screenY-wo.screenY):rf=sf=0,wo=e),sf)},movementY:function(e){return"movementY"in e?e.movementY:rf}}),Lm=Jn(ec),Rx=g({},ec,{dataTransfer:0}),Cx=Jn(Rx),Dx=g({},Ao,{relatedTarget:0}),of=Jn(Dx),Ux=g({},ys,{animationName:0,elapsedTime:0,pseudoElement:0}),Nx=Jn(Ux),Lx=g({},ys,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ox=Jn(Lx),Px=g({},ys,{data:0}),Om=Jn(Px),zx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ix={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fx(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=Ix[e])?!!i[e]:!1}function lf(){return Fx}var Hx=g({},Ao,{key:function(e){if(e.key){var i=zx[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Jl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:lf,charCode:function(e){return e.type==="keypress"?Jl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Gx=Jn(Hx),Vx=g({},ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pm=Jn(Vx),kx=g({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:lf}),Xx=Jn(kx),Wx=g({},ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),qx=Jn(Wx),Yx=g({},ec,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jx=Jn(Yx),Zx=g({},ys,{newState:0,oldState:0}),Kx=Jn(Zx),Qx=[9,13,27,32],cf=la&&"CompositionEvent"in window,Ro=null;la&&"documentMode"in document&&(Ro=document.documentMode);var Jx=la&&"TextEvent"in window&&!Ro,zm=la&&(!cf||Ro&&8<Ro&&11>=Ro),Bm=" ",Im=!1;function Fm(e,i){switch(e){case"keyup":return Qx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var dr=!1;function $x(e,i){switch(e){case"compositionend":return Hm(i);case"keypress":return i.which!==32?null:(Im=!0,Bm);case"textInput":return e=i.data,e===Bm&&Im?null:e;default:return null}}function ty(e,i){if(dr)return e==="compositionend"||!cf&&Fm(e,i)?(e=Um(),Ql=af=za=null,dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return zm&&i.locale!=="ko"?null:i.data;default:return null}}var ey={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gm(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!ey[e.type]:i==="textarea"}function Vm(e,i,r,l){fr?hr?hr.push(l):hr=[l]:fr=l,i=Gc(i,"onChange"),0<i.length&&(r=new tc("onChange","change",null,r,l),e.push({event:r,listeners:i}))}var Co=null,Do=null;function ny(e){Mv(e,0)}function nc(e){var i=xs(e);if(zn(i))return e}function km(e,i){if(e==="change")return i}var Xm=!1;if(la){var uf;if(la){var ff="oninput"in document;if(!ff){var Wm=document.createElement("div");Wm.setAttribute("oninput","return;"),ff=typeof Wm.oninput=="function"}uf=ff}else uf=!1;Xm=uf&&(!document.documentMode||9<document.documentMode)}function qm(){Co&&(Co.detachEvent("onpropertychange",Ym),Do=Co=null)}function Ym(e){if(e.propertyName==="value"&&nc(Do)){var i=[];Vm(i,Do,e,tf(e)),Dm(ny,i)}}function iy(e,i,r){e==="focusin"?(qm(),Co=i,Do=r,Co.attachEvent("onpropertychange",Ym)):e==="focusout"&&qm()}function ay(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return nc(Do)}function sy(e,i){if(e==="click")return nc(i)}function ry(e,i){if(e==="input"||e==="change")return nc(i)}function oy(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var ai=typeof Object.is=="function"?Object.is:oy;function Uo(e,i){if(ai(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var r=Object.keys(e),l=Object.keys(i);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!Re.call(i,f)||!ai(e[f],i[f]))return!1}return!0}function jm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zm(e,i){var r=jm(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=i&&l>=i)return{node:r,offset:i-e};e=l}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=jm(r)}}function Km(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Km(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Qm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=Ci(e.document);i instanceof e.HTMLIFrameElement;){try{var r=typeof i.contentWindow.location.href=="string"}catch{r=!1}if(r)e=i.contentWindow;else break;i=Ci(e.document)}return i}function hf(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var ly=la&&"documentMode"in document&&11>=document.documentMode,pr=null,df=null,No=null,pf=!1;function Jm(e,i,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;pf||pr==null||pr!==Ci(l)||(l=pr,"selectionStart"in l&&hf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),No&&Uo(No,l)||(No=l,l=Gc(df,"onSelect"),0<l.length&&(i=new tc("onSelect","select",null,i,r),e.push({event:i,listeners:l}),i.target=pr)))}function Ss(e,i){var r={};return r[e.toLowerCase()]=i.toLowerCase(),r["Webkit"+e]="webkit"+i,r["Moz"+e]="moz"+i,r}var mr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},mf={},$m={};la&&($m=document.createElement("div").style,"AnimationEvent"in window||(delete mr.animationend.animation,delete mr.animationiteration.animation,delete mr.animationstart.animation),"TransitionEvent"in window||delete mr.transitionend.transition);function Ms(e){if(mf[e])return mf[e];if(!mr[e])return e;var i=mr[e],r;for(r in i)if(i.hasOwnProperty(r)&&r in $m)return mf[e]=i[r];return e}var t0=Ms("animationend"),e0=Ms("animationiteration"),n0=Ms("animationstart"),cy=Ms("transitionrun"),uy=Ms("transitionstart"),fy=Ms("transitioncancel"),i0=Ms("transitionend"),a0=new Map,gf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");gf.push("scrollEnd");function Di(e,i){a0.set(e,i),I(i,[e])}var s0=new WeakMap;function gi(e,i){if(typeof e=="object"&&e!==null){var r=s0.get(e);return r!==void 0?r:(i={value:e,source:i,stack:Ve(i)},s0.set(e,i),i)}return{value:e,source:i,stack:Ve(i)}}var vi=[],gr=0,vf=0;function ic(){for(var e=gr,i=vf=gr=0;i<e;){var r=vi[i];vi[i++]=null;var l=vi[i];vi[i++]=null;var f=vi[i];vi[i++]=null;var m=vi[i];if(vi[i++]=null,l!==null&&f!==null){var E=l.pending;E===null?f.next=f:(f.next=E.next,E.next=f),l.pending=f}m!==0&&r0(r,f,m)}}function ac(e,i,r,l){vi[gr++]=e,vi[gr++]=i,vi[gr++]=r,vi[gr++]=l,vf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function _f(e,i,r,l){return ac(e,i,r,l),sc(e)}function vr(e,i){return ac(e,null,null,i),sc(e)}function r0(e,i,r){e.lanes|=r;var l=e.alternate;l!==null&&(l.lanes|=r);for(var f=!1,m=e.return;m!==null;)m.childLanes|=r,l=m.alternate,l!==null&&(l.childLanes|=r),m.tag===22&&(e=m.stateNode,e===null||e._visibility&1||(f=!0)),e=m,m=m.return;return e.tag===3?(m=e.stateNode,f&&i!==null&&(f=31-Bt(r),e=m.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=r|536870912),m):null}function sc(e){if(50<il)throw il=0,Eh=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var _r={};function hy(e,i,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,i,r,l){return new hy(e,i,r,l)}function xf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ca(e,i){var r=e.alternate;return r===null?(r=si(e.tag,i,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=i,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,i=e.dependencies,r.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function o0(e,i){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,i=r.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function rc(e,i,r,l,f,m){var E=0;if(l=e,typeof e=="function")xf(e)&&(E=1);else if(typeof e=="string")E=pS(e,r,_t.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case T:return e=si(31,r,i,f),e.elementType=T,e.lanes=m,e;case M:return bs(r.children,f,m,i);case w:E=8,f|=24;break;case S:return e=si(12,r,i,f|2),e.elementType=S,e.lanes=m,e;case A:return e=si(13,r,i,f),e.elementType=A,e.lanes=m,e;case D:return e=si(19,r,i,f),e.elementType=D,e.lanes=m,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case y:case R:E=10;break t;case U:E=9;break t;case b:E=11;break t;case N:E=14;break t;case P:E=16,l=null;break t}E=29,r=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=si(E,r,i,f),i.elementType=e,i.type=l,i.lanes=m,i}function bs(e,i,r,l){return e=si(7,e,l,i),e.lanes=r,e}function yf(e,i,r){return e=si(6,e,null,i),e.lanes=r,e}function Sf(e,i,r){return i=si(4,e.children!==null?e.children:[],e.key,i),i.lanes=r,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var xr=[],yr=0,oc=null,lc=0,_i=[],xi=0,Es=null,ua=1,fa="";function Ts(e,i){xr[yr++]=lc,xr[yr++]=oc,oc=e,lc=i}function l0(e,i,r){_i[xi++]=ua,_i[xi++]=fa,_i[xi++]=Es,Es=e;var l=ua;e=fa;var f=32-Bt(l)-1;l&=~(1<<f),r+=1;var m=32-Bt(i)+f;if(30<m){var E=f-f%5;m=(l&(1<<E)-1).toString(32),l>>=E,f-=E,ua=1<<32-Bt(i)+f|r<<f|l,fa=m+e}else ua=1<<m|r<<f|l,fa=e}function Mf(e){e.return!==null&&(Ts(e,1),l0(e,1,0))}function bf(e){for(;e===oc;)oc=xr[--yr],xr[yr]=null,lc=xr[--yr],xr[yr]=null;for(;e===Es;)Es=_i[--xi],_i[xi]=null,fa=_i[--xi],_i[xi]=null,ua=_i[--xi],_i[xi]=null}var qn=null,rn=null,ze=!1,As=null,Wi=!1,Ef=Error(a(519));function ws(e){var i=Error(a(418,""));throw Po(gi(i,e)),Ef}function c0(e){var i=e.stateNode,r=e.type,l=e.memoizedProps;switch(i[vn]=e,i[an]=l,r){case"dialog":we("cancel",i),we("close",i);break;case"iframe":case"object":case"embed":we("load",i);break;case"video":case"audio":for(r=0;r<sl.length;r++)we(sl[r],i);break;case"source":we("error",i);break;case"img":case"image":case"link":we("error",i),we("load",i);break;case"details":we("toggle",i);break;case"input":we("invalid",i),Wn(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),Te(i);break;case"select":we("invalid",i);break;case"textarea":we("invalid",i),ur(i,l.value,l.defaultValue,l.children),Te(i)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||i.textContent===""+r||l.suppressHydrationWarning===!0||Av(i.textContent,r)?(l.popover!=null&&(we("beforetoggle",i),we("toggle",i)),l.onScroll!=null&&we("scroll",i),l.onScrollEnd!=null&&we("scrollend",i),l.onClick!=null&&(i.onclick=Vc),i=!0):i=!1,i||ws(e)}function u0(e){for(qn=e.return;qn;)switch(qn.tag){case 5:case 13:Wi=!1;return;case 27:case 3:Wi=!0;return;default:qn=qn.return}}function Lo(e){if(e!==qn)return!1;if(!ze)return u0(e),ze=!0,!1;var i=e.tag,r;if((r=i!==3&&i!==27)&&((r=i===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Hh(e.type,e.memoizedProps)),r=!r),r&&rn&&ws(e),u0(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));t:{for(e=e.nextSibling,i=0;e;){if(e.nodeType===8)if(r=e.data,r==="/$"){if(i===0){rn=Ni(e.nextSibling);break t}i--}else r!=="$"&&r!=="$!"&&r!=="$?"||i++;e=e.nextSibling}rn=null}}else i===27?(i=rn,Ja(e.type)?(e=Xh,Xh=null,rn=e):rn=i):rn=qn?Ni(e.stateNode.nextSibling):null;return!0}function Oo(){rn=qn=null,ze=!1}function f0(){var e=As;return e!==null&&(ei===null?ei=e:ei.push.apply(ei,e),As=null),e}function Po(e){As===null?As=[e]:As.push(e)}var Tf=q(null),Rs=null,ha=null;function Ba(e,i,r){at(Tf,i._currentValue),i._currentValue=r}function da(e){e._currentValue=Tf.current,nt(Tf)}function Af(e,i,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===r)break;e=e.return}}function wf(e,i,r,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var m=f.dependencies;if(m!==null){var E=f.child;m=m.firstContext;t:for(;m!==null;){var z=m;m=f;for(var j=0;j<i.length;j++)if(z.context===i[j]){m.lanes|=r,z=m.alternate,z!==null&&(z.lanes|=r),Af(m.return,r,e),l||(E=null);break t}m=z.next}}else if(f.tag===18){if(E=f.return,E===null)throw Error(a(341));E.lanes|=r,m=E.alternate,m!==null&&(m.lanes|=r),Af(E,r,e),E=null}else E=f.child;if(E!==null)E.return=f;else for(E=f;E!==null;){if(E===e){E=null;break}if(f=E.sibling,f!==null){f.return=E.return,E=f;break}E=E.return}f=E}}function zo(e,i,r,l){e=null;for(var f=i,m=!1;f!==null;){if(!m){if((f.flags&524288)!==0)m=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var E=f.alternate;if(E===null)throw Error(a(387));if(E=E.memoizedProps,E!==null){var z=f.type;ai(f.pendingProps.value,E.value)||(e!==null?e.push(z):e=[z])}}else if(f===rt.current){if(E=f.alternate,E===null)throw Error(a(387));E.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(fl):e=[fl])}f=f.return}e!==null&&wf(i,e,r,l),i.flags|=262144}function cc(e){for(e=e.firstContext;e!==null;){if(!ai(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Cs(e){Rs=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function In(e){return h0(Rs,e)}function uc(e,i){return Rs===null&&Cs(e),h0(e,i)}function h0(e,i){var r=i._currentValue;if(i={context:i,memoizedValue:r,next:null},ha===null){if(e===null)throw Error(a(308));ha=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else ha=ha.next=i;return r}var dy=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(r,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(r){return r()})}},py=s.unstable_scheduleCallback,my=s.unstable_NormalPriority,_n={$$typeof:R,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rf(){return{controller:new dy,data:new Map,refCount:0}}function Bo(e){e.refCount--,e.refCount===0&&py(my,function(){e.controller.abort()})}var Io=null,Cf=0,Sr=0,Mr=null;function gy(e,i){if(Io===null){var r=Io=[];Cf=0,Sr=Uh(),Mr={status:"pending",value:void 0,then:function(l){r.push(l)}}}return Cf++,i.then(d0,d0),i}function d0(){if(--Cf===0&&Io!==null){Mr!==null&&(Mr.status="fulfilled");var e=Io;Io=null,Sr=0,Mr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function vy(e,i){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<r.length;f++)(0,r[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var p0=B.S;B.S=function(e,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&gy(e,i),p0!==null&&p0(e,i)};var Ds=q(null);function Df(){var e=Ds.current;return e!==null?e:Qe.pooledCache}function fc(e,i){i===null?at(Ds,Ds.current):at(Ds,i.pool)}function m0(){var e=Df();return e===null?null:{parent:_n._currentValue,pool:e}}var Fo=Error(a(460)),g0=Error(a(474)),hc=Error(a(542)),Uf={then:function(){}};function v0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function dc(){}function _0(e,i,r){switch(r=e[r],r===void 0?e.push(i):r!==i&&(i.then(dc,dc),i=r),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,y0(e),e;default:if(typeof i.status=="string")i.then(dc,dc);else{if(e=Qe,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,y0(e),e}throw Ho=i,Fo}}var Ho=null;function x0(){if(Ho===null)throw Error(a(459));var e=Ho;return Ho=null,e}function y0(e){if(e===Fo||e===hc)throw Error(a(483))}var Ia=!1;function Nf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Lf(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Fa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ha(e,i,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(He&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=sc(e),r0(e,null,r),i}return ac(e,l,i,r),sc(e)}function Go(e,i,r){if(i=i.updateQueue,i!==null&&(i=i.shared,(r&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,Qt(e,r)}}function Of(e,i){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,m=null;if(r=r.firstBaseUpdate,r!==null){do{var E={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};m===null?f=m=E:m=m.next=E,r=r.next}while(r!==null);m===null?f=m=i:m=m.next=i}else f=m=i;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:l.shared,callbacks:l.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=i:e.next=i,r.lastBaseUpdate=i}var Pf=!1;function Vo(){if(Pf){var e=Mr;if(e!==null)throw e}}function ko(e,i,r,l){Pf=!1;var f=e.updateQueue;Ia=!1;var m=f.firstBaseUpdate,E=f.lastBaseUpdate,z=f.shared.pending;if(z!==null){f.shared.pending=null;var j=z,ft=j.next;j.next=null,E===null?m=ft:E.next=ft,E=j;var Mt=e.alternate;Mt!==null&&(Mt=Mt.updateQueue,z=Mt.lastBaseUpdate,z!==E&&(z===null?Mt.firstBaseUpdate=ft:z.next=ft,Mt.lastBaseUpdate=j))}if(m!==null){var Et=f.baseState;E=0,Mt=ft=j=null,z=m;do{var ht=z.lane&-536870913,pt=ht!==z.lane;if(pt?(Ue&ht)===ht:(l&ht)===ht){ht!==0&&ht===Sr&&(Pf=!0),Mt!==null&&(Mt=Mt.next={lane:0,tag:z.tag,payload:z.payload,callback:null,next:null});t:{var fe=e,le=z;ht=i;var We=r;switch(le.tag){case 1:if(fe=le.payload,typeof fe=="function"){Et=fe.call(We,Et,ht);break t}Et=fe;break t;case 3:fe.flags=fe.flags&-65537|128;case 0:if(fe=le.payload,ht=typeof fe=="function"?fe.call(We,Et,ht):fe,ht==null)break t;Et=g({},Et,ht);break t;case 2:Ia=!0}}ht=z.callback,ht!==null&&(e.flags|=64,pt&&(e.flags|=8192),pt=f.callbacks,pt===null?f.callbacks=[ht]:pt.push(ht))}else pt={lane:ht,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Mt===null?(ft=Mt=pt,j=Et):Mt=Mt.next=pt,E|=ht;if(z=z.next,z===null){if(z=f.shared.pending,z===null)break;pt=z,z=pt.next,pt.next=null,f.lastBaseUpdate=pt,f.shared.pending=null}}while(!0);Mt===null&&(j=Et),f.baseState=j,f.firstBaseUpdate=ft,f.lastBaseUpdate=Mt,m===null&&(f.shared.lanes=0),ja|=E,e.lanes=E,e.memoizedState=Et}}function S0(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function M0(e,i){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)S0(r[e],i)}var br=q(null),pc=q(0);function b0(e,i){e=ya,at(pc,e),at(br,i),ya=e|i.baseLanes}function zf(){at(pc,ya),at(br,br.current)}function Bf(){ya=pc.current,nt(br),nt(pc)}var Ga=0,Se=null,ke=null,dn=null,mc=!1,Er=!1,Us=!1,gc=0,Xo=0,Tr=null,_y=0;function un(){throw Error(a(321))}function If(e,i){if(i===null)return!1;for(var r=0;r<i.length&&r<e.length;r++)if(!ai(e[r],i[r]))return!1;return!0}function Ff(e,i,r,l,f,m){return Ga=m,Se=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=e===null||e.memoizedState===null?rg:og,Us=!1,m=r(l,f),Us=!1,Er&&(m=T0(i,r,l,f)),E0(e),m}function E0(e){B.H=Mc;var i=ke!==null&&ke.next!==null;if(Ga=0,dn=ke=Se=null,mc=!1,Xo=0,Tr=null,i)throw Error(a(300));e===null||En||(e=e.dependencies,e!==null&&cc(e)&&(En=!0))}function T0(e,i,r,l){Se=e;var f=0;do{if(Er&&(Tr=null),Xo=0,Er=!1,25<=f)throw Error(a(301));if(f+=1,dn=ke=null,e.updateQueue!=null){var m=e.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}B.H=Ty,m=i(r,l)}while(Er);return m}function xy(){var e=B.H,i=e.useState()[0];return i=typeof i.then=="function"?Wo(i):i,e=e.useState()[0],(ke!==null?ke.memoizedState:null)!==e&&(Se.flags|=1024),i}function Hf(){var e=gc!==0;return gc=0,e}function Gf(e,i,r){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~r}function Vf(e){if(mc){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}mc=!1}Ga=0,dn=ke=Se=null,Er=!1,Xo=gc=0,Tr=null}function $n(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Se.memoizedState=dn=e:dn=dn.next=e,dn}function pn(){if(ke===null){var e=Se.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var i=dn===null?Se.memoizedState:dn.next;if(i!==null)dn=i,ke=e;else{if(e===null)throw Se.alternate===null?Error(a(467)):Error(a(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},dn===null?Se.memoizedState=dn=e:dn=dn.next=e}return dn}function kf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wo(e){var i=Xo;return Xo+=1,Tr===null&&(Tr=[]),e=_0(Tr,e,i),i=Se,(dn===null?i.memoizedState:dn.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?rg:og),e}function vc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Wo(e);if(e.$$typeof===R)return In(e)}throw Error(a(438,String(e)))}function Xf(e){var i=null,r=Se.updateQueue;if(r!==null&&(i=r.memoCache),i==null){var l=Se.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),r===null&&(r=kf(),Se.updateQueue=r),r.memoCache=i,r=i.data[i.index],r===void 0)for(r=i.data[i.index]=Array(e),l=0;l<e;l++)r[l]=C;return i.index++,r}function pa(e,i){return typeof i=="function"?i(e):i}function _c(e){var i=pn();return Wf(i,ke,e)}function Wf(e,i,r){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=r;var f=e.baseQueue,m=l.pending;if(m!==null){if(f!==null){var E=f.next;f.next=m.next,m.next=E}i.baseQueue=f=m,l.pending=null}if(m=e.baseState,f===null)e.memoizedState=m;else{i=f.next;var z=E=null,j=null,ft=i,Mt=!1;do{var Et=ft.lane&-536870913;if(Et!==ft.lane?(Ue&Et)===Et:(Ga&Et)===Et){var ht=ft.revertLane;if(ht===0)j!==null&&(j=j.next={lane:0,revertLane:0,action:ft.action,hasEagerState:ft.hasEagerState,eagerState:ft.eagerState,next:null}),Et===Sr&&(Mt=!0);else if((Ga&ht)===ht){ft=ft.next,ht===Sr&&(Mt=!0);continue}else Et={lane:0,revertLane:ft.revertLane,action:ft.action,hasEagerState:ft.hasEagerState,eagerState:ft.eagerState,next:null},j===null?(z=j=Et,E=m):j=j.next=Et,Se.lanes|=ht,ja|=ht;Et=ft.action,Us&&r(m,Et),m=ft.hasEagerState?ft.eagerState:r(m,Et)}else ht={lane:Et,revertLane:ft.revertLane,action:ft.action,hasEagerState:ft.hasEagerState,eagerState:ft.eagerState,next:null},j===null?(z=j=ht,E=m):j=j.next=ht,Se.lanes|=Et,ja|=Et;ft=ft.next}while(ft!==null&&ft!==i);if(j===null?E=m:j.next=z,!ai(m,e.memoizedState)&&(En=!0,Mt&&(r=Mr,r!==null)))throw r;e.memoizedState=m,e.baseState=E,e.baseQueue=j,l.lastRenderedState=m}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function qf(e){var i=pn(),r=i.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=e;var l=r.dispatch,f=r.pending,m=i.memoizedState;if(f!==null){r.pending=null;var E=f=f.next;do m=e(m,E.action),E=E.next;while(E!==f);ai(m,i.memoizedState)||(En=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),r.lastRenderedState=m}return[m,l]}function A0(e,i,r){var l=Se,f=pn(),m=ze;if(m){if(r===void 0)throw Error(a(407));r=r()}else r=i();var E=!ai((ke||f).memoizedState,r);E&&(f.memoizedState=r,En=!0),f=f.queue;var z=C0.bind(null,l,f,e);if(qo(2048,8,z,[e]),f.getSnapshot!==i||E||dn!==null&&dn.memoizedState.tag&1){if(l.flags|=2048,Ar(9,xc(),R0.bind(null,l,f,r,i),null),Qe===null)throw Error(a(349));m||(Ga&124)!==0||w0(l,i,r)}return r}function w0(e,i,r){e.flags|=16384,e={getSnapshot:i,value:r},i=Se.updateQueue,i===null?(i=kf(),Se.updateQueue=i,i.stores=[e]):(r=i.stores,r===null?i.stores=[e]:r.push(e))}function R0(e,i,r,l){i.value=r,i.getSnapshot=l,D0(i)&&U0(e)}function C0(e,i,r){return r(function(){D0(i)&&U0(e)})}function D0(e){var i=e.getSnapshot;e=e.value;try{var r=i();return!ai(e,r)}catch{return!0}}function U0(e){var i=vr(e,2);i!==null&&ui(i,e,2)}function Yf(e){var i=$n();if(typeof e=="function"){var r=e;if(e=r(),Us){dt(!0);try{r()}finally{dt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:e},i}function N0(e,i,r,l){return e.baseState=r,Wf(e,ke,typeof l=="function"?l:pa)}function yy(e,i,r,l,f){if(Sc(e))throw Error(a(485));if(e=i.action,e!==null){var m={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(E){m.listeners.push(E)}};B.T!==null?r(!0):m.isTransition=!1,l(m),r=i.pending,r===null?(m.next=i.pending=m,L0(i,m)):(m.next=r.next,i.pending=r.next=m)}}function L0(e,i){var r=i.action,l=i.payload,f=e.state;if(i.isTransition){var m=B.T,E={};B.T=E;try{var z=r(f,l),j=B.S;j!==null&&j(E,z),O0(e,i,z)}catch(ft){jf(e,i,ft)}finally{B.T=m}}else try{m=r(f,l),O0(e,i,m)}catch(ft){jf(e,i,ft)}}function O0(e,i,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){P0(e,i,l)},function(l){return jf(e,i,l)}):P0(e,i,r)}function P0(e,i,r){i.status="fulfilled",i.value=r,z0(i),e.state=r,i=e.pending,i!==null&&(r=i.next,r===i?e.pending=null:(r=r.next,i.next=r,L0(e,r)))}function jf(e,i,r){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=r,z0(i),i=i.next;while(i!==l)}e.action=null}function z0(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function B0(e,i){return i}function I0(e,i){if(ze){var r=Qe.formState;if(r!==null){t:{var l=Se;if(ze){if(rn){e:{for(var f=rn,m=Wi;f.nodeType!==8;){if(!m){f=null;break e}if(f=Ni(f.nextSibling),f===null){f=null;break e}}m=f.data,f=m==="F!"||m==="F"?f:null}if(f){rn=Ni(f.nextSibling),l=f.data==="F!";break t}}ws(l)}l=!1}l&&(i=r[0])}}return r=$n(),r.memoizedState=r.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:B0,lastRenderedState:i},r.queue=l,r=ig.bind(null,Se,l),l.dispatch=r,l=Yf(!1),m=$f.bind(null,Se,!1,l.queue),l=$n(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,r=yy.bind(null,Se,f,m,r),f.dispatch=r,l.memoizedState=e,[i,r,!1]}function F0(e){var i=pn();return H0(i,ke,e)}function H0(e,i,r){if(i=Wf(e,i,B0)[0],e=_c(pa)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Wo(i)}catch(E){throw E===Fo?hc:E}else l=i;i=pn();var f=i.queue,m=f.dispatch;return r!==i.memoizedState&&(Se.flags|=2048,Ar(9,xc(),Sy.bind(null,f,r),null)),[l,m,e]}function Sy(e,i){e.action=i}function G0(e){var i=pn(),r=ke;if(r!==null)return H0(i,r,e);pn(),i=i.memoizedState,r=pn();var l=r.queue.dispatch;return r.memoizedState=e,[i,l,!1]}function Ar(e,i,r,l){return e={tag:e,create:r,deps:l,inst:i,next:null},i=Se.updateQueue,i===null&&(i=kf(),Se.updateQueue=i),r=i.lastEffect,r===null?i.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,i.lastEffect=e),e}function xc(){return{destroy:void 0,resource:void 0}}function V0(){return pn().memoizedState}function yc(e,i,r,l){var f=$n();l=l===void 0?null:l,Se.flags|=e,f.memoizedState=Ar(1|i,xc(),r,l)}function qo(e,i,r,l){var f=pn();l=l===void 0?null:l;var m=f.memoizedState.inst;ke!==null&&l!==null&&If(l,ke.memoizedState.deps)?f.memoizedState=Ar(i,m,r,l):(Se.flags|=e,f.memoizedState=Ar(1|i,m,r,l))}function k0(e,i){yc(8390656,8,e,i)}function X0(e,i){qo(2048,8,e,i)}function W0(e,i){return qo(4,2,e,i)}function q0(e,i){return qo(4,4,e,i)}function Y0(e,i){if(typeof i=="function"){e=e();var r=i(e);return function(){typeof r=="function"?r():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function j0(e,i,r){r=r!=null?r.concat([e]):null,qo(4,4,Y0.bind(null,i,e),r)}function Zf(){}function Z0(e,i){var r=pn();i=i===void 0?null:i;var l=r.memoizedState;return i!==null&&If(i,l[1])?l[0]:(r.memoizedState=[e,i],e)}function K0(e,i){var r=pn();i=i===void 0?null:i;var l=r.memoizedState;if(i!==null&&If(i,l[1]))return l[0];if(l=e(),Us){dt(!0);try{e()}finally{dt(!1)}}return r.memoizedState=[l,i],l}function Kf(e,i,r){return r===void 0||(Ga&1073741824)!==0?e.memoizedState=i:(e.memoizedState=r,e=$g(),Se.lanes|=e,ja|=e,r)}function Q0(e,i,r,l){return ai(r,i)?r:br.current!==null?(e=Kf(e,r,l),ai(e,i)||(En=!0),e):(Ga&42)===0?(En=!0,e.memoizedState=r):(e=$g(),Se.lanes|=e,ja|=e,i)}function J0(e,i,r,l,f){var m=G.p;G.p=m!==0&&8>m?m:8;var E=B.T,z={};B.T=z,$f(e,!1,i,r);try{var j=f(),ft=B.S;if(ft!==null&&ft(z,j),j!==null&&typeof j=="object"&&typeof j.then=="function"){var Mt=vy(j,l);Yo(e,i,Mt,ci(e))}else Yo(e,i,l,ci(e))}catch(Et){Yo(e,i,{then:function(){},status:"rejected",reason:Et},ci())}finally{G.p=m,B.T=E}}function My(){}function Qf(e,i,r,l){if(e.tag!==5)throw Error(a(476));var f=$0(e).queue;J0(e,f,i,X,r===null?My:function(){return tg(e),r(l)})}function $0(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:X},next:null};var r={};return i.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:r},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function tg(e){var i=$0(e).next.queue;Yo(e,i,{},ci())}function Jf(){return In(fl)}function eg(){return pn().memoizedState}function ng(){return pn().memoizedState}function by(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var r=ci();e=Fa(r);var l=Ha(i,e,r);l!==null&&(ui(l,i,r),Go(l,i,r)),i={cache:Rf()},e.payload=i;return}i=i.return}}function Ey(e,i,r){var l=ci();r={lane:l,revertLane:0,action:r,hasEagerState:!1,eagerState:null,next:null},Sc(e)?ag(i,r):(r=_f(e,i,r,l),r!==null&&(ui(r,e,l),sg(r,i,l)))}function ig(e,i,r){var l=ci();Yo(e,i,r,l)}function Yo(e,i,r,l){var f={lane:l,revertLane:0,action:r,hasEagerState:!1,eagerState:null,next:null};if(Sc(e))ag(i,f);else{var m=e.alternate;if(e.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var E=i.lastRenderedState,z=m(E,r);if(f.hasEagerState=!0,f.eagerState=z,ai(z,E))return ac(e,i,f,0),Qe===null&&ic(),!1}catch{}finally{}if(r=_f(e,i,f,l),r!==null)return ui(r,e,l),sg(r,i,l),!0}return!1}function $f(e,i,r,l){if(l={lane:2,revertLane:Uh(),action:l,hasEagerState:!1,eagerState:null,next:null},Sc(e)){if(i)throw Error(a(479))}else i=_f(e,r,l,2),i!==null&&ui(i,e,2)}function Sc(e){var i=e.alternate;return e===Se||i!==null&&i===Se}function ag(e,i){Er=mc=!0;var r=e.pending;r===null?i.next=i:(i.next=r.next,r.next=i),e.pending=i}function sg(e,i,r){if((r&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,r|=l,i.lanes=r,Qt(e,r)}}var Mc={readContext:In,use:vc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un},rg={readContext:In,use:vc,useCallback:function(e,i){return $n().memoizedState=[e,i===void 0?null:i],e},useContext:In,useEffect:k0,useImperativeHandle:function(e,i,r){r=r!=null?r.concat([e]):null,yc(4194308,4,Y0.bind(null,i,e),r)},useLayoutEffect:function(e,i){return yc(4194308,4,e,i)},useInsertionEffect:function(e,i){yc(4,2,e,i)},useMemo:function(e,i){var r=$n();i=i===void 0?null:i;var l=e();if(Us){dt(!0);try{e()}finally{dt(!1)}}return r.memoizedState=[l,i],l},useReducer:function(e,i,r){var l=$n();if(r!==void 0){var f=r(i);if(Us){dt(!0);try{r(i)}finally{dt(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=Ey.bind(null,Se,e),[l.memoizedState,e]},useRef:function(e){var i=$n();return e={current:e},i.memoizedState=e},useState:function(e){e=Yf(e);var i=e.queue,r=ig.bind(null,Se,i);return i.dispatch=r,[e.memoizedState,r]},useDebugValue:Zf,useDeferredValue:function(e,i){var r=$n();return Kf(r,e,i)},useTransition:function(){var e=Yf(!1);return e=J0.bind(null,Se,e.queue,!0,!1),$n().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,r){var l=Se,f=$n();if(ze){if(r===void 0)throw Error(a(407));r=r()}else{if(r=i(),Qe===null)throw Error(a(349));(Ue&124)!==0||w0(l,i,r)}f.memoizedState=r;var m={value:r,getSnapshot:i};return f.queue=m,k0(C0.bind(null,l,m,e),[e]),l.flags|=2048,Ar(9,xc(),R0.bind(null,l,m,r,i),null),r},useId:function(){var e=$n(),i=Qe.identifierPrefix;if(ze){var r=fa,l=ua;r=(l&~(1<<32-Bt(l)-1)).toString(32)+r,i="«"+i+"R"+r,r=gc++,0<r&&(i+="H"+r.toString(32)),i+="»"}else r=_y++,i="«"+i+"r"+r.toString(32)+"»";return e.memoizedState=i},useHostTransitionStatus:Jf,useFormState:I0,useActionState:I0,useOptimistic:function(e){var i=$n();i.memoizedState=i.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=r,i=$f.bind(null,Se,!0,r),r.dispatch=i,[e,i]},useMemoCache:Xf,useCacheRefresh:function(){return $n().memoizedState=by.bind(null,Se)}},og={readContext:In,use:vc,useCallback:Z0,useContext:In,useEffect:X0,useImperativeHandle:j0,useInsertionEffect:W0,useLayoutEffect:q0,useMemo:K0,useReducer:_c,useRef:V0,useState:function(){return _c(pa)},useDebugValue:Zf,useDeferredValue:function(e,i){var r=pn();return Q0(r,ke.memoizedState,e,i)},useTransition:function(){var e=_c(pa)[0],i=pn().memoizedState;return[typeof e=="boolean"?e:Wo(e),i]},useSyncExternalStore:A0,useId:eg,useHostTransitionStatus:Jf,useFormState:F0,useActionState:F0,useOptimistic:function(e,i){var r=pn();return N0(r,ke,e,i)},useMemoCache:Xf,useCacheRefresh:ng},Ty={readContext:In,use:vc,useCallback:Z0,useContext:In,useEffect:X0,useImperativeHandle:j0,useInsertionEffect:W0,useLayoutEffect:q0,useMemo:K0,useReducer:qf,useRef:V0,useState:function(){return qf(pa)},useDebugValue:Zf,useDeferredValue:function(e,i){var r=pn();return ke===null?Kf(r,e,i):Q0(r,ke.memoizedState,e,i)},useTransition:function(){var e=qf(pa)[0],i=pn().memoizedState;return[typeof e=="boolean"?e:Wo(e),i]},useSyncExternalStore:A0,useId:eg,useHostTransitionStatus:Jf,useFormState:G0,useActionState:G0,useOptimistic:function(e,i){var r=pn();return ke!==null?N0(r,ke,e,i):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:Xf,useCacheRefresh:ng},wr=null,jo=0;function bc(e){var i=jo;return jo+=1,wr===null&&(wr=[]),_0(wr,e,i)}function Zo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Ec(e,i){throw i.$$typeof===v?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function lg(e){var i=e._init;return i(e._payload)}function cg(e){function i(st,$){if(e){var ut=st.deletions;ut===null?(st.deletions=[$],st.flags|=16):ut.push($)}}function r(st,$){if(!e)return null;for(;$!==null;)i(st,$),$=$.sibling;return null}function l(st){for(var $=new Map;st!==null;)st.key!==null?$.set(st.key,st):$.set(st.index,st),st=st.sibling;return $}function f(st,$){return st=ca(st,$),st.index=0,st.sibling=null,st}function m(st,$,ut){return st.index=ut,e?(ut=st.alternate,ut!==null?(ut=ut.index,ut<$?(st.flags|=67108866,$):ut):(st.flags|=67108866,$)):(st.flags|=1048576,$)}function E(st){return e&&st.alternate===null&&(st.flags|=67108866),st}function z(st,$,ut,bt){return $===null||$.tag!==6?($=yf(ut,st.mode,bt),$.return=st,$):($=f($,ut),$.return=st,$)}function j(st,$,ut,bt){var Zt=ut.type;return Zt===M?Mt(st,$,ut.props.children,bt,ut.key):$!==null&&($.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===P&&lg(Zt)===$.type)?($=f($,ut.props),Zo($,ut),$.return=st,$):($=rc(ut.type,ut.key,ut.props,null,st.mode,bt),Zo($,ut),$.return=st,$)}function ft(st,$,ut,bt){return $===null||$.tag!==4||$.stateNode.containerInfo!==ut.containerInfo||$.stateNode.implementation!==ut.implementation?($=Sf(ut,st.mode,bt),$.return=st,$):($=f($,ut.children||[]),$.return=st,$)}function Mt(st,$,ut,bt,Zt){return $===null||$.tag!==7?($=bs(ut,st.mode,bt,Zt),$.return=st,$):($=f($,ut),$.return=st,$)}function Et(st,$,ut){if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return $=yf(""+$,st.mode,ut),$.return=st,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case x:return ut=rc($.type,$.key,$.props,null,st.mode,ut),Zo(ut,$),ut.return=st,ut;case _:return $=Sf($,st.mode,ut),$.return=st,$;case P:var bt=$._init;return $=bt($._payload),Et(st,$,ut)}if(Z($)||V($))return $=bs($,st.mode,ut,null),$.return=st,$;if(typeof $.then=="function")return Et(st,bc($),ut);if($.$$typeof===R)return Et(st,uc(st,$),ut);Ec(st,$)}return null}function ht(st,$,ut,bt){var Zt=$!==null?$.key:null;if(typeof ut=="string"&&ut!==""||typeof ut=="number"||typeof ut=="bigint")return Zt!==null?null:z(st,$,""+ut,bt);if(typeof ut=="object"&&ut!==null){switch(ut.$$typeof){case x:return ut.key===Zt?j(st,$,ut,bt):null;case _:return ut.key===Zt?ft(st,$,ut,bt):null;case P:return Zt=ut._init,ut=Zt(ut._payload),ht(st,$,ut,bt)}if(Z(ut)||V(ut))return Zt!==null?null:Mt(st,$,ut,bt,null);if(typeof ut.then=="function")return ht(st,$,bc(ut),bt);if(ut.$$typeof===R)return ht(st,$,uc(st,ut),bt);Ec(st,ut)}return null}function pt(st,$,ut,bt,Zt){if(typeof bt=="string"&&bt!==""||typeof bt=="number"||typeof bt=="bigint")return st=st.get(ut)||null,z($,st,""+bt,Zt);if(typeof bt=="object"&&bt!==null){switch(bt.$$typeof){case x:return st=st.get(bt.key===null?ut:bt.key)||null,j($,st,bt,Zt);case _:return st=st.get(bt.key===null?ut:bt.key)||null,ft($,st,bt,Zt);case P:var Me=bt._init;return bt=Me(bt._payload),pt(st,$,ut,bt,Zt)}if(Z(bt)||V(bt))return st=st.get(ut)||null,Mt($,st,bt,Zt,null);if(typeof bt.then=="function")return pt(st,$,ut,bc(bt),Zt);if(bt.$$typeof===R)return pt(st,$,ut,uc($,bt),Zt);Ec($,bt)}return null}function fe(st,$,ut,bt){for(var Zt=null,Me=null,ae=$,ue=$=0,An=null;ae!==null&&ue<ut.length;ue++){ae.index>ue?(An=ae,ae=null):An=ae.sibling;var Oe=ht(st,ae,ut[ue],bt);if(Oe===null){ae===null&&(ae=An);break}e&&ae&&Oe.alternate===null&&i(st,ae),$=m(Oe,$,ue),Me===null?Zt=Oe:Me.sibling=Oe,Me=Oe,ae=An}if(ue===ut.length)return r(st,ae),ze&&Ts(st,ue),Zt;if(ae===null){for(;ue<ut.length;ue++)ae=Et(st,ut[ue],bt),ae!==null&&($=m(ae,$,ue),Me===null?Zt=ae:Me.sibling=ae,Me=ae);return ze&&Ts(st,ue),Zt}for(ae=l(ae);ue<ut.length;ue++)An=pt(ae,st,ue,ut[ue],bt),An!==null&&(e&&An.alternate!==null&&ae.delete(An.key===null?ue:An.key),$=m(An,$,ue),Me===null?Zt=An:Me.sibling=An,Me=An);return e&&ae.forEach(function(is){return i(st,is)}),ze&&Ts(st,ue),Zt}function le(st,$,ut,bt){if(ut==null)throw Error(a(151));for(var Zt=null,Me=null,ae=$,ue=$=0,An=null,Oe=ut.next();ae!==null&&!Oe.done;ue++,Oe=ut.next()){ae.index>ue?(An=ae,ae=null):An=ae.sibling;var is=ht(st,ae,Oe.value,bt);if(is===null){ae===null&&(ae=An);break}e&&ae&&is.alternate===null&&i(st,ae),$=m(is,$,ue),Me===null?Zt=is:Me.sibling=is,Me=is,ae=An}if(Oe.done)return r(st,ae),ze&&Ts(st,ue),Zt;if(ae===null){for(;!Oe.done;ue++,Oe=ut.next())Oe=Et(st,Oe.value,bt),Oe!==null&&($=m(Oe,$,ue),Me===null?Zt=Oe:Me.sibling=Oe,Me=Oe);return ze&&Ts(st,ue),Zt}for(ae=l(ae);!Oe.done;ue++,Oe=ut.next())Oe=pt(ae,st,ue,Oe.value,bt),Oe!==null&&(e&&Oe.alternate!==null&&ae.delete(Oe.key===null?ue:Oe.key),$=m(Oe,$,ue),Me===null?Zt=Oe:Me.sibling=Oe,Me=Oe);return e&&ae.forEach(function(AS){return i(st,AS)}),ze&&Ts(st,ue),Zt}function We(st,$,ut,bt){if(typeof ut=="object"&&ut!==null&&ut.type===M&&ut.key===null&&(ut=ut.props.children),typeof ut=="object"&&ut!==null){switch(ut.$$typeof){case x:t:{for(var Zt=ut.key;$!==null;){if($.key===Zt){if(Zt=ut.type,Zt===M){if($.tag===7){r(st,$.sibling),bt=f($,ut.props.children),bt.return=st,st=bt;break t}}else if($.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===P&&lg(Zt)===$.type){r(st,$.sibling),bt=f($,ut.props),Zo(bt,ut),bt.return=st,st=bt;break t}r(st,$);break}else i(st,$);$=$.sibling}ut.type===M?(bt=bs(ut.props.children,st.mode,bt,ut.key),bt.return=st,st=bt):(bt=rc(ut.type,ut.key,ut.props,null,st.mode,bt),Zo(bt,ut),bt.return=st,st=bt)}return E(st);case _:t:{for(Zt=ut.key;$!==null;){if($.key===Zt)if($.tag===4&&$.stateNode.containerInfo===ut.containerInfo&&$.stateNode.implementation===ut.implementation){r(st,$.sibling),bt=f($,ut.children||[]),bt.return=st,st=bt;break t}else{r(st,$);break}else i(st,$);$=$.sibling}bt=Sf(ut,st.mode,bt),bt.return=st,st=bt}return E(st);case P:return Zt=ut._init,ut=Zt(ut._payload),We(st,$,ut,bt)}if(Z(ut))return fe(st,$,ut,bt);if(V(ut)){if(Zt=V(ut),typeof Zt!="function")throw Error(a(150));return ut=Zt.call(ut),le(st,$,ut,bt)}if(typeof ut.then=="function")return We(st,$,bc(ut),bt);if(ut.$$typeof===R)return We(st,$,uc(st,ut),bt);Ec(st,ut)}return typeof ut=="string"&&ut!==""||typeof ut=="number"||typeof ut=="bigint"?(ut=""+ut,$!==null&&$.tag===6?(r(st,$.sibling),bt=f($,ut),bt.return=st,st=bt):(r(st,$),bt=yf(ut,st.mode,bt),bt.return=st,st=bt),E(st)):r(st,$)}return function(st,$,ut,bt){try{jo=0;var Zt=We(st,$,ut,bt);return wr=null,Zt}catch(ae){if(ae===Fo||ae===hc)throw ae;var Me=si(29,ae,null,st.mode);return Me.lanes=bt,Me.return=st,Me}finally{}}}var Rr=cg(!0),ug=cg(!1),yi=q(null),qi=null;function Va(e){var i=e.alternate;at(xn,xn.current&1),at(yi,e),qi===null&&(i===null||br.current!==null||i.memoizedState!==null)&&(qi=e)}function fg(e){if(e.tag===22){if(at(xn,xn.current),at(yi,e),qi===null){var i=e.alternate;i!==null&&i.memoizedState!==null&&(qi=e)}}else ka()}function ka(){at(xn,xn.current),at(yi,yi.current)}function ma(e){nt(yi),qi===e&&(qi=null),nt(xn)}var xn=q(0);function Tc(e){for(var i=e;i!==null;){if(i.tag===13){var r=i.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||kh(r)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function th(e,i,r,l){i=e.memoizedState,r=r(l,i),r=r==null?i:g({},i,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var eh={enqueueSetState:function(e,i,r){e=e._reactInternals;var l=ci(),f=Fa(l);f.payload=i,r!=null&&(f.callback=r),i=Ha(e,f,l),i!==null&&(ui(i,e,l),Go(i,e,l))},enqueueReplaceState:function(e,i,r){e=e._reactInternals;var l=ci(),f=Fa(l);f.tag=1,f.payload=i,r!=null&&(f.callback=r),i=Ha(e,f,l),i!==null&&(ui(i,e,l),Go(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var r=ci(),l=Fa(r);l.tag=2,i!=null&&(l.callback=i),i=Ha(e,l,r),i!==null&&(ui(i,e,r),Go(i,e,r))}};function hg(e,i,r,l,f,m,E){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,m,E):i.prototype&&i.prototype.isPureReactComponent?!Uo(r,l)||!Uo(f,m):!0}function dg(e,i,r,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(r,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(r,l),i.state!==e&&eh.enqueueReplaceState(i,i.state,null)}function Ns(e,i){var r=i;if("ref"in i){r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}if(e=e.defaultProps){r===i&&(r=g({},r));for(var f in e)r[f]===void 0&&(r[f]=e[f])}return r}var Ac=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function pg(e){Ac(e)}function mg(e){console.error(e)}function gg(e){Ac(e)}function wc(e,i){try{var r=e.onUncaughtError;r(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function vg(e,i,r){try{var l=e.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function nh(e,i,r){return r=Fa(r),r.tag=3,r.payload={element:null},r.callback=function(){wc(e,i)},r}function _g(e){return e=Fa(e),e.tag=3,e}function xg(e,i,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var m=l.value;e.payload=function(){return f(m)},e.callback=function(){vg(i,r,l)}}var E=r.stateNode;E!==null&&typeof E.componentDidCatch=="function"&&(e.callback=function(){vg(i,r,l),typeof f!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var z=l.stack;this.componentDidCatch(l.value,{componentStack:z!==null?z:""})})}function Ay(e,i,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=r.alternate,i!==null&&zo(i,r,f,!0),r=yi.current,r!==null){switch(r.tag){case 13:return qi===null?Ah():r.alternate===null&&on===0&&(on=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===Uf?r.flags|=16384:(i=r.updateQueue,i===null?r.updateQueue=new Set([l]):i.add(l),Rh(e,l,f)),!1;case 22:return r.flags|=65536,l===Uf?r.flags|=16384:(i=r.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=i):(r=i.retryQueue,r===null?i.retryQueue=new Set([l]):r.add(l)),Rh(e,l,f)),!1}throw Error(a(435,r.tag))}return Rh(e,l,f),Ah(),!1}if(ze)return i=yi.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==Ef&&(e=Error(a(422),{cause:l}),Po(gi(e,r)))):(l!==Ef&&(i=Error(a(423),{cause:l}),Po(gi(i,r))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=gi(l,r),f=nh(e.stateNode,l,f),Of(e,f),on!==4&&(on=2)),!1;var m=Error(a(520),{cause:l});if(m=gi(m,r),nl===null?nl=[m]:nl.push(m),on!==4&&(on=2),i===null)return!0;l=gi(l,r),r=i;do{switch(r.tag){case 3:return r.flags|=65536,e=f&-f,r.lanes|=e,e=nh(r.stateNode,l,e),Of(r,e),!1;case 1:if(i=r.type,m=r.stateNode,(r.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Za===null||!Za.has(m))))return r.flags|=65536,f&=-f,r.lanes|=f,f=_g(f),xg(f,e,r,l),Of(r,f),!1}r=r.return}while(r!==null);return!1}var yg=Error(a(461)),En=!1;function Nn(e,i,r,l){i.child=e===null?ug(i,null,r,l):Rr(i,e.child,r,l)}function Sg(e,i,r,l,f){r=r.render;var m=i.ref;if("ref"in l){var E={};for(var z in l)z!=="ref"&&(E[z]=l[z])}else E=l;return Cs(i),l=Ff(e,i,r,E,m,f),z=Hf(),e!==null&&!En?(Gf(e,i,f),ga(e,i,f)):(ze&&z&&Mf(i),i.flags|=1,Nn(e,i,l,f),i.child)}function Mg(e,i,r,l,f){if(e===null){var m=r.type;return typeof m=="function"&&!xf(m)&&m.defaultProps===void 0&&r.compare===null?(i.tag=15,i.type=m,bg(e,i,m,l,f)):(e=rc(r.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(m=e.child,!uh(e,f)){var E=m.memoizedProps;if(r=r.compare,r=r!==null?r:Uo,r(E,l)&&e.ref===i.ref)return ga(e,i,f)}return i.flags|=1,e=ca(m,l),e.ref=i.ref,e.return=i,i.child=e}function bg(e,i,r,l,f){if(e!==null){var m=e.memoizedProps;if(Uo(m,l)&&e.ref===i.ref)if(En=!1,i.pendingProps=l=m,uh(e,f))(e.flags&131072)!==0&&(En=!0);else return i.lanes=e.lanes,ga(e,i,f)}return ih(e,i,r,l,f)}function Eg(e,i,r){var l=i.pendingProps,f=l.children,m=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((i.flags&128)!==0){if(l=m!==null?m.baseLanes|r:r,e!==null){for(f=i.child=e.child,m=0;f!==null;)m=m|f.lanes|f.childLanes,f=f.sibling;i.childLanes=m&~l}else i.childLanes=0,i.child=null;return Tg(e,i,l,r)}if((r&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&fc(i,m!==null?m.cachePool:null),m!==null?b0(i,m):zf(),fg(i);else return i.lanes=i.childLanes=536870912,Tg(e,i,m!==null?m.baseLanes|r:r,r)}else m!==null?(fc(i,m.cachePool),b0(i,m),ka(),i.memoizedState=null):(e!==null&&fc(i,null),zf(),ka());return Nn(e,i,f,r),i.child}function Tg(e,i,r,l){var f=Df();return f=f===null?null:{parent:_n._currentValue,pool:f},i.memoizedState={baseLanes:r,cachePool:f},e!==null&&fc(i,null),zf(),fg(i),e!==null&&zo(e,i,l,!0),null}function Rc(e,i){var r=i.ref;if(r===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(a(284));(e===null||e.ref!==r)&&(i.flags|=4194816)}}function ih(e,i,r,l,f){return Cs(i),r=Ff(e,i,r,l,void 0,f),l=Hf(),e!==null&&!En?(Gf(e,i,f),ga(e,i,f)):(ze&&l&&Mf(i),i.flags|=1,Nn(e,i,r,f),i.child)}function Ag(e,i,r,l,f,m){return Cs(i),i.updateQueue=null,r=T0(i,l,r,f),E0(e),l=Hf(),e!==null&&!En?(Gf(e,i,m),ga(e,i,m)):(ze&&l&&Mf(i),i.flags|=1,Nn(e,i,r,m),i.child)}function wg(e,i,r,l,f){if(Cs(i),i.stateNode===null){var m=_r,E=r.contextType;typeof E=="object"&&E!==null&&(m=In(E)),m=new r(l,m),i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=eh,i.stateNode=m,m._reactInternals=i,m=i.stateNode,m.props=l,m.state=i.memoizedState,m.refs={},Nf(i),E=r.contextType,m.context=typeof E=="object"&&E!==null?In(E):_r,m.state=i.memoizedState,E=r.getDerivedStateFromProps,typeof E=="function"&&(th(i,r,E,l),m.state=i.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(E=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),E!==m.state&&eh.enqueueReplaceState(m,m.state,null),ko(i,l,m,f),Vo(),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){m=i.stateNode;var z=i.memoizedProps,j=Ns(r,z);m.props=j;var ft=m.context,Mt=r.contextType;E=_r,typeof Mt=="object"&&Mt!==null&&(E=In(Mt));var Et=r.getDerivedStateFromProps;Mt=typeof Et=="function"||typeof m.getSnapshotBeforeUpdate=="function",z=i.pendingProps!==z,Mt||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(z||ft!==E)&&dg(i,m,l,E),Ia=!1;var ht=i.memoizedState;m.state=ht,ko(i,l,m,f),Vo(),ft=i.memoizedState,z||ht!==ft||Ia?(typeof Et=="function"&&(th(i,r,Et,l),ft=i.memoizedState),(j=Ia||hg(i,r,j,l,ht,ft,E))?(Mt||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=ft),m.props=l,m.state=ft,m.context=E,l=j):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{m=i.stateNode,Lf(e,i),E=i.memoizedProps,Mt=Ns(r,E),m.props=Mt,Et=i.pendingProps,ht=m.context,ft=r.contextType,j=_r,typeof ft=="object"&&ft!==null&&(j=In(ft)),z=r.getDerivedStateFromProps,(ft=typeof z=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(E!==Et||ht!==j)&&dg(i,m,l,j),Ia=!1,ht=i.memoizedState,m.state=ht,ko(i,l,m,f),Vo();var pt=i.memoizedState;E!==Et||ht!==pt||Ia||e!==null&&e.dependencies!==null&&cc(e.dependencies)?(typeof z=="function"&&(th(i,r,z,l),pt=i.memoizedState),(Mt=Ia||hg(i,r,Mt,l,ht,pt,j)||e!==null&&e.dependencies!==null&&cc(e.dependencies))?(ft||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(l,pt,j),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(l,pt,j)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=pt),m.props=l,m.state=pt,m.context=j,l=Mt):(typeof m.componentDidUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ht===e.memoizedState||(i.flags|=1024),l=!1)}return m=l,Rc(e,i),l=(i.flags&128)!==0,m||l?(m=i.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:m.render(),i.flags|=1,e!==null&&l?(i.child=Rr(i,e.child,null,f),i.child=Rr(i,null,r,f)):Nn(e,i,r,f),i.memoizedState=m.state,e=i.child):e=ga(e,i,f),e}function Rg(e,i,r,l){return Oo(),i.flags|=256,Nn(e,i,r,l),i.child}var ah={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sh(e){return{baseLanes:e,cachePool:m0()}}function rh(e,i,r){return e=e!==null?e.childLanes&~r:0,i&&(e|=Si),e}function Cg(e,i,r){var l=i.pendingProps,f=!1,m=(i.flags&128)!==0,E;if((E=m)||(E=e!==null&&e.memoizedState===null?!1:(xn.current&2)!==0),E&&(f=!0,i.flags&=-129),E=(i.flags&32)!==0,i.flags&=-33,e===null){if(ze){if(f?Va(i):ka(),ze){var z=rn,j;if(j=z){t:{for(j=z,z=Wi;j.nodeType!==8;){if(!z){z=null;break t}if(j=Ni(j.nextSibling),j===null){z=null;break t}}z=j}z!==null?(i.memoizedState={dehydrated:z,treeContext:Es!==null?{id:ua,overflow:fa}:null,retryLane:536870912,hydrationErrors:null},j=si(18,null,null,0),j.stateNode=z,j.return=i,i.child=j,qn=i,rn=null,j=!0):j=!1}j||ws(i)}if(z=i.memoizedState,z!==null&&(z=z.dehydrated,z!==null))return kh(z)?i.lanes=32:i.lanes=536870912,null;ma(i)}return z=l.children,l=l.fallback,f?(ka(),f=i.mode,z=Cc({mode:"hidden",children:z},f),l=bs(l,f,r,null),z.return=i,l.return=i,z.sibling=l,i.child=z,f=i.child,f.memoizedState=sh(r),f.childLanes=rh(e,E,r),i.memoizedState=ah,l):(Va(i),oh(i,z))}if(j=e.memoizedState,j!==null&&(z=j.dehydrated,z!==null)){if(m)i.flags&256?(Va(i),i.flags&=-257,i=lh(e,i,r)):i.memoizedState!==null?(ka(),i.child=e.child,i.flags|=128,i=null):(ka(),f=l.fallback,z=i.mode,l=Cc({mode:"visible",children:l.children},z),f=bs(f,z,r,null),f.flags|=2,l.return=i,f.return=i,l.sibling=f,i.child=l,Rr(i,e.child,null,r),l=i.child,l.memoizedState=sh(r),l.childLanes=rh(e,E,r),i.memoizedState=ah,i=f);else if(Va(i),kh(z)){if(E=z.nextSibling&&z.nextSibling.dataset,E)var ft=E.dgst;E=ft,l=Error(a(419)),l.stack="",l.digest=E,Po({value:l,source:null,stack:null}),i=lh(e,i,r)}else if(En||zo(e,i,r,!1),E=(r&e.childLanes)!==0,En||E){if(E=Qe,E!==null&&(l=r&-r,l=(l&42)!==0?1:de(l),l=(l&(E.suspendedLanes|r))!==0?0:l,l!==0&&l!==j.retryLane))throw j.retryLane=l,vr(e,l),ui(E,e,l),yg;z.data==="$?"||Ah(),i=lh(e,i,r)}else z.data==="$?"?(i.flags|=192,i.child=e.child,i=null):(e=j.treeContext,rn=Ni(z.nextSibling),qn=i,ze=!0,As=null,Wi=!1,e!==null&&(_i[xi++]=ua,_i[xi++]=fa,_i[xi++]=Es,ua=e.id,fa=e.overflow,Es=i),i=oh(i,l.children),i.flags|=4096);return i}return f?(ka(),f=l.fallback,z=i.mode,j=e.child,ft=j.sibling,l=ca(j,{mode:"hidden",children:l.children}),l.subtreeFlags=j.subtreeFlags&65011712,ft!==null?f=ca(ft,f):(f=bs(f,z,r,null),f.flags|=2),f.return=i,l.return=i,l.sibling=f,i.child=l,l=f,f=i.child,z=e.child.memoizedState,z===null?z=sh(r):(j=z.cachePool,j!==null?(ft=_n._currentValue,j=j.parent!==ft?{parent:ft,pool:ft}:j):j=m0(),z={baseLanes:z.baseLanes|r,cachePool:j}),f.memoizedState=z,f.childLanes=rh(e,E,r),i.memoizedState=ah,l):(Va(i),r=e.child,e=r.sibling,r=ca(r,{mode:"visible",children:l.children}),r.return=i,r.sibling=null,e!==null&&(E=i.deletions,E===null?(i.deletions=[e],i.flags|=16):E.push(e)),i.child=r,i.memoizedState=null,r)}function oh(e,i){return i=Cc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function Cc(e,i){return e=si(22,e,null,i),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function lh(e,i,r){return Rr(i,e.child,null,r),e=oh(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function Dg(e,i,r){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),Af(e.return,i,r)}function ch(e,i,r,l,f){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=r,m.tailMode=f)}function Ug(e,i,r){var l=i.pendingProps,f=l.revealOrder,m=l.tail;if(Nn(e,i,l.children,r),l=xn.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dg(e,r,i);else if(e.tag===19)Dg(e,r,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(at(xn,l),f){case"forwards":for(r=i.child,f=null;r!==null;)e=r.alternate,e!==null&&Tc(e)===null&&(f=r),r=r.sibling;r=f,r===null?(f=i.child,i.child=null):(f=r.sibling,r.sibling=null),ch(i,!1,f,r,m);break;case"backwards":for(r=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&Tc(e)===null){i.child=f;break}e=f.sibling,f.sibling=r,r=f,f=e}ch(i,!0,r,null,m);break;case"together":ch(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ga(e,i,r){if(e!==null&&(i.dependencies=e.dependencies),ja|=i.lanes,(r&i.childLanes)===0)if(e!==null){if(zo(e,i,r,!1),(r&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,r=ca(e,e.pendingProps),i.child=r,r.return=i;e.sibling!==null;)e=e.sibling,r=r.sibling=ca(e,e.pendingProps),r.return=i;r.sibling=null}return i.child}function uh(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&cc(e)))}function wy(e,i,r){switch(i.tag){case 3:vt(i,i.stateNode.containerInfo),Ba(i,_n,e.memoizedState.cache),Oo();break;case 27:case 5:wt(i);break;case 4:vt(i,i.stateNode.containerInfo);break;case 10:Ba(i,i.type,i.memoizedProps.value);break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Va(i),i.flags|=128,null):(r&i.child.childLanes)!==0?Cg(e,i,r):(Va(i),e=ga(e,i,r),e!==null?e.sibling:null);Va(i);break;case 19:var f=(e.flags&128)!==0;if(l=(r&i.childLanes)!==0,l||(zo(e,i,r,!1),l=(r&i.childLanes)!==0),f){if(l)return Ug(e,i,r);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),at(xn,xn.current),l)break;return null;case 22:case 23:return i.lanes=0,Eg(e,i,r);case 24:Ba(i,_n,e.memoizedState.cache)}return ga(e,i,r)}function Ng(e,i,r){if(e!==null)if(e.memoizedProps!==i.pendingProps)En=!0;else{if(!uh(e,r)&&(i.flags&128)===0)return En=!1,wy(e,i,r);En=(e.flags&131072)!==0}else En=!1,ze&&(i.flags&1048576)!==0&&l0(i,lc,i.index);switch(i.lanes=0,i.tag){case 16:t:{e=i.pendingProps;var l=i.elementType,f=l._init;if(l=f(l._payload),i.type=l,typeof l=="function")xf(l)?(e=Ns(l,e),i.tag=1,i=wg(null,i,l,e,r)):(i.tag=0,i=ih(null,i,l,e,r));else{if(l!=null){if(f=l.$$typeof,f===b){i.tag=11,i=Sg(null,i,l,e,r);break t}else if(f===N){i.tag=14,i=Mg(null,i,l,e,r);break t}}throw i=K(l)||l,Error(a(306,i,""))}}return i;case 0:return ih(e,i,i.type,i.pendingProps,r);case 1:return l=i.type,f=Ns(l,i.pendingProps),wg(e,i,l,f,r);case 3:t:{if(vt(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var m=i.memoizedState;f=m.element,Lf(e,i),ko(i,l,null,r);var E=i.memoizedState;if(l=E.cache,Ba(i,_n,l),l!==m.cache&&wf(i,[_n],r,!0),Vo(),l=E.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:E.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=Rg(e,i,l,r);break t}else if(l!==f){f=gi(Error(a(424)),i),Po(f),i=Rg(e,i,l,r);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(rn=Ni(e.firstChild),qn=i,ze=!0,As=null,Wi=!0,r=ug(i,null,l,r),i.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling}else{if(Oo(),l===f){i=ga(e,i,r);break t}Nn(e,i,l,r)}i=i.child}return i;case 26:return Rc(e,i),e===null?(r=zv(i.type,null,i.pendingProps,null))?i.memoizedState=r:ze||(r=i.type,e=i.pendingProps,l=kc(Q.current).createElement(r),l[vn]=i,l[an]=e,On(l,r,e),hn(l),i.stateNode=l):i.memoizedState=zv(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return wt(i),e===null&&ze&&(l=i.stateNode=Lv(i.type,i.pendingProps,Q.current),qn=i,Wi=!0,f=rn,Ja(i.type)?(Xh=f,rn=Ni(l.firstChild)):rn=f),Nn(e,i,i.pendingProps.children,r),Rc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&ze&&((f=l=rn)&&(l=eS(l,i.type,i.pendingProps,Wi),l!==null?(i.stateNode=l,qn=i,rn=Ni(l.firstChild),Wi=!1,f=!0):f=!1),f||ws(i)),wt(i),f=i.type,m=i.pendingProps,E=e!==null?e.memoizedProps:null,l=m.children,Hh(f,m)?l=null:E!==null&&Hh(f,E)&&(i.flags|=32),i.memoizedState!==null&&(f=Ff(e,i,xy,null,null,r),fl._currentValue=f),Rc(e,i),Nn(e,i,l,r),i.child;case 6:return e===null&&ze&&((e=r=rn)&&(r=nS(r,i.pendingProps,Wi),r!==null?(i.stateNode=r,qn=i,rn=null,e=!0):e=!1),e||ws(i)),null;case 13:return Cg(e,i,r);case 4:return vt(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=Rr(i,null,l,r):Nn(e,i,l,r),i.child;case 11:return Sg(e,i,i.type,i.pendingProps,r);case 7:return Nn(e,i,i.pendingProps,r),i.child;case 8:return Nn(e,i,i.pendingProps.children,r),i.child;case 12:return Nn(e,i,i.pendingProps.children,r),i.child;case 10:return l=i.pendingProps,Ba(i,i.type,l.value),Nn(e,i,l.children,r),i.child;case 9:return f=i.type._context,l=i.pendingProps.children,Cs(i),f=In(f),l=l(f),i.flags|=1,Nn(e,i,l,r),i.child;case 14:return Mg(e,i,i.type,i.pendingProps,r);case 15:return bg(e,i,i.type,i.pendingProps,r);case 19:return Ug(e,i,r);case 31:return l=i.pendingProps,r=i.mode,l={mode:l.mode,children:l.children},e===null?(r=Cc(l,r),r.ref=i.ref,i.child=r,r.return=i,i=r):(r=ca(e.child,l),r.ref=i.ref,i.child=r,r.return=i,i=r),i;case 22:return Eg(e,i,r);case 24:return Cs(i),l=In(_n),e===null?(f=Df(),f===null&&(f=Qe,m=Rf(),f.pooledCache=m,m.refCount++,m!==null&&(f.pooledCacheLanes|=r),f=m),i.memoizedState={parent:l,cache:f},Nf(i),Ba(i,_n,f)):((e.lanes&r)!==0&&(Lf(e,i),ko(i,null,null,r),Vo()),f=e.memoizedState,m=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Ba(i,_n,l)):(l=m.cache,Ba(i,_n,l),l!==f.cache&&wf(i,[_n],r,!0))),Nn(e,i,i.pendingProps.children,r),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function va(e){e.flags|=4}function Lg(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Gv(i)){if(i=yi.current,i!==null&&((Ue&4194048)===Ue?qi!==null:(Ue&62914560)!==Ue&&(Ue&536870912)===0||i!==qi))throw Ho=Uf,g0;e.flags|=8192}}function Dc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Nt():536870912,e.lanes|=i,Nr|=i)}function Ko(e,i){if(!ze)switch(e.tailMode){case"hidden":i=e.tail;for(var r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function en(e){var i=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(i)for(var f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=r,i}function Ry(e,i,r){var l=i.pendingProps;switch(bf(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(i),null;case 1:return en(i),null;case 3:return r=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),da(_n),Rt(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Lo(i)?va(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,f0())),en(i),null;case 26:return r=i.memoizedState,e===null?(va(i),r!==null?(en(i),Lg(i,r)):(en(i),i.flags&=-16777217)):r?r!==e.memoizedState?(va(i),en(i),Lg(i,r)):(en(i),i.flags&=-16777217):(e.memoizedProps!==l&&va(i),en(i),i.flags&=-16777217),null;case 27:Xt(i),r=Q.current;var f=i.type;if(e!==null&&i.stateNode!=null)e.memoizedProps!==l&&va(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return en(i),null}e=_t.current,Lo(i)?c0(i):(e=Lv(f,l,r),i.stateNode=e,va(i))}return en(i),null;case 5:if(Xt(i),r=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&va(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return en(i),null}if(e=_t.current,Lo(i))c0(i);else{switch(f=kc(Q.current),e){case 1:e=f.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:e=f.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":e=f.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":e=f.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?f.createElement("select",{is:l.is}):f.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?f.createElement(r,{is:l.is}):f.createElement(r)}}e[vn]=i,e[an]=l;t:for(f=i.child;f!==null;){if(f.tag===5||f.tag===6)e.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===i)break t;for(;f.sibling===null;){if(f.return===null||f.return===i)break t;f=f.return}f.sibling.return=f.return,f=f.sibling}i.stateNode=e;t:switch(On(e,r,l),r){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&va(i)}}return en(i),i.flags&=-16777217,null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&va(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=Q.current,Lo(i)){if(e=i.stateNode,r=i.memoizedProps,l=null,f=qn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[vn]=i,e=!!(e.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||Av(e.nodeValue,r)),e||ws(i)}else e=kc(e).createTextNode(l),e[vn]=i,i.stateNode=e}return en(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=Lo(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[vn]=i}else Oo(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;en(i),f=!1}else f=f0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(ma(i),i):(ma(i),null)}if(ma(i),(i.flags&128)!==0)return i.lanes=r,i;if(r=l!==null,e=e!==null&&e.memoizedState!==null,r){l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool);var m=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(m=l.memoizedState.cachePool.pool),m!==f&&(l.flags|=2048)}return r!==e&&r&&(i.child.flags|=8192),Dc(i,i.updateQueue),en(i),null;case 4:return Rt(),e===null&&Ph(i.stateNode.containerInfo),en(i),null;case 10:return da(i.type),en(i),null;case 19:if(nt(xn),f=i.memoizedState,f===null)return en(i),null;if(l=(i.flags&128)!==0,m=f.rendering,m===null)if(l)Ko(f,!1);else{if(on!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(m=Tc(e),m!==null){for(i.flags|=128,Ko(f,!1),e=m.updateQueue,i.updateQueue=e,Dc(i,e),i.subtreeFlags=0,e=r,r=i.child;r!==null;)o0(r,e),r=r.sibling;return at(xn,xn.current&1|2),i.child}e=e.sibling}f.tail!==null&&Pt()>Lc&&(i.flags|=128,l=!0,Ko(f,!1),i.lanes=4194304)}else{if(!l)if(e=Tc(m),e!==null){if(i.flags|=128,l=!0,e=e.updateQueue,i.updateQueue=e,Dc(i,e),Ko(f,!0),f.tail===null&&f.tailMode==="hidden"&&!m.alternate&&!ze)return en(i),null}else 2*Pt()-f.renderingStartTime>Lc&&r!==536870912&&(i.flags|=128,l=!0,Ko(f,!1),i.lanes=4194304);f.isBackwards?(m.sibling=i.child,i.child=m):(e=f.last,e!==null?e.sibling=m:i.child=m,f.last=m)}return f.tail!==null?(i=f.tail,f.rendering=i,f.tail=i.sibling,f.renderingStartTime=Pt(),i.sibling=null,e=xn.current,at(xn,l?e&1|2:e&1),i):(en(i),null);case 22:case 23:return ma(i),Bf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(r&536870912)!==0&&(i.flags&128)===0&&(en(i),i.subtreeFlags&6&&(i.flags|=8192)):en(i),r=i.updateQueue,r!==null&&Dc(i,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==r&&(i.flags|=2048),e!==null&&nt(Ds),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),i.memoizedState.cache!==r&&(i.flags|=2048),da(_n),en(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function Cy(e,i){switch(bf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return da(_n),Rt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Xt(i),null;case 13:if(ma(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Oo()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return nt(xn),null;case 4:return Rt(),null;case 10:return da(i.type),null;case 22:case 23:return ma(i),Bf(),e!==null&&nt(Ds),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return da(_n),null;case 25:return null;default:return null}}function Og(e,i){switch(bf(i),i.tag){case 3:da(_n),Rt();break;case 26:case 27:case 5:Xt(i);break;case 4:Rt();break;case 13:ma(i);break;case 19:nt(xn);break;case 10:da(i.type);break;case 22:case 23:ma(i),Bf(),e!==null&&nt(Ds);break;case 24:da(_n)}}function Qo(e,i){try{var r=i.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&e)===e){l=void 0;var m=r.create,E=r.inst;l=m(),E.destroy=l}r=r.next}while(r!==f)}}catch(z){Ze(i,i.return,z)}}function Xa(e,i,r){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var m=f.next;l=m;do{if((l.tag&e)===e){var E=l.inst,z=E.destroy;if(z!==void 0){E.destroy=void 0,f=i;var j=r,ft=z;try{ft()}catch(Mt){Ze(f,j,Mt)}}}l=l.next}while(l!==m)}}catch(Mt){Ze(i,i.return,Mt)}}function Pg(e){var i=e.updateQueue;if(i!==null){var r=e.stateNode;try{M0(i,r)}catch(l){Ze(e,e.return,l)}}}function zg(e,i,r){r.props=Ns(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(l){Ze(e,i,l)}}function Jo(e,i){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof r=="function"?e.refCleanup=r(l):r.current=l}}catch(f){Ze(e,i,f)}}function Yi(e,i){var r=e.ref,l=e.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){Ze(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){Ze(e,i,f)}else r.current=null}function Bg(e){var i=e.type,r=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break t;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){Ze(e,e.return,f)}}function fh(e,i,r){try{var l=e.stateNode;Ky(l,e.type,r,i),l[an]=i}catch(f){Ze(e,e.return,f)}}function Ig(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ja(e.type)||e.tag===4}function hh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Ig(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ja(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dh(e,i,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,i):(i=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,i.appendChild(e),r=r._reactRootContainer,r!=null||i.onclick!==null||(i.onclick=Vc));else if(l!==4&&(l===27&&Ja(e.type)&&(r=e.stateNode,i=null),e=e.child,e!==null))for(dh(e,i,r),e=e.sibling;e!==null;)dh(e,i,r),e=e.sibling}function Uc(e,i,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?r.insertBefore(e,i):r.appendChild(e);else if(l!==4&&(l===27&&Ja(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(Uc(e,i,r),e=e.sibling;e!==null;)Uc(e,i,r),e=e.sibling}function Fg(e){var i=e.stateNode,r=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);On(i,l,r),i[vn]=e,i[an]=r}catch(m){Ze(e,e.return,m)}}var _a=!1,fn=!1,ph=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,Tn=null;function Dy(e,i){if(e=e.containerInfo,Ih=Zc,e=Qm(e),hf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var f=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var E=0,z=-1,j=-1,ft=0,Mt=0,Et=e,ht=null;e:for(;;){for(var pt;Et!==r||f!==0&&Et.nodeType!==3||(z=E+f),Et!==m||l!==0&&Et.nodeType!==3||(j=E+l),Et.nodeType===3&&(E+=Et.nodeValue.length),(pt=Et.firstChild)!==null;)ht=Et,Et=pt;for(;;){if(Et===e)break e;if(ht===r&&++ft===f&&(z=E),ht===m&&++Mt===l&&(j=E),(pt=Et.nextSibling)!==null)break;Et=ht,ht=Et.parentNode}Et=pt}r=z===-1||j===-1?null:{start:z,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(Fh={focusedElem:e,selectionRange:r},Zc=!1,Tn=i;Tn!==null;)if(i=Tn,e=i.child,(i.subtreeFlags&1024)!==0&&e!==null)e.return=i,Tn=e;else for(;Tn!==null;){switch(i=Tn,m=i.alternate,e=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&m!==null){e=void 0,r=i,f=m.memoizedProps,m=m.memoizedState,l=r.stateNode;try{var fe=Ns(r.type,f,r.elementType===r.type);e=l.getSnapshotBeforeUpdate(fe,m),l.__reactInternalSnapshotBeforeUpdate=e}catch(le){Ze(r,r.return,le)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,r=e.nodeType,r===9)Vh(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Vh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Tn=e;break}Tn=i.return}}function Gg(e,i,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Wa(e,r),l&4&&Qo(5,r);break;case 1:if(Wa(e,r),l&4)if(e=r.stateNode,i===null)try{e.componentDidMount()}catch(E){Ze(r,r.return,E)}else{var f=Ns(r.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(E){Ze(r,r.return,E)}}l&64&&Pg(r),l&512&&Jo(r,r.return);break;case 3:if(Wa(e,r),l&64&&(e=r.updateQueue,e!==null)){if(i=null,r.child!==null)switch(r.child.tag){case 27:case 5:i=r.child.stateNode;break;case 1:i=r.child.stateNode}try{M0(e,i)}catch(E){Ze(r,r.return,E)}}break;case 27:i===null&&l&4&&Fg(r);case 26:case 5:Wa(e,r),i===null&&l&4&&Bg(r),l&512&&Jo(r,r.return);break;case 12:Wa(e,r);break;case 13:Wa(e,r),l&4&&Xg(e,r),l&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=Fy.bind(null,r),iS(e,r))));break;case 22:if(l=r.memoizedState!==null||_a,!l){i=i!==null&&i.memoizedState!==null||fn,f=_a;var m=fn;_a=l,(fn=i)&&!m?qa(e,r,(r.subtreeFlags&8772)!==0):Wa(e,r),_a=f,fn=m}break;case 30:break;default:Wa(e,r)}}function Vg(e){var i=e.alternate;i!==null&&(e.alternate=null,Vg(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&cr(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,ti=!1;function xa(e,i,r){for(r=r.child;r!==null;)kg(e,i,r),r=r.sibling}function kg(e,i,r){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(xt,r)}catch{}switch(r.tag){case 26:fn||Yi(r,i),xa(e,i,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:fn||Yi(r,i);var l=tn,f=ti;Ja(r.type)&&(tn=r.stateNode,ti=!1),xa(e,i,r),ol(r.stateNode),tn=l,ti=f;break;case 5:fn||Yi(r,i);case 6:if(l=tn,f=ti,tn=null,xa(e,i,r),tn=l,ti=f,tn!==null)if(ti)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(r.stateNode)}catch(m){Ze(r,i,m)}else try{tn.removeChild(r.stateNode)}catch(m){Ze(r,i,m)}break;case 18:tn!==null&&(ti?(e=tn,Uv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),ml(e)):Uv(tn,r.stateNode));break;case 4:l=tn,f=ti,tn=r.stateNode.containerInfo,ti=!0,xa(e,i,r),tn=l,ti=f;break;case 0:case 11:case 14:case 15:fn||Xa(2,r,i),fn||Xa(4,r,i),xa(e,i,r);break;case 1:fn||(Yi(r,i),l=r.stateNode,typeof l.componentWillUnmount=="function"&&zg(r,i,l)),xa(e,i,r);break;case 21:xa(e,i,r);break;case 22:fn=(l=fn)||r.memoizedState!==null,xa(e,i,r),fn=l;break;default:xa(e,i,r)}}function Xg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ml(e)}catch(r){Ze(i,i.return,r)}}function Uy(e){switch(e.tag){case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new Hg),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new Hg),i;default:throw Error(a(435,e.tag))}}function mh(e,i){var r=Uy(e);i.forEach(function(l){var f=Hy.bind(null,e,l);r.has(l)||(r.add(l),l.then(f,f))})}function ri(e,i){var r=i.deletions;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l],m=e,E=i,z=E;t:for(;z!==null;){switch(z.tag){case 27:if(Ja(z.type)){tn=z.stateNode,ti=!1;break t}break;case 5:tn=z.stateNode,ti=!1;break t;case 3:case 4:tn=z.stateNode.containerInfo,ti=!0;break t}z=z.return}if(tn===null)throw Error(a(160));kg(m,E,f),tn=null,ti=!1,m=f.alternate,m!==null&&(m.return=null),f.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Wg(i,e),i=i.sibling}var Ui=null;function Wg(e,i){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ri(i,e),oi(e),l&4&&(Xa(3,e,e.return),Qo(3,e),Xa(5,e,e.return));break;case 1:ri(i,e),oi(e),l&512&&(fn||r===null||Yi(r,r.return)),l&64&&_a&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?l:r.concat(l))));break;case 26:var f=Ui;if(ri(i,e),oi(e),l&512&&(fn||r===null||Yi(r,r.return)),l&4){var m=r!==null?r.memoizedState:null;if(l=e.memoizedState,r===null)if(l===null)if(e.stateNode===null){t:{l=e.type,r=e.memoizedProps,f=f.ownerDocument||f;e:switch(l){case"title":m=f.getElementsByTagName("title")[0],(!m||m[Xi]||m[vn]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=f.createElement(l),f.head.insertBefore(m,f.querySelector("head > title"))),On(m,l,r),m[vn]=e,hn(m),l=m;break t;case"link":var E=Fv("link","href",f).get(l+(r.href||""));if(E){for(var z=0;z<E.length;z++)if(m=E[z],m.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&m.getAttribute("rel")===(r.rel==null?null:r.rel)&&m.getAttribute("title")===(r.title==null?null:r.title)&&m.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){E.splice(z,1);break e}}m=f.createElement(l),On(m,l,r),f.head.appendChild(m);break;case"meta":if(E=Fv("meta","content",f).get(l+(r.content||""))){for(z=0;z<E.length;z++)if(m=E[z],m.getAttribute("content")===(r.content==null?null:""+r.content)&&m.getAttribute("name")===(r.name==null?null:r.name)&&m.getAttribute("property")===(r.property==null?null:r.property)&&m.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&m.getAttribute("charset")===(r.charSet==null?null:r.charSet)){E.splice(z,1);break e}}m=f.createElement(l),On(m,l,r),f.head.appendChild(m);break;default:throw Error(a(468,l))}m[vn]=e,hn(m),l=m}e.stateNode=l}else Hv(f,e.type,e.stateNode);else e.stateNode=Iv(f,l,e.memoizedProps);else m!==l?(m===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):m.count--,l===null?Hv(f,e.type,e.stateNode):Iv(f,l,e.memoizedProps)):l===null&&e.stateNode!==null&&fh(e,e.memoizedProps,r.memoizedProps)}break;case 27:ri(i,e),oi(e),l&512&&(fn||r===null||Yi(r,r.return)),r!==null&&l&4&&fh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(ri(i,e),oi(e),l&512&&(fn||r===null||Yi(r,r.return)),e.flags&32){f=e.stateNode;try{Qn(f,"")}catch(pt){Ze(e,e.return,pt)}}l&4&&e.stateNode!=null&&(f=e.memoizedProps,fh(e,f,r!==null?r.memoizedProps:f)),l&1024&&(ph=!0);break;case 6:if(ri(i,e),oi(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,r=e.stateNode;try{r.nodeValue=l}catch(pt){Ze(e,e.return,pt)}}break;case 3:if(qc=null,f=Ui,Ui=Xc(i.containerInfo),ri(i,e),Ui=f,oi(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{ml(i.containerInfo)}catch(pt){Ze(e,e.return,pt)}ph&&(ph=!1,qg(e));break;case 4:l=Ui,Ui=Xc(e.stateNode.containerInfo),ri(i,e),oi(e),Ui=l;break;case 12:ri(i,e),oi(e);break;case 13:ri(i,e),oi(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Sh=Pt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,mh(e,l)));break;case 22:f=e.memoizedState!==null;var j=r!==null&&r.memoizedState!==null,ft=_a,Mt=fn;if(_a=ft||f,fn=Mt||j,ri(i,e),fn=Mt,_a=ft,oi(e),l&8192)t:for(i=e.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,f&&(r===null||j||_a||fn||Ls(e)),r=null,i=e;;){if(i.tag===5||i.tag===26){if(r===null){j=r=i;try{if(m=j.stateNode,f)E=m.style,typeof E.setProperty=="function"?E.setProperty("display","none","important"):E.display="none";else{z=j.stateNode;var Et=j.memoizedProps.style,ht=Et!=null&&Et.hasOwnProperty("display")?Et.display:null;z.style.display=ht==null||typeof ht=="boolean"?"":(""+ht).trim()}}catch(pt){Ze(j,j.return,pt)}}}else if(i.tag===6){if(r===null){j=i;try{j.stateNode.nodeValue=f?"":j.memoizedProps}catch(pt){Ze(j,j.return,pt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;r===i&&(r=null),i=i.return}r===i&&(r=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(r=l.retryQueue,r!==null&&(l.retryQueue=null,mh(e,r))));break;case 19:ri(i,e),oi(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,mh(e,l)));break;case 30:break;case 21:break;default:ri(i,e),oi(e)}}function oi(e){var i=e.flags;if(i&2){try{for(var r,l=e.return;l!==null;){if(Ig(l)){r=l;break}l=l.return}if(r==null)throw Error(a(160));switch(r.tag){case 27:var f=r.stateNode,m=hh(e);Uc(e,m,f);break;case 5:var E=r.stateNode;r.flags&32&&(Qn(E,""),r.flags&=-33);var z=hh(e);Uc(e,z,E);break;case 3:case 4:var j=r.stateNode.containerInfo,ft=hh(e);dh(e,ft,j);break;default:throw Error(a(161))}}catch(Mt){Ze(e,e.return,Mt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function qg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;qg(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Wa(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Gg(e,i.alternate,i),i=i.sibling}function Ls(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Xa(4,i,i.return),Ls(i);break;case 1:Yi(i,i.return);var r=i.stateNode;typeof r.componentWillUnmount=="function"&&zg(i,i.return,r),Ls(i);break;case 27:ol(i.stateNode);case 26:case 5:Yi(i,i.return),Ls(i);break;case 22:i.memoizedState===null&&Ls(i);break;case 30:Ls(i);break;default:Ls(i)}e=e.sibling}}function qa(e,i,r){for(r=r&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,f=e,m=i,E=m.flags;switch(m.tag){case 0:case 11:case 15:qa(f,m,r),Qo(4,m);break;case 1:if(qa(f,m,r),l=m,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(ft){Ze(l,l.return,ft)}if(l=m,f=l.updateQueue,f!==null){var z=l.stateNode;try{var j=f.shared.hiddenCallbacks;if(j!==null)for(f.shared.hiddenCallbacks=null,f=0;f<j.length;f++)S0(j[f],z)}catch(ft){Ze(l,l.return,ft)}}r&&E&64&&Pg(m),Jo(m,m.return);break;case 27:Fg(m);case 26:case 5:qa(f,m,r),r&&l===null&&E&4&&Bg(m),Jo(m,m.return);break;case 12:qa(f,m,r);break;case 13:qa(f,m,r),r&&E&4&&Xg(f,m);break;case 22:m.memoizedState===null&&qa(f,m,r),Jo(m,m.return);break;case 30:break;default:qa(f,m,r)}i=i.sibling}}function gh(e,i){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&Bo(r))}function vh(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Bo(e))}function ji(e,i,r,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Yg(e,i,r,l),i=i.sibling}function Yg(e,i,r,l){var f=i.flags;switch(i.tag){case 0:case 11:case 15:ji(e,i,r,l),f&2048&&Qo(9,i);break;case 1:ji(e,i,r,l);break;case 3:ji(e,i,r,l),f&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Bo(e)));break;case 12:if(f&2048){ji(e,i,r,l),e=i.stateNode;try{var m=i.memoizedProps,E=m.id,z=m.onPostCommit;typeof z=="function"&&z(E,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(j){Ze(i,i.return,j)}}else ji(e,i,r,l);break;case 13:ji(e,i,r,l);break;case 23:break;case 22:m=i.stateNode,E=i.alternate,i.memoizedState!==null?m._visibility&2?ji(e,i,r,l):$o(e,i):m._visibility&2?ji(e,i,r,l):(m._visibility|=2,Cr(e,i,r,l,(i.subtreeFlags&10256)!==0)),f&2048&&gh(E,i);break;case 24:ji(e,i,r,l),f&2048&&vh(i.alternate,i);break;default:ji(e,i,r,l)}}function Cr(e,i,r,l,f){for(f=f&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var m=e,E=i,z=r,j=l,ft=E.flags;switch(E.tag){case 0:case 11:case 15:Cr(m,E,z,j,f),Qo(8,E);break;case 23:break;case 22:var Mt=E.stateNode;E.memoizedState!==null?Mt._visibility&2?Cr(m,E,z,j,f):$o(m,E):(Mt._visibility|=2,Cr(m,E,z,j,f)),f&&ft&2048&&gh(E.alternate,E);break;case 24:Cr(m,E,z,j,f),f&&ft&2048&&vh(E.alternate,E);break;default:Cr(m,E,z,j,f)}i=i.sibling}}function $o(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var r=e,l=i,f=l.flags;switch(l.tag){case 22:$o(r,l),f&2048&&gh(l.alternate,l);break;case 24:$o(r,l),f&2048&&vh(l.alternate,l);break;default:$o(r,l)}i=i.sibling}}var tl=8192;function Dr(e){if(e.subtreeFlags&tl)for(e=e.child;e!==null;)jg(e),e=e.sibling}function jg(e){switch(e.tag){case 26:Dr(e),e.flags&tl&&e.memoizedState!==null&&gS(Ui,e.memoizedState,e.memoizedProps);break;case 5:Dr(e);break;case 3:case 4:var i=Ui;Ui=Xc(e.stateNode.containerInfo),Dr(e),Ui=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=tl,tl=16777216,Dr(e),tl=i):Dr(e));break;default:Dr(e)}}function Zg(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function el(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Tn=l,Qg(l,e)}Zg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Kg(e),e=e.sibling}function Kg(e){switch(e.tag){case 0:case 11:case 15:el(e),e.flags&2048&&Xa(9,e,e.return);break;case 3:el(e);break;case 12:el(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,Nc(e)):el(e);break;default:el(e)}}function Nc(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];Tn=l,Qg(l,e)}Zg(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Xa(8,i,i.return),Nc(i);break;case 22:r=i.stateNode,r._visibility&2&&(r._visibility&=-3,Nc(i));break;default:Nc(i)}e=e.sibling}}function Qg(e,i){for(;Tn!==null;){var r=Tn;switch(r.tag){case 0:case 11:case 15:Xa(8,r,i);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Bo(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Tn=l;else t:for(r=e;Tn!==null;){l=Tn;var f=l.sibling,m=l.return;if(Vg(l),l===r){Tn=null;break t}if(f!==null){f.return=m,Tn=f;break t}Tn=m}}}var Ny={getCacheForType:function(e){var i=In(_n),r=i.data.get(e);return r===void 0&&(r=e(),i.data.set(e,r)),r}},Ly=typeof WeakMap=="function"?WeakMap:Map,He=0,Qe=null,Ae=null,Ue=0,Ge=0,li=null,Ya=!1,Ur=!1,_h=!1,ya=0,on=0,ja=0,Os=0,xh=0,Si=0,Nr=0,nl=null,ei=null,yh=!1,Sh=0,Lc=1/0,Oc=null,Za=null,Ln=0,Ka=null,Lr=null,Or=0,Mh=0,bh=null,Jg=null,il=0,Eh=null;function ci(){if((He&2)!==0&&Ue!==0)return Ue&-Ue;if(B.T!==null){var e=Sr;return e!==0?e:Uh()}return Ne()}function $g(){Si===0&&(Si=(Ue&536870912)===0||ze?et():536870912);var e=yi.current;return e!==null&&(e.flags|=32),Si}function ui(e,i,r){(e===Qe&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)&&(Pr(e,0),Qa(e,Ue,Si,!1)),qt(e,r),((He&2)===0||e!==Qe)&&(e===Qe&&((He&2)===0&&(Os|=r),on===4&&Qa(e,Ue,Si,!1)),Zi(e))}function tv(e,i,r){if((He&6)!==0)throw Error(a(327));var l=!r&&(i&124)===0&&(i&e.expiredLanes)===0||It(e,i),f=l?zy(e,i):wh(e,i,!0),m=l;do{if(f===0){Ur&&!l&&Qa(e,i,0,!1);break}else{if(r=e.current.alternate,m&&!Oy(r)){f=wh(e,i,!1),m=!1;continue}if(f===2){if(m=i,e.errorRecoveryDisabledLanes&m)var E=0;else E=e.pendingLanes&-536870913,E=E!==0?E:E&536870912?536870912:0;if(E!==0){i=E;t:{var z=e;f=nl;var j=z.current.memoizedState.isDehydrated;if(j&&(Pr(z,E).flags|=256),E=wh(z,E,!1),E!==2){if(_h&&!j){z.errorRecoveryDisabledLanes|=m,Os|=m,f=4;break t}m=ei,ei=f,m!==null&&(ei===null?ei=m:ei.push.apply(ei,m))}f=E}if(m=!1,f!==2)continue}}if(f===1){Pr(e,0),Qa(e,i,0,!0);break}t:{switch(l=e,m=f,m){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:Qa(l,i,Si,!Ya);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=Sh+300-Pt(),10<f)){if(Qa(l,i,Si,!Ya),Jt(l,0,!0)!==0)break t;l.timeoutHandle=Cv(ev.bind(null,l,r,ei,Oc,yh,i,Si,Os,Nr,Ya,m,2,-0,0),f);break t}ev(l,r,ei,Oc,yh,i,Si,Os,Nr,Ya,m,0,-0,0)}}break}while(!0);Zi(e)}function ev(e,i,r,l,f,m,E,z,j,ft,Mt,Et,ht,pt){if(e.timeoutHandle=-1,Et=i.subtreeFlags,(Et&8192||(Et&16785408)===16785408)&&(ul={stylesheets:null,count:0,unsuspend:mS},jg(i),Et=vS(),Et!==null)){e.cancelPendingCommit=Et(lv.bind(null,e,i,m,r,l,f,E,z,j,Mt,1,ht,pt)),Qa(e,m,E,!ft);return}lv(e,i,m,r,l,f,E,z,j)}function Oy(e){for(var i=e;;){var r=i.tag;if((r===0||r===11||r===15)&&i.flags&16384&&(r=i.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],m=f.getSnapshot;f=f.value;try{if(!ai(m(),f))return!1}catch{return!1}}if(r=i.child,i.subtreeFlags&16384&&r!==null)r.return=i,i=r;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Qa(e,i,r,l){i&=~xh,i&=~Os,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var m=31-Bt(f),E=1<<m;l[m]=-1,f&=~E}r!==0&&Tt(e,r,i)}function Pc(){return(He&6)===0?(al(0),!1):!0}function Th(){if(Ae!==null){if(Ge===0)var e=Ae.return;else e=Ae,ha=Rs=null,Vf(e),wr=null,jo=0,e=Ae;for(;e!==null;)Og(e.alternate,e),e=e.return;Ae=null}}function Pr(e,i){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,Jy(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Th(),Qe=e,Ae=r=ca(e.current,null),Ue=i,Ge=0,li=null,Ya=!1,Ur=It(e,i),_h=!1,Nr=Si=xh=Os=ja=on=0,ei=nl=null,yh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var f=31-Bt(l),m=1<<f;i|=e[f],l&=~m}return ya=i,ic(),r}function nv(e,i){Se=null,B.H=Mc,i===Fo||i===hc?(i=x0(),Ge=3):i===g0?(i=x0(),Ge=4):Ge=i===yg?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,li=i,Ae===null&&(on=1,wc(e,gi(i,e.current)))}function iv(){var e=B.H;return B.H=Mc,e===null?Mc:e}function av(){var e=B.A;return B.A=Ny,e}function Ah(){on=4,Ya||(Ue&4194048)!==Ue&&yi.current!==null||(Ur=!0),(ja&134217727)===0&&(Os&134217727)===0||Qe===null||Qa(Qe,Ue,Si,!1)}function wh(e,i,r){var l=He;He|=2;var f=iv(),m=av();(Qe!==e||Ue!==i)&&(Oc=null,Pr(e,i)),i=!1;var E=on;t:do try{if(Ge!==0&&Ae!==null){var z=Ae,j=li;switch(Ge){case 8:Th(),E=6;break t;case 3:case 2:case 9:case 6:yi.current===null&&(i=!0);var ft=Ge;if(Ge=0,li=null,zr(e,z,j,ft),r&&Ur){E=0;break t}break;default:ft=Ge,Ge=0,li=null,zr(e,z,j,ft)}}Py(),E=on;break}catch(Mt){nv(e,Mt)}while(!0);return i&&e.shellSuspendCounter++,ha=Rs=null,He=l,B.H=f,B.A=m,Ae===null&&(Qe=null,Ue=0,ic()),E}function Py(){for(;Ae!==null;)sv(Ae)}function zy(e,i){var r=He;He|=2;var l=iv(),f=av();Qe!==e||Ue!==i?(Oc=null,Lc=Pt()+500,Pr(e,i)):Ur=It(e,i);t:do try{if(Ge!==0&&Ae!==null){i=Ae;var m=li;e:switch(Ge){case 1:Ge=0,li=null,zr(e,i,m,1);break;case 2:case 9:if(v0(m)){Ge=0,li=null,rv(i);break}i=function(){Ge!==2&&Ge!==9||Qe!==e||(Ge=7),Zi(e)},m.then(i,i);break t;case 3:Ge=7;break t;case 4:Ge=5;break t;case 7:v0(m)?(Ge=0,li=null,rv(i)):(Ge=0,li=null,zr(e,i,m,7));break;case 5:var E=null;switch(Ae.tag){case 26:E=Ae.memoizedState;case 5:case 27:var z=Ae;if(!E||Gv(E)){Ge=0,li=null;var j=z.sibling;if(j!==null)Ae=j;else{var ft=z.return;ft!==null?(Ae=ft,zc(ft)):Ae=null}break e}}Ge=0,li=null,zr(e,i,m,5);break;case 6:Ge=0,li=null,zr(e,i,m,6);break;case 8:Th(),on=6;break t;default:throw Error(a(462))}}By();break}catch(Mt){nv(e,Mt)}while(!0);return ha=Rs=null,B.H=l,B.A=f,He=r,Ae!==null?0:(Qe=null,Ue=0,ic(),on)}function By(){for(;Ae!==null&&!ee();)sv(Ae)}function sv(e){var i=Ng(e.alternate,e,ya);e.memoizedProps=e.pendingProps,i===null?zc(e):Ae=i}function rv(e){var i=e,r=i.alternate;switch(i.tag){case 15:case 0:i=Ag(r,i,i.pendingProps,i.type,void 0,Ue);break;case 11:i=Ag(r,i,i.pendingProps,i.type.render,i.ref,Ue);break;case 5:Vf(i);default:Og(r,i),i=Ae=o0(i,ya),i=Ng(r,i,ya)}e.memoizedProps=e.pendingProps,i===null?zc(e):Ae=i}function zr(e,i,r,l){ha=Rs=null,Vf(i),wr=null,jo=0;var f=i.return;try{if(Ay(e,f,i,r,Ue)){on=1,wc(e,gi(r,e.current)),Ae=null;return}}catch(m){if(f!==null)throw Ae=f,m;on=1,wc(e,gi(r,e.current)),Ae=null;return}i.flags&32768?(ze||l===1?e=!0:Ur||(Ue&536870912)!==0?e=!1:(Ya=e=!0,(l===2||l===9||l===3||l===6)&&(l=yi.current,l!==null&&l.tag===13&&(l.flags|=16384))),ov(i,e)):zc(i)}function zc(e){var i=e;do{if((i.flags&32768)!==0){ov(i,Ya);return}e=i.return;var r=Ry(i.alternate,i,ya);if(r!==null){Ae=r;return}if(i=i.sibling,i!==null){Ae=i;return}Ae=i=e}while(i!==null);on===0&&(on=5)}function ov(e,i){do{var r=Cy(e.alternate,e);if(r!==null){r.flags&=32767,Ae=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!i&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=r}while(e!==null);on=6,Ae=null}function lv(e,i,r,l,f,m,E,z,j){e.cancelPendingCommit=null;do Bc();while(Ln!==0);if((He&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(m=i.lanes|i.childLanes,m|=vf,Dt(e,r,m,E,z,j),e===Qe&&(Ae=Qe=null,Ue=0),Lr=i,Ka=e,Or=r,Mh=m,bh=f,Jg=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Gy(lt,function(){return dv(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,f=G.p,G.p=2,E=He,He|=4;try{Dy(e,i,r)}finally{He=E,G.p=f,B.T=l}}Ln=1,cv(),uv(),fv()}}function cv(){if(Ln===1){Ln=0;var e=Ka,i=Lr,r=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||r){r=B.T,B.T=null;var l=G.p;G.p=2;var f=He;He|=4;try{Wg(i,e);var m=Fh,E=Qm(e.containerInfo),z=m.focusedElem,j=m.selectionRange;if(E!==z&&z&&z.ownerDocument&&Km(z.ownerDocument.documentElement,z)){if(j!==null&&hf(z)){var ft=j.start,Mt=j.end;if(Mt===void 0&&(Mt=ft),"selectionStart"in z)z.selectionStart=ft,z.selectionEnd=Math.min(Mt,z.value.length);else{var Et=z.ownerDocument||document,ht=Et&&Et.defaultView||window;if(ht.getSelection){var pt=ht.getSelection(),fe=z.textContent.length,le=Math.min(j.start,fe),We=j.end===void 0?le:Math.min(j.end,fe);!pt.extend&&le>We&&(E=We,We=le,le=E);var st=Zm(z,le),$=Zm(z,We);if(st&&$&&(pt.rangeCount!==1||pt.anchorNode!==st.node||pt.anchorOffset!==st.offset||pt.focusNode!==$.node||pt.focusOffset!==$.offset)){var ut=Et.createRange();ut.setStart(st.node,st.offset),pt.removeAllRanges(),le>We?(pt.addRange(ut),pt.extend($.node,$.offset)):(ut.setEnd($.node,$.offset),pt.addRange(ut))}}}}for(Et=[],pt=z;pt=pt.parentNode;)pt.nodeType===1&&Et.push({element:pt,left:pt.scrollLeft,top:pt.scrollTop});for(typeof z.focus=="function"&&z.focus(),z=0;z<Et.length;z++){var bt=Et[z];bt.element.scrollLeft=bt.left,bt.element.scrollTop=bt.top}}Zc=!!Ih,Fh=Ih=null}finally{He=f,G.p=l,B.T=r}}e.current=i,Ln=2}}function uv(){if(Ln===2){Ln=0;var e=Ka,i=Lr,r=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||r){r=B.T,B.T=null;var l=G.p;G.p=2;var f=He;He|=4;try{Gg(e,i.alternate,i)}finally{He=f,G.p=l,B.T=r}}Ln=3}}function fv(){if(Ln===4||Ln===3){Ln=0,Wt();var e=Ka,i=Lr,r=Or,l=Jg;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Ln=5:(Ln=0,Lr=Ka=null,hv(e,e.pendingLanes));var f=e.pendingLanes;if(f===0&&(Za=null),Fe(r),i=i.stateNode,St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(xt,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,f=G.p,G.p=2,B.T=null;try{for(var m=e.onRecoverableError,E=0;E<l.length;E++){var z=l[E];m(z.value,{componentStack:z.stack})}}finally{B.T=i,G.p=f}}(Or&3)!==0&&Bc(),Zi(e),f=e.pendingLanes,(r&4194090)!==0&&(f&42)!==0?e===Eh?il++:(il=0,Eh=e):il=0,al(0)}}function hv(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,Bo(i)))}function Bc(e){return cv(),uv(),fv(),dv()}function dv(){if(Ln!==5)return!1;var e=Ka,i=Mh;Mh=0;var r=Fe(Or),l=B.T,f=G.p;try{G.p=32>r?32:r,B.T=null,r=bh,bh=null;var m=Ka,E=Or;if(Ln=0,Lr=Ka=null,Or=0,(He&6)!==0)throw Error(a(331));var z=He;if(He|=4,Kg(m.current),Yg(m,m.current,E,r),He=z,al(0,!1),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(xt,m)}catch{}return!0}finally{G.p=f,B.T=l,hv(e,i)}}function pv(e,i,r){i=gi(r,i),i=nh(e.stateNode,i,2),e=Ha(e,i,2),e!==null&&(qt(e,2),Zi(e))}function Ze(e,i,r){if(e.tag===3)pv(e,e,r);else for(;i!==null;){if(i.tag===3){pv(i,e,r);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Za===null||!Za.has(l))){e=gi(r,e),r=_g(2),l=Ha(i,r,2),l!==null&&(xg(r,l,i,e),qt(l,2),Zi(l));break}}i=i.return}}function Rh(e,i,r){var l=e.pingCache;if(l===null){l=e.pingCache=new Ly;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(r)||(_h=!0,f.add(r),e=Iy.bind(null,e,i,r),i.then(e,e))}function Iy(e,i,r){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,Qe===e&&(Ue&r)===r&&(on===4||on===3&&(Ue&62914560)===Ue&&300>Pt()-Sh?(He&2)===0&&Pr(e,0):xh|=r,Nr===Ue&&(Nr=0)),Zi(e)}function mv(e,i){i===0&&(i=Nt()),e=vr(e,i),e!==null&&(qt(e,i),Zi(e))}function Fy(e){var i=e.memoizedState,r=0;i!==null&&(r=i.retryLane),mv(e,r)}function Hy(e,i){var r=0;switch(e.tag){case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),mv(e,r)}function Gy(e,i){return Y(e,i)}var Ic=null,Br=null,Ch=!1,Fc=!1,Dh=!1,Ps=0;function Zi(e){e!==Br&&e.next===null&&(Br===null?Ic=Br=e:Br=Br.next=e),Fc=!0,Ch||(Ch=!0,ky())}function al(e,i){if(!Dh&&Fc){Dh=!0;do for(var r=!1,l=Ic;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var m=0;else{var E=l.suspendedLanes,z=l.pingedLanes;m=(1<<31-Bt(42|e)+1)-1,m&=f&~(E&~z),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(r=!0,xv(l,m))}else m=Ue,m=Jt(l,l===Qe?m:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(m&3)===0||It(l,m)||(r=!0,xv(l,m));l=l.next}while(r);Dh=!1}}function Vy(){gv()}function gv(){Fc=Ch=!1;var e=0;Ps!==0&&(Qy()&&(e=Ps),Ps=0);for(var i=Pt(),r=null,l=Ic;l!==null;){var f=l.next,m=vv(l,i);m===0?(l.next=null,r===null?Ic=f:r.next=f,f===null&&(Br=r)):(r=l,(e!==0||(m&3)!==0)&&(Fc=!0)),l=f}al(e)}function vv(e,i){for(var r=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,m=e.pendingLanes&-62914561;0<m;){var E=31-Bt(m),z=1<<E,j=f[E];j===-1?((z&r)===0||(z&l)!==0)&&(f[E]=pe(z,i)):j<=i&&(e.expiredLanes|=z),m&=~z}if(i=Qe,r=Ue,r=Jt(e,e===i?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,r===0||e===i&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&he(l),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||It(e,r)){if(i=r&-r,i===e.callbackPriority)return i;switch(l!==null&&he(l),Fe(r)){case 2:case 8:r=At;break;case 32:r=lt;break;case 268435456:r=H;break;default:r=lt}return l=_v.bind(null,e),r=Y(r,l),e.callbackPriority=i,e.callbackNode=r,i}return l!==null&&l!==null&&he(l),e.callbackPriority=2,e.callbackNode=null,2}function _v(e,i){if(Ln!==0&&Ln!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Bc()&&e.callbackNode!==r)return null;var l=Ue;return l=Jt(e,e===Qe?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(tv(e,l,i),vv(e,Pt()),e.callbackNode!=null&&e.callbackNode===r?_v.bind(null,e):null)}function xv(e,i){if(Bc())return null;tv(e,i,!0)}function ky(){$y(function(){(He&6)!==0?Y(Yt,Vy):gv()})}function Uh(){return Ps===0&&(Ps=et()),Ps}function yv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Kl(""+e)}function Sv(e,i){var r=i.ownerDocument.createElement("input");return r.name=i.name,r.value=i.value,e.id&&r.setAttribute("form",e.id),i.parentNode.insertBefore(r,i),e=new FormData(e),r.parentNode.removeChild(r),e}function Xy(e,i,r,l,f){if(i==="submit"&&r&&r.stateNode===f){var m=yv((f[an]||null).action),E=l.submitter;E&&(i=(i=E[an]||null)?yv(i.formAction):E.getAttribute("formAction"),i!==null&&(m=i,E=null));var z=new tc("action","action",null,l,f);e.push({event:z,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ps!==0){var j=E?Sv(f,E):new FormData(f);Qf(r,{pending:!0,data:j,method:f.method,action:m},null,j)}}else typeof m=="function"&&(z.preventDefault(),j=E?Sv(f,E):new FormData(f),Qf(r,{pending:!0,data:j,method:f.method,action:m},m,j))},currentTarget:f}]})}}for(var Nh=0;Nh<gf.length;Nh++){var Lh=gf[Nh],Wy=Lh.toLowerCase(),qy=Lh[0].toUpperCase()+Lh.slice(1);Di(Wy,"on"+qy)}Di(t0,"onAnimationEnd"),Di(e0,"onAnimationIteration"),Di(n0,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(cy,"onTransitionRun"),Di(uy,"onTransitionStart"),Di(fy,"onTransitionCancel"),Di(i0,"onTransitionEnd"),it("onMouseEnter",["mouseout","mouseover"]),it("onMouseLeave",["mouseout","mouseover"]),it("onPointerEnter",["pointerout","pointerover"]),it("onPointerLeave",["pointerout","pointerover"]),I("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),I("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),I("onBeforeInput",["compositionend","keypress","textInput","paste"]),I("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),I("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),I("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function Mv(e,i){i=(i&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],f=l.event;l=l.listeners;t:{var m=void 0;if(i)for(var E=l.length-1;0<=E;E--){var z=l[E],j=z.instance,ft=z.currentTarget;if(z=z.listener,j!==m&&f.isPropagationStopped())break t;m=z,f.currentTarget=ft;try{m(f)}catch(Mt){Ac(Mt)}f.currentTarget=null,m=j}else for(E=0;E<l.length;E++){if(z=l[E],j=z.instance,ft=z.currentTarget,z=z.listener,j!==m&&f.isPropagationStopped())break t;m=z,f.currentTarget=ft;try{m(f)}catch(Mt){Ac(Mt)}f.currentTarget=null,m=j}}}}function we(e,i){var r=i[or];r===void 0&&(r=i[or]=new Set);var l=e+"__bubble";r.has(l)||(bv(i,e,2,!1),r.add(l))}function Oh(e,i,r){var l=0;i&&(l|=4),bv(r,e,l,i)}var Hc="_reactListening"+Math.random().toString(36).slice(2);function Ph(e){if(!e[Hc]){e[Hc]=!0,jl.forEach(function(r){r!=="selectionchange"&&(Yy.has(r)||Oh(r,!1,e),Oh(r,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[Hc]||(i[Hc]=!0,Oh("selectionchange",!1,i))}}function bv(e,i,r,l){switch(Yv(i)){case 2:var f=yS;break;case 8:f=SS;break;default:f=Zh}r=f.bind(null,i,r,e),f=void 0,!nf||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,r,{capture:!0,passive:f}):e.addEventListener(i,r,!0):f!==void 0?e.addEventListener(i,r,{passive:f}):e.addEventListener(i,r,!1)}function zh(e,i,r,l,f){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var E=l.tag;if(E===3||E===4){var z=l.stateNode.containerInfo;if(z===f)break;if(E===4)for(E=l.return;E!==null;){var j=E.tag;if((j===3||j===4)&&E.stateNode.containerInfo===f)return;E=E.return}for(;z!==null;){if(E=oa(z),E===null)return;if(j=E.tag,j===5||j===6||j===26||j===27){l=m=E;continue t}z=z.parentNode}}l=l.return}Dm(function(){var ft=m,Mt=tf(r),Et=[];t:{var ht=a0.get(e);if(ht!==void 0){var pt=tc,fe=e;switch(e){case"keypress":if(Jl(r)===0)break t;case"keydown":case"keyup":pt=Gx;break;case"focusin":fe="focus",pt=of;break;case"focusout":fe="blur",pt=of;break;case"beforeblur":case"afterblur":pt=of;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":pt=Lm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":pt=Cx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":pt=Xx;break;case t0:case e0:case n0:pt=Nx;break;case i0:pt=qx;break;case"scroll":case"scrollend":pt=wx;break;case"wheel":pt=jx;break;case"copy":case"cut":case"paste":pt=Ox;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":pt=Pm;break;case"toggle":case"beforetoggle":pt=Kx}var le=(i&4)!==0,We=!le&&(e==="scroll"||e==="scrollend"),st=le?ht!==null?ht+"Capture":null:ht;le=[];for(var $=ft,ut;$!==null;){var bt=$;if(ut=bt.stateNode,bt=bt.tag,bt!==5&&bt!==26&&bt!==27||ut===null||st===null||(bt=Eo($,st),bt!=null&&le.push(rl($,bt,ut))),We)break;$=$.return}0<le.length&&(ht=new pt(ht,fe,null,r,Mt),Et.push({event:ht,listeners:le}))}}if((i&7)===0){t:{if(ht=e==="mouseover"||e==="pointerover",pt=e==="mouseout"||e==="pointerout",ht&&r!==$u&&(fe=r.relatedTarget||r.fromElement)&&(oa(fe)||fe[ki]))break t;if((pt||ht)&&(ht=Mt.window===Mt?Mt:(ht=Mt.ownerDocument)?ht.defaultView||ht.parentWindow:window,pt?(fe=r.relatedTarget||r.toElement,pt=ft,fe=fe?oa(fe):null,fe!==null&&(We=c(fe),le=fe.tag,fe!==We||le!==5&&le!==27&&le!==6)&&(fe=null)):(pt=null,fe=ft),pt!==fe)){if(le=Lm,bt="onMouseLeave",st="onMouseEnter",$="mouse",(e==="pointerout"||e==="pointerover")&&(le=Pm,bt="onPointerLeave",st="onPointerEnter",$="pointer"),We=pt==null?ht:xs(pt),ut=fe==null?ht:xs(fe),ht=new le(bt,$+"leave",pt,r,Mt),ht.target=We,ht.relatedTarget=ut,bt=null,oa(Mt)===ft&&(le=new le(st,$+"enter",fe,r,Mt),le.target=ut,le.relatedTarget=We,bt=le),We=bt,pt&&fe)e:{for(le=pt,st=fe,$=0,ut=le;ut;ut=Ir(ut))$++;for(ut=0,bt=st;bt;bt=Ir(bt))ut++;for(;0<$-ut;)le=Ir(le),$--;for(;0<ut-$;)st=Ir(st),ut--;for(;$--;){if(le===st||st!==null&&le===st.alternate)break e;le=Ir(le),st=Ir(st)}le=null}else le=null;pt!==null&&Ev(Et,ht,pt,le,!1),fe!==null&&We!==null&&Ev(Et,We,fe,le,!0)}}t:{if(ht=ft?xs(ft):window,pt=ht.nodeName&&ht.nodeName.toLowerCase(),pt==="select"||pt==="input"&&ht.type==="file")var Zt=km;else if(Gm(ht))if(Xm)Zt=ry;else{Zt=ay;var Me=iy}else pt=ht.nodeName,!pt||pt.toLowerCase()!=="input"||ht.type!=="checkbox"&&ht.type!=="radio"?ft&&Ju(ft.elementType)&&(Zt=km):Zt=sy;if(Zt&&(Zt=Zt(e,ft))){Vm(Et,Zt,r,Mt);break t}Me&&Me(e,ht,ft),e==="focusout"&&ft&&ht.type==="number"&&ft.memoizedProps.value!=null&&Bn(ht,"number",ht.value)}switch(Me=ft?xs(ft):window,e){case"focusin":(Gm(Me)||Me.contentEditable==="true")&&(pr=Me,df=ft,No=null);break;case"focusout":No=df=pr=null;break;case"mousedown":pf=!0;break;case"contextmenu":case"mouseup":case"dragend":pf=!1,Jm(Et,r,Mt);break;case"selectionchange":if(ly)break;case"keydown":case"keyup":Jm(Et,r,Mt)}var ae;if(cf)t:{switch(e){case"compositionstart":var ue="onCompositionStart";break t;case"compositionend":ue="onCompositionEnd";break t;case"compositionupdate":ue="onCompositionUpdate";break t}ue=void 0}else dr?Fm(e,r)&&(ue="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ue="onCompositionStart");ue&&(zm&&r.locale!=="ko"&&(dr||ue!=="onCompositionStart"?ue==="onCompositionEnd"&&dr&&(ae=Um()):(za=Mt,af="value"in za?za.value:za.textContent,dr=!0)),Me=Gc(ft,ue),0<Me.length&&(ue=new Om(ue,e,null,r,Mt),Et.push({event:ue,listeners:Me}),ae?ue.data=ae:(ae=Hm(r),ae!==null&&(ue.data=ae)))),(ae=Jx?$x(e,r):ty(e,r))&&(ue=Gc(ft,"onBeforeInput"),0<ue.length&&(Me=new Om("onBeforeInput","beforeinput",null,r,Mt),Et.push({event:Me,listeners:ue}),Me.data=ae)),Xy(Et,e,ft,r,Mt)}Mv(Et,i)})}function rl(e,i,r){return{instance:e,listener:i,currentTarget:r}}function Gc(e,i){for(var r=i+"Capture",l=[];e!==null;){var f=e,m=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||m===null||(f=Eo(e,r),f!=null&&l.unshift(rl(e,f,m)),f=Eo(e,i),f!=null&&l.push(rl(e,f,m))),e.tag===3)return l;e=e.return}return[]}function Ir(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ev(e,i,r,l,f){for(var m=i._reactName,E=[];r!==null&&r!==l;){var z=r,j=z.alternate,ft=z.stateNode;if(z=z.tag,j!==null&&j===l)break;z!==5&&z!==26&&z!==27||ft===null||(j=ft,f?(ft=Eo(r,m),ft!=null&&E.unshift(rl(r,ft,j))):f||(ft=Eo(r,m),ft!=null&&E.push(rl(r,ft,j)))),r=r.return}E.length!==0&&e.push({event:i,listeners:E})}var jy=/\r\n?/g,Zy=/\u0000|\uFFFD/g;function Tv(e){return(typeof e=="string"?e:""+e).replace(jy,`
`).replace(Zy,"")}function Av(e,i){return i=Tv(i),Tv(e)===i}function Vc(){}function Xe(e,i,r,l,f,m){switch(r){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||Qn(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&Qn(e,""+l);break;case"className":jt(e,"class",l);break;case"tabIndex":jt(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":jt(e,r,l);break;case"style":Rm(e,l,m);break;case"data":if(i!=="object"){jt(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||r!=="href")){e.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Kl(""+l),e.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(r==="formAction"?(i!=="input"&&Xe(e,i,"name",f.name,f,null),Xe(e,i,"formEncType",f.formEncType,f,null),Xe(e,i,"formMethod",f.formMethod,f,null),Xe(e,i,"formTarget",f.formTarget,f,null)):(Xe(e,i,"encType",f.encType,f,null),Xe(e,i,"method",f.method,f,null),Xe(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=Kl(""+l),e.setAttribute(r,l);break;case"onClick":l!=null&&(e.onclick=Vc);break;case"onScroll":l!=null&&we("scroll",e);break;case"onScrollEnd":l!=null&&we("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=r}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}r=Kl(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""+l):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":l===!0?e.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(r,l):e.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(r):e.setAttribute(r,l);break;case"popover":we("beforetoggle",e),we("toggle",e),Ft(e,"popover",l);break;case"xlinkActuate":Vt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Vt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Vt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Vt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Vt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Vt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ft(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=Tx.get(r)||r,Ft(e,r,l))}}function Bh(e,i,r,l,f,m){switch(r){case"style":Rm(e,l,m);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=r}}break;case"children":typeof l=="string"?Qn(e,l):(typeof l=="number"||typeof l=="bigint")&&Qn(e,""+l);break;case"onScroll":l!=null&&we("scroll",e);break;case"onScrollEnd":l!=null&&we("scrollend",e);break;case"onClick":l!=null&&(e.onclick=Vc);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Zl.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),i=r.slice(2,f?r.length-7:void 0),m=e[an]||null,m=m!=null?m[r]:null,typeof m=="function"&&e.removeEventListener(i,m,f),typeof l=="function")){typeof m!="function"&&m!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(i,l,f);break t}r in e?e[r]=l:l===!0?e.setAttribute(r,""):Ft(e,r,l)}}}function On(e,i,r){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",e),we("load",e);var l=!1,f=!1,m;for(m in r)if(r.hasOwnProperty(m)){var E=r[m];if(E!=null)switch(m){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Xe(e,i,m,E,r,null)}}f&&Xe(e,i,"srcSet",r.srcSet,r,null),l&&Xe(e,i,"src",r.src,r,null);return;case"input":we("invalid",e);var z=m=E=f=null,j=null,ft=null;for(l in r)if(r.hasOwnProperty(l)){var Mt=r[l];if(Mt!=null)switch(l){case"name":f=Mt;break;case"type":E=Mt;break;case"checked":j=Mt;break;case"defaultChecked":ft=Mt;break;case"value":m=Mt;break;case"defaultValue":z=Mt;break;case"children":case"dangerouslySetInnerHTML":if(Mt!=null)throw Error(a(137,i));break;default:Xe(e,i,l,Mt,r,null)}}Wn(e,m,z,j,ft,E,f,!1),Te(e);return;case"select":we("invalid",e),l=E=m=null;for(f in r)if(r.hasOwnProperty(f)&&(z=r[f],z!=null))switch(f){case"value":m=z;break;case"defaultValue":E=z;break;case"multiple":l=z;default:Xe(e,i,f,z,r,null)}i=m,r=E,e.multiple=!!l,i!=null?sn(e,!!l,i,!1):r!=null&&sn(e,!!l,r,!0);return;case"textarea":we("invalid",e),m=f=l=null;for(E in r)if(r.hasOwnProperty(E)&&(z=r[E],z!=null))switch(E){case"value":l=z;break;case"defaultValue":f=z;break;case"children":m=z;break;case"dangerouslySetInnerHTML":if(z!=null)throw Error(a(91));break;default:Xe(e,i,E,z,r,null)}ur(e,l,f,m),Te(e);return;case"option":for(j in r)if(r.hasOwnProperty(j)&&(l=r[j],l!=null))switch(j){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Xe(e,i,j,l,r,null)}return;case"dialog":we("beforetoggle",e),we("toggle",e),we("cancel",e),we("close",e);break;case"iframe":case"object":we("load",e);break;case"video":case"audio":for(l=0;l<sl.length;l++)we(sl[l],e);break;case"image":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"embed":case"source":case"link":we("error",e),we("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ft in r)if(r.hasOwnProperty(ft)&&(l=r[ft],l!=null))switch(ft){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Xe(e,i,ft,l,r,null)}return;default:if(Ju(i)){for(Mt in r)r.hasOwnProperty(Mt)&&(l=r[Mt],l!==void 0&&Bh(e,i,Mt,l,r,void 0));return}}for(z in r)r.hasOwnProperty(z)&&(l=r[z],l!=null&&Xe(e,i,z,l,r,null))}function Ky(e,i,r,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,m=null,E=null,z=null,j=null,ft=null,Mt=null;for(pt in r){var Et=r[pt];if(r.hasOwnProperty(pt)&&Et!=null)switch(pt){case"checked":break;case"value":break;case"defaultValue":j=Et;default:l.hasOwnProperty(pt)||Xe(e,i,pt,null,l,Et)}}for(var ht in l){var pt=l[ht];if(Et=r[ht],l.hasOwnProperty(ht)&&(pt!=null||Et!=null))switch(ht){case"type":m=pt;break;case"name":f=pt;break;case"checked":ft=pt;break;case"defaultChecked":Mt=pt;break;case"value":E=pt;break;case"defaultValue":z=pt;break;case"children":case"dangerouslySetInnerHTML":if(pt!=null)throw Error(a(137,i));break;default:pt!==Et&&Xe(e,i,ht,pt,l,Et)}}je(e,E,z,j,ft,Mt,m,f);return;case"select":pt=E=z=ht=null;for(m in r)if(j=r[m],r.hasOwnProperty(m)&&j!=null)switch(m){case"value":break;case"multiple":pt=j;default:l.hasOwnProperty(m)||Xe(e,i,m,null,l,j)}for(f in l)if(m=l[f],j=r[f],l.hasOwnProperty(f)&&(m!=null||j!=null))switch(f){case"value":ht=m;break;case"defaultValue":z=m;break;case"multiple":E=m;default:m!==j&&Xe(e,i,f,m,l,j)}i=z,r=E,l=pt,ht!=null?sn(e,!!r,ht,!1):!!l!=!!r&&(i!=null?sn(e,!!r,i,!0):sn(e,!!r,r?[]:"",!1));return;case"textarea":pt=ht=null;for(z in r)if(f=r[z],r.hasOwnProperty(z)&&f!=null&&!l.hasOwnProperty(z))switch(z){case"value":break;case"children":break;default:Xe(e,i,z,null,l,f)}for(E in l)if(f=l[E],m=r[E],l.hasOwnProperty(E)&&(f!=null||m!=null))switch(E){case"value":ht=f;break;case"defaultValue":pt=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==m&&Xe(e,i,E,f,l,m)}Un(e,ht,pt);return;case"option":for(var fe in r)if(ht=r[fe],r.hasOwnProperty(fe)&&ht!=null&&!l.hasOwnProperty(fe))switch(fe){case"selected":e.selected=!1;break;default:Xe(e,i,fe,null,l,ht)}for(j in l)if(ht=l[j],pt=r[j],l.hasOwnProperty(j)&&ht!==pt&&(ht!=null||pt!=null))switch(j){case"selected":e.selected=ht&&typeof ht!="function"&&typeof ht!="symbol";break;default:Xe(e,i,j,ht,l,pt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var le in r)ht=r[le],r.hasOwnProperty(le)&&ht!=null&&!l.hasOwnProperty(le)&&Xe(e,i,le,null,l,ht);for(ft in l)if(ht=l[ft],pt=r[ft],l.hasOwnProperty(ft)&&ht!==pt&&(ht!=null||pt!=null))switch(ft){case"children":case"dangerouslySetInnerHTML":if(ht!=null)throw Error(a(137,i));break;default:Xe(e,i,ft,ht,l,pt)}return;default:if(Ju(i)){for(var We in r)ht=r[We],r.hasOwnProperty(We)&&ht!==void 0&&!l.hasOwnProperty(We)&&Bh(e,i,We,void 0,l,ht);for(Mt in l)ht=l[Mt],pt=r[Mt],!l.hasOwnProperty(Mt)||ht===pt||ht===void 0&&pt===void 0||Bh(e,i,Mt,ht,l,pt);return}}for(var st in r)ht=r[st],r.hasOwnProperty(st)&&ht!=null&&!l.hasOwnProperty(st)&&Xe(e,i,st,null,l,ht);for(Et in l)ht=l[Et],pt=r[Et],!l.hasOwnProperty(Et)||ht===pt||ht==null&&pt==null||Xe(e,i,Et,ht,l,pt)}var Ih=null,Fh=null;function kc(e){return e.nodeType===9?e:e.ownerDocument}function wv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Rv(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Hh(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Gh=null;function Qy(){var e=window.event;return e&&e.type==="popstate"?e===Gh?!1:(Gh=e,!0):(Gh=null,!1)}var Cv=typeof setTimeout=="function"?setTimeout:void 0,Jy=typeof clearTimeout=="function"?clearTimeout:void 0,Dv=typeof Promise=="function"?Promise:void 0,$y=typeof queueMicrotask=="function"?queueMicrotask:typeof Dv<"u"?function(e){return Dv.resolve(null).then(e).catch(tS)}:Cv;function tS(e){setTimeout(function(){throw e})}function Ja(e){return e==="head"}function Uv(e,i){var r=i,l=0,f=0;do{var m=r.nextSibling;if(e.removeChild(r),m&&m.nodeType===8)if(r=m.data,r==="/$"){if(0<l&&8>l){r=l;var E=e.ownerDocument;if(r&1&&ol(E.documentElement),r&2&&ol(E.body),r&4)for(r=E.head,ol(r),E=r.firstChild;E;){var z=E.nextSibling,j=E.nodeName;E[Xi]||j==="SCRIPT"||j==="STYLE"||j==="LINK"&&E.rel.toLowerCase()==="stylesheet"||r.removeChild(E),E=z}}if(f===0){e.removeChild(m),ml(i);return}f--}else r==="$"||r==="$?"||r==="$!"?f++:l=r.charCodeAt(0)-48;else l=0;r=m}while(r);ml(i)}function Vh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var r=i;switch(i=i.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Vh(r),cr(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function eS(e,i,r,l){for(;e.nodeType===1;){var f=r;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Xi])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(m=e.getAttribute("rel"),m==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(m!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(m=e.getAttribute("src"),(m!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&m&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var m=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===m)return e}else return e;if(e=Ni(e.nextSibling),e===null)break}return null}function nS(e,i,r){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=Ni(e.nextSibling),e===null))return null;return e}function kh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function iS(e,i){var r=e.ownerDocument;if(e.data!=="$?"||r.readyState==="complete")i();else{var l=function(){i(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ni(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return e}var Xh=null;function Nv(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(i===0)return e;i--}else r==="/$"&&i++}e=e.previousSibling}return null}function Lv(e,i,r){switch(i=kc(r),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function ol(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);cr(e)}var Mi=new Map,Ov=new Set;function Xc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Sa=G.d;G.d={f:aS,r:sS,D:rS,C:oS,L:lS,m:cS,X:fS,S:uS,M:hS};function aS(){var e=Sa.f(),i=Pc();return e||i}function sS(e){var i=Oa(e);i!==null&&i.tag===5&&i.type==="form"?tg(i):Sa.r(e)}var Fr=typeof document>"u"?null:document;function Pv(e,i,r){var l=Fr;if(l&&typeof i=="string"&&i){var f=bn(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),Ov.has(f)||(Ov.add(f),e={rel:e,crossOrigin:r,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),On(i,"link",e),hn(i),l.head.appendChild(i)))}}function rS(e){Sa.D(e),Pv("dns-prefetch",e,null)}function oS(e,i){Sa.C(e,i),Pv("preconnect",e,i)}function lS(e,i,r){Sa.L(e,i,r);var l=Fr;if(l&&e&&i){var f='link[rel="preload"][as="'+bn(i)+'"]';i==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+bn(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+bn(r.imageSizes)+'"]')):f+='[href="'+bn(e)+'"]';var m=f;switch(i){case"style":m=Hr(e);break;case"script":m=Gr(e)}Mi.has(m)||(e=g({rel:"preload",href:i==="image"&&r&&r.imageSrcSet?void 0:e,as:i},r),Mi.set(m,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(ll(m))||i==="script"&&l.querySelector(cl(m))||(i=l.createElement("link"),On(i,"link",e),hn(i),l.head.appendChild(i)))}}function cS(e,i){Sa.m(e,i);var r=Fr;if(r&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+bn(l)+'"][href="'+bn(e)+'"]',m=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=Gr(e)}if(!Mi.has(m)&&(e=g({rel:"modulepreload",href:e},i),Mi.set(m,e),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(cl(m)))return}l=r.createElement("link"),On(l,"link",e),hn(l),r.head.appendChild(l)}}}function uS(e,i,r){Sa.S(e,i,r);var l=Fr;if(l&&e){var f=Pa(l).hoistableStyles,m=Hr(e);i=i||"default";var E=f.get(m);if(!E){var z={loading:0,preload:null};if(E=l.querySelector(ll(m)))z.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":i},r),(r=Mi.get(m))&&Wh(e,r);var j=E=l.createElement("link");hn(j),On(j,"link",e),j._p=new Promise(function(ft,Mt){j.onload=ft,j.onerror=Mt}),j.addEventListener("load",function(){z.loading|=1}),j.addEventListener("error",function(){z.loading|=2}),z.loading|=4,Wc(E,i,l)}E={type:"stylesheet",instance:E,count:1,state:z},f.set(m,E)}}}function fS(e,i){Sa.X(e,i);var r=Fr;if(r&&e){var l=Pa(r).hoistableScripts,f=Gr(e),m=l.get(f);m||(m=r.querySelector(cl(f)),m||(e=g({src:e,async:!0},i),(i=Mi.get(f))&&qh(e,i),m=r.createElement("script"),hn(m),On(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(f,m))}}function hS(e,i){Sa.M(e,i);var r=Fr;if(r&&e){var l=Pa(r).hoistableScripts,f=Gr(e),m=l.get(f);m||(m=r.querySelector(cl(f)),m||(e=g({src:e,async:!0,type:"module"},i),(i=Mi.get(f))&&qh(e,i),m=r.createElement("script"),hn(m),On(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(f,m))}}function zv(e,i,r,l){var f=(f=Q.current)?Xc(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(i=Hr(r.href),r=Pa(f).hoistableStyles,l=r.get(i),l||(l={type:"style",instance:null,count:0,state:null},r.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=Hr(r.href);var m=Pa(f).hoistableStyles,E=m.get(e);if(E||(f=f.ownerDocument||f,E={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(e,E),(m=f.querySelector(ll(e)))&&!m._p&&(E.instance=m,E.state.loading=5),Mi.has(e)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Mi.set(e,r),m||dS(f,e,r,E.state))),i&&l===null)throw Error(a(528,""));return E}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=r.async,r=r.src,typeof r=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Gr(r),r=Pa(f).hoistableScripts,l=r.get(i),l||(l={type:"script",instance:null,count:0,state:null},r.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Hr(e){return'href="'+bn(e)+'"'}function ll(e){return'link[rel="stylesheet"]['+e+"]"}function Bv(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function dS(e,i,r,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),On(i,"link",r),hn(i),e.head.appendChild(i))}function Gr(e){return'[src="'+bn(e)+'"]'}function cl(e){return"script[async]"+e}function Iv(e,i,r){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+bn(r.href)+'"]');if(l)return i.instance=l,hn(l),l;var f=g({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),hn(l),On(l,"style",f),Wc(l,r.precedence,e),i.instance=l;case"stylesheet":f=Hr(r.href);var m=e.querySelector(ll(f));if(m)return i.state.loading|=4,i.instance=m,hn(m),m;l=Bv(r),(f=Mi.get(f))&&Wh(l,f),m=(e.ownerDocument||e).createElement("link"),hn(m);var E=m;return E._p=new Promise(function(z,j){E.onload=z,E.onerror=j}),On(m,"link",l),i.state.loading|=4,Wc(m,r.precedence,e),i.instance=m;case"script":return m=Gr(r.src),(f=e.querySelector(cl(m)))?(i.instance=f,hn(f),f):(l=r,(f=Mi.get(m))&&(l=g({},r),qh(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),hn(f),On(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Wc(l,r.precedence,e));return i.instance}function Wc(e,i,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,m=f,E=0;E<l.length;E++){var z=l[E];if(z.dataset.precedence===i)m=z;else if(m!==f)break}m?m.parentNode.insertBefore(e,m.nextSibling):(i=r.nodeType===9?r.head:r,i.insertBefore(e,i.firstChild))}function Wh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function qh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var qc=null;function Fv(e,i,r){if(qc===null){var l=new Map,f=qc=new Map;f.set(r,l)}else f=qc,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(e))return l;for(l.set(e,null),r=r.getElementsByTagName(e),f=0;f<r.length;f++){var m=r[f];if(!(m[Xi]||m[vn]||e==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var E=m.getAttribute(i)||"";E=e+E;var z=l.get(E);z?z.push(m):l.set(E,[m])}}return l}function Hv(e,i,r){e=e.ownerDocument||e,e.head.insertBefore(r,i==="title"?e.querySelector("head > title"):null)}function pS(e,i,r){if(r===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function Gv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var ul=null;function mS(){}function gS(e,i,r){if(ul===null)throw Error(a(475));var l=ul;if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var f=Hr(r.href),m=e.querySelector(ll(f));if(m){e=m._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=Yc.bind(l),e.then(l,l)),i.state.loading|=4,i.instance=m,hn(m);return}m=e.ownerDocument||e,r=Bv(r),(f=Mi.get(f))&&Wh(r,f),m=m.createElement("link"),hn(m);var E=m;E._p=new Promise(function(z,j){E.onload=z,E.onerror=j}),On(m,"link",r),i.instance=m}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(l.count++,i=Yc.bind(l),e.addEventListener("load",i),e.addEventListener("error",i))}}function vS(){if(ul===null)throw Error(a(475));var e=ul;return e.stylesheets&&e.count===0&&Yh(e,e.stylesheets),0<e.count?function(i){var r=setTimeout(function(){if(e.stylesheets&&Yh(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(r)}}:null}function Yc(){if(this.count--,this.count===0){if(this.stylesheets)Yh(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var jc=null;function Yh(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,jc=new Map,i.forEach(_S,e),jc=null,Yc.call(e))}function _S(e,i){if(!(i.state.loading&4)){var r=jc.get(e);if(r)var l=r.get(null);else{r=new Map,jc.set(e,r);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<f.length;m++){var E=f[m];(E.nodeName==="LINK"||E.getAttribute("media")!=="not all")&&(r.set(E.dataset.precedence,E),l=E)}l&&r.set(null,l)}f=i.instance,E=f.getAttribute("data-precedence"),m=r.get(E)||l,m===l&&r.set(null,f),r.set(E,f),this.count++,l=Yc.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),m?m.parentNode.insertBefore(f,m.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var fl={$$typeof:R,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function xS(e,i,r,l,f,m,E,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zt(0),this.hiddenUpdates=zt(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=m,this.onRecoverableError=E,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.incompleteTransitions=new Map}function Vv(e,i,r,l,f,m,E,z,j,ft,Mt,Et){return e=new xS(e,i,r,E,z,j,ft,Et),i=1,m===!0&&(i|=24),m=si(3,null,null,i),e.current=m,m.stateNode=e,i=Rf(),i.refCount++,e.pooledCache=i,i.refCount++,m.memoizedState={element:l,isDehydrated:r,cache:i},Nf(m),e}function kv(e){return e?(e=_r,e):_r}function Xv(e,i,r,l,f,m){f=kv(f),l.context===null?l.context=f:l.pendingContext=f,l=Fa(i),l.payload={element:r},m=m===void 0?null:m,m!==null&&(l.callback=m),r=Ha(e,l,i),r!==null&&(ui(r,e,i),Go(r,e,i))}function Wv(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<i?r:i}}function jh(e,i){Wv(e,i),(e=e.alternate)&&Wv(e,i)}function qv(e){if(e.tag===13){var i=vr(e,67108864);i!==null&&ui(i,e,67108864),jh(e,67108864)}}var Zc=!0;function yS(e,i,r,l){var f=B.T;B.T=null;var m=G.p;try{G.p=2,Zh(e,i,r,l)}finally{G.p=m,B.T=f}}function SS(e,i,r,l){var f=B.T;B.T=null;var m=G.p;try{G.p=8,Zh(e,i,r,l)}finally{G.p=m,B.T=f}}function Zh(e,i,r,l){if(Zc){var f=Kh(l);if(f===null)zh(e,i,l,Kc,r),jv(e,l);else if(bS(f,e,i,r,l))l.stopPropagation();else if(jv(e,l),i&4&&-1<MS.indexOf(e)){for(;f!==null;){var m=Oa(f);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var E=se(m.pendingLanes);if(E!==0){var z=m;for(z.pendingLanes|=2,z.entangledLanes|=2;E;){var j=1<<31-Bt(E);z.entanglements[1]|=j,E&=~j}Zi(m),(He&6)===0&&(Lc=Pt()+500,al(0))}}break;case 13:z=vr(m,2),z!==null&&ui(z,m,2),Pc(),jh(m,2)}if(m=Kh(l),m===null&&zh(e,i,l,Kc,r),m===f)break;f=m}f!==null&&l.stopPropagation()}else zh(e,i,l,null,r)}}function Kh(e){return e=tf(e),Qh(e)}var Kc=null;function Qh(e){if(Kc=null,e=oa(e),e!==null){var i=c(e);if(i===null)e=null;else{var r=i.tag;if(r===13){if(e=u(i),e!==null)return e;e=null}else if(r===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Kc=e,null}function Yv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(De()){case Yt:return 2;case At:return 8;case lt:case Lt:return 32;case H:return 268435456;default:return 32}default:return 32}}var Jh=!1,$a=null,ts=null,es=null,hl=new Map,dl=new Map,ns=[],MS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jv(e,i){switch(e){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":hl.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(i.pointerId)}}function pl(e,i,r,l,f,m){return e===null||e.nativeEvent!==m?(e={blockedOn:i,domEventName:r,eventSystemFlags:l,nativeEvent:m,targetContainers:[f]},i!==null&&(i=Oa(i),i!==null&&qv(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function bS(e,i,r,l,f){switch(i){case"focusin":return $a=pl($a,e,i,r,l,f),!0;case"dragenter":return ts=pl(ts,e,i,r,l,f),!0;case"mouseover":return es=pl(es,e,i,r,l,f),!0;case"pointerover":var m=f.pointerId;return hl.set(m,pl(hl.get(m)||null,e,i,r,l,f)),!0;case"gotpointercapture":return m=f.pointerId,dl.set(m,pl(dl.get(m)||null,e,i,r,l,f)),!0}return!1}function Zv(e){var i=oa(e.target);if(i!==null){var r=c(i);if(r!==null){if(i=r.tag,i===13){if(i=u(r),i!==null){e.blockedOn=i,Ri(e.priority,function(){if(r.tag===13){var l=ci();l=de(l);var f=vr(r,l);f!==null&&ui(f,r,l),jh(r,l)}});return}}else if(i===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Qc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var r=Kh(e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);$u=l,r.target.dispatchEvent(l),$u=null}else return i=Oa(r),i!==null&&qv(i),e.blockedOn=r,!1;i.shift()}return!0}function Kv(e,i,r){Qc(e)&&r.delete(i)}function ES(){Jh=!1,$a!==null&&Qc($a)&&($a=null),ts!==null&&Qc(ts)&&(ts=null),es!==null&&Qc(es)&&(es=null),hl.forEach(Kv),dl.forEach(Kv)}function Jc(e,i){e.blockedOn===i&&(e.blockedOn=null,Jh||(Jh=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,ES)))}var $c=null;function Qv(e){$c!==e&&($c=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){$c===e&&($c=null);for(var i=0;i<e.length;i+=3){var r=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(Qh(l||r)===null)continue;break}var m=Oa(r);m!==null&&(e.splice(i,3),i-=3,Qf(m,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function ml(e){function i(j){return Jc(j,e)}$a!==null&&Jc($a,e),ts!==null&&Jc(ts,e),es!==null&&Jc(es,e),hl.forEach(i),dl.forEach(i);for(var r=0;r<ns.length;r++){var l=ns[r];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ns.length&&(r=ns[0],r.blockedOn===null);)Zv(r),r.blockedOn===null&&ns.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],m=r[l+1],E=f[an]||null;if(typeof m=="function")E||Qv(r);else if(E){var z=null;if(m&&m.hasAttribute("formAction")){if(f=m,E=m[an]||null)z=E.formAction;else if(Qh(f)!==null)continue}else z=E.action;typeof z=="function"?r[l+1]=z:(r.splice(l,3),l-=3),Qv(r)}}}function $h(e){this._internalRoot=e}tu.prototype.render=$h.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var r=i.current,l=ci();Xv(r,l,e,i,null,null)},tu.prototype.unmount=$h.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Xv(e.current,2,null,e,null,null),Pc(),i[ki]=null}};function tu(e){this._internalRoot=e}tu.prototype.unstable_scheduleHydration=function(e){if(e){var i=Ne();e={blockedOn:null,target:e,priority:i};for(var r=0;r<ns.length&&i!==0&&i<ns[r].priority;r++);ns.splice(r,0,e),r===0&&Zv(e)}};var Jv=t.version;if(Jv!=="19.1.0")throw Error(a(527,Jv,"19.1.0"));G.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=p(i),e=e!==null?d(e):null,e=e===null?null:e.stateNode,e};var TS={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var eu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!eu.isDisabled&&eu.supportsFiber)try{xt=eu.inject(TS),St=eu}catch{}}return _l.createRoot=function(e,i){if(!o(e))throw Error(a(299));var r=!1,l="",f=pg,m=mg,E=gg,z=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(z=i.unstable_transitionCallbacks)),i=Vv(e,1,!1,null,null,r,l,f,m,E,z,null),e[ki]=i.current,Ph(e),new $h(i)},_l.hydrateRoot=function(e,i,r){if(!o(e))throw Error(a(299));var l=!1,f="",m=pg,E=mg,z=gg,j=null,ft=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(m=r.onUncaughtError),r.onCaughtError!==void 0&&(E=r.onCaughtError),r.onRecoverableError!==void 0&&(z=r.onRecoverableError),r.unstable_transitionCallbacks!==void 0&&(j=r.unstable_transitionCallbacks),r.formState!==void 0&&(ft=r.formState)),i=Vv(e,1,!0,i,r??null,l,f,m,E,z,j,ft),i.context=kv(null),r=i.current,l=ci(),l=de(l),f=Fa(l),f.callback=null,Ha(r,f,l),r=l,i.current.lanes=r,qt(i,r),Zi(i),e[ki]=i.current,Ph(e),new tu(i)},_l.version="19.1.0",_l}var l_;function BS(){if(l_)return nd.exports;l_=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(t){console.error(t)}}return s(),nd.exports=zS(),nd.exports}var IS=BS();const zu={petals:["Petals per ring",4,13,1],layers:["Rings",1,3,1],width:["Petal width",40,135,1],cup:["Depth",10,125,1],curl:["Tip curl",-45,80,1],ripple:["Ruffled edge",0,100,1],stamens:["Stamens",4,32,1],hue:["Pigment",0,359,1],glow:["Luminous veins",0,100,1],silk:["Translucency",0,100,1],bend:["Stem bend",-80,100,1],twist:["Leaf twist",0,100,1],blooms:["Flowers",1,4,1],nod:["Flower tilt",-30,65,1],roundness:["Rounded petals",0,100,1],leaves:["Leaf count",4,10,1],bladeWidth:["Leaf width",20,100,1],lobes:["Leaf lobing",0,100,1],teeth:["Serration",0,100,1],rise:["Leaf angle",-35,55,1],ridges:["Stem ridges",0,100,1]},FS=Object.keys(zu),tp={division:["Subdivision",0,2,1],fronds:["Fronds",4,9,1],pairs:["Leaflet pairs",9,23,1],spread:["Crown spread",15,95,1],arch:["Arch",5,95,1],reach:["Leaflet length",35,100,1],breadth:["Blade width",20,100,1],sweep:["Leaflet angle",15,75,1],teeth:["Scalloping",0,100,1],twist:["Twist",0,100,1],silver:["Silver markings",0,100,1],bronze:["Bronze tips",0,100,1],unfold:["Young frond opening",0,100,1]},$s={family:"Silverfrond",version:1,seed:997,generation:1,division:2,fronds:7,pairs:18,spread:66,arch:62,reach:78,breadth:72,sweep:39,teeth:55,twist:56,silver:62,bronze:38,unfold:28},sa={family:"Moonveil",version:1,seed:319,generation:1,petals:8,layers:2,width:98,cup:64,curl:37,ripple:43,stamens:18,hue:186,glow:36,silk:43,bend:72,twist:46,blooms:1,nod:24,roundness:56,leaves:6,bladeWidth:75,lobes:18,teeth:65,rise:14,ridges:68},Zs={Moonveil:sa,Silverfrond:$s},nm=Object.keys(Zs),HS={Moonveil:zu,Silverfrond:tp};function D1(s,t){const n=Reflect.get(s,t);return typeof n=="number"?n:NaN}function im(s){return Object.entries(HS[s.family]).map(([t,n])=>({key:t,spec:n,value:D1(s,t)}))}function nu(s,t){return s.family===t.family&&s.seed===t.seed&&s.generation===t.generation&&im(s).every(({key:n,value:a})=>a===D1(t,n))}function cn(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function Dl(s){if(!s||typeof s!="object")return!1;const t=s;return t.version===1&&nm.includes(t.family)&&Number.isInteger(t.seed)&&Number.isSafeInteger(t.generation)&&t.generation>0&&(t.slot===void 0&&t.batch===void 0||t.slot!==void 0&&Number.isInteger(t.slot)&&t.slot>=1&&t.slot<=16&&t.batch!==void 0&&Number.isSafeInteger(t.batch)&&t.batch>0)&&im(t).every(({value:n,spec:[,a,o]})=>Number.isInteger(n)&&n>=a&&n<=o)}function U1(s){if(Dl(s))return s;if(!s||typeof s!="object"||"family"in s||"version"in s)return;const{blooms:t,nod:n,roundness:a,leaves:o,bladeWidth:c,lobes:u,teeth:h,rise:p,ridges:d}=sa,v={family:"Moonveil",version:1,..."blooms"in s?{}:{blooms:t,nod:n,roundness:a,leaves:o,bladeWidth:c,lobes:u,teeth:h,rise:p,ridges:d},...s};if(Dl(v))return v}const rd=[["petals","layers","stamens","blooms"],["width","cup","curl","ripple","roundness","nod"],["hue","glow","silk"],["bend","twist","ridges","leaves","bladeWidth","lobes","teeth","rise"]];function GS(s,t,n){const a=cn(t),o={...s,seed:t,generation:Math.max(s.generation,(n==null?void 0:n.generation)??0)+1};if(n){const u=Math.floor(a()*rd.length);for(const h of[u,(u+1)%rd.length])for(const p of rd[h])o[p]=n[p]}function c(u){const[,h,p]=zu[u],d=s[u]-h,g=p-s[u],v=Math.ceil(.33*(p-h)),x=g<v||d>=v&&a()<.5?-1:1,_=x===-1?d:g;o[u]=s[u]+x*(v+Math.floor(a()*(1+_-v)))}n||(a()<.54?(o.blooms=s.blooms===1?2+Math.floor(a()*3):1,c("nod")):(c("petals"),c("layers"),c("roundness")),a()<.5?(c("width"),c("curl")):(c("cup"),c("ripple")),c(a()<.5?"lobes":"bladeWidth"),c(a()<.5?"rise":"leaves"),a()<.55&&(o.hue=(s.hue+55+Math.floor(a()*250))%360));for(const u of FS){if(o[u]!==s[u]||a()>(n?.12:.38))continue;const[,h,p]=zu[u],d=u==="hue"?100:p-h,g=Math.max(1,Math.round(d*.11*(1+a()))),v=a()>.5?1:-1;let x=o[u]+v*g;u==="hue"?x=(x+360)%360:(x<h||x>p)&&(x=o[u]-v*g),o[u]=Math.max(h,Math.min(p,x))}return o}const od=[["fronds","spread","arch"],["division","pairs","reach","breadth"],["teeth","sweep","twist"],["silver","bronze","unfold"]];function VS(s,t,n){const a=cn(t),o={...s,seed:t,generation:Math.max(s.generation,(n==null?void 0:n.generation)??0)+1};if(n){const c=Math.floor(a()*od.length);for(const u of[c,(c+1)%od.length])for(const h of od[u])o[h]=n[h]}else{for(const c of Object.keys(tp)){if(c!=="division"&&c!=="arch"&&c!=="spread"&&a()<.34)continue;const[,u,h]=tp[c];o[c]=u+Math.floor(a()*(1+h-u))}o.division===s.division&&Math.abs(o.spread-s.spread)<20&&(o.division=(o.division+1)%3)}return o}function ju(s,t,n){if(n&&s.family!==n.family)throw new RangeError("Cross within the same family");const a=s.family==="Moonveil"?GS(s,t,(n==null?void 0:n.family)==="Moonveil"?n:void 0):VS(s,t,(n==null?void 0:n.family)==="Silverfrond"?n:void 0);return delete a.batch,delete a.slot,a}function kS(s,t){const n=cn(Math.imul(t,2654435761)^Zs[s].seed);return Array.from({length:16},(a,o)=>{const c=Math.floor(n()*4294967296);return{...ju(Zs[s],c),batch:t,slot:o+1}})}const wa=14,ep=ju(sa,699604986);function ld(s,t,n){const a=Math.max(0,Math.min(1,(s-t)/(n-t)));return a*a*(3-2*a)}function c_(s){const t=Math.max(0,s);return Math.min(72,t<=4?t*10:40+(t-4)*5)}function N1(s){const t=ld(s,2.15,3.48),n=ld(s,0,1.17)*(1-t),a=ld(s,0,1.46)*(1-t*.62);return{height:n,width:a,fade:t}}function XS(s){const t=Math.min(wa,Math.max(1,s)),n=t+.52,a=t-7.72;return{morning:t,first:c_(n),standing:n<11,second:c_(a),fern:17+Math.min(t-1,4)*8+Math.max(0,t-5)*2.1,tree:(t-1)/(wa-1),caps:[1.12,1.48,1.87,2.28,4.93,5.35].map((o,c)=>{const u=t-o;return N1(u>6?u-8.53-c%2*.45:u)})}}const Kn=[{x:.58,z:-.99,sun:1,scale:.67},{x:-.91,z:0,sun:.42,scale:.78},{x:-.53,z:-1.32,sun:.93,scale:.49},{x:1.26,z:-.15,sun:.74,scale:.44}],Ul=s=>Math.max(0,Math.min(1,s)),oo=s=>s.genome.family==="Moonveil",ao=s=>oo(s)&&s.growth>=3.6&&s.growth<6.7,WS=s=>Math.min(72,oo(s)?Math.min(4,s.growth)*10+Math.max(0,s.growth-4)*5:Math.min(5,s.growth)*10+Math.max(0,s.growth-5)*.63);function Ru(s,t,n,a=0,o=[]){return{id:s,born:t,genome:n,growth:a,parents:o,released:!1,stress:0}}function L1(s){const t=Kn.map(n=>({water:.71,light:n.sun,nutrients:.72,litter:.14}));return t[0].plant=Ru(1,-3,sa,4.1),t[1].plant=Ru(2,-2,$s,3.4),t[2].plant=Ru(3,-1,ep,2.75),{version:1,seed:s,day:1,nextId:4,beds:t,bank:[sa,$s,ep,sa,$s].map((n,a)=>({genome:n,origin:a%Kn.length,ready:2+a*3,expires:100+a*7,parents:[]})),rain:.24,temperature:18,tree:0,blossom:0,caps:[1,.83,.32,0,-3,-4],globes:[3,-3,5,2,6,1,-1,3],events:["The first Moonveil is open beside a young fern."],totals:{births:0,deaths:0,crosses:0,seeds:0,spores:0,flushes:0}}}function am(s,t){return Math.hypot(Kn[s].x-Kn[t].x,Kn[s].z-Kn[t].z)}function qS(s){s.beds.forEach((t,n)=>{let a=s.tree*[.09,.16,.24,.05][n];s.beds.forEach(({plant:h},p)=>{p!==n&&h&&(a+=.11*Ul(h.growth/4)/(.28+am(n,p)))}),t.light=Math.max(.13,Kn[n].sun-a);const o=.027+t.light*.07+(s.temperature-15)*.002,c=Math.max(0,t.water-.58)*.34;t.water=Ul(t.water+s.rain-o-c-(t.plant?.028:0));const u=t.litter*(.04+t.water*.15);t.litter-=u,t.nutrients=Ul(t.nutrients+u*.67+.004-(t.plant?.019:0))})}function YS(s,t,n,a){const o=t.pollen,c=!oo(t),u=c?4:o?5:2;for(let h=0;h<u;h++){const p=Math.floor(a()*4294967296),d=ju(t.genome,p,(o==null?void 0:o.genome)??(a()<.08&&c?void 0:t.genome));d.family==="Moonveil"&&a()<.24&&(d.hue=(d.hue+36+Math.floor(a()*72))%360);const g=o?[t.id,o.id]:[t.id];s.bank.push({genome:d,parents:g,origin:n,ready:s.day+1+Math.floor(a()*6),expires:s.day+(c?120:60)})}t.released=!0,c?s.totals.spores+=u:s.totals.seeds+=u,s.events.push(c?"Silverfrond released spores.":"A ripe capsule scattered seeds.")}function jS(s,t,n,a){if(t.water<.16||t.nutrients<.12||a()>.35+t.water*.68)return;let o=-1,c=0;if(s.bank.forEach((h,p)=>{if(h.ready>s.day)return;const g=h.genome.family==="Silverfrond"?(.69-t.light)*t.water:t.light-.32;if(g<=0)return;const v=a()*g/(1+.38*am(n,h.origin));v>c&&(c=v,o=p)}),o<0)return;const[u]=s.bank.splice(o,1);t.plant=Ru(s.nextId++,s.day,u.genome,.32,u.parents),s.totals.births++,s.events.push(u.genome.family+" emerged in the "+(Kn[n].x<0?"left":"right")+" patch.")}function ZS(s,t){s.tree=Ul((s.day-1)/13),s.tree<1?s.blossom=s.tree:s.day===14?s.blossom=1:s.blossom>=1.25?s.blossom=0:s.blossom>0?s.blossom+=.085:s.rain>.18&&t()<.13&&(s.blossom=.82);for(const[n,a]of[0,4].entries()){const o=s.beds[n].water,c=s.caps[a];if(c>=4){for(let u=a;u<(n?6:4);u++)s.caps[u]=-1;s.beds[n].litter+=.07}else if(c<0){if(o<.51||t()>.08+s.rain)continue;for(let u=a;u<(n?6:4);u++)s.caps[u]=.92-(u-a)*.36;s.totals.flushes++,s.events.push("Dewcaps pushed through the damp soil.")}else for(let u=a;u<(n?6:4);u++)s.caps[u]++}s.globes=s.globes.map((n,a)=>{const o=n>=8?-2-t()*3:n+.61+s.beds[a%Kn.length].water*.62;return n<1.24&&o>=1.24&&s.events.push("A purple globe came into flower."),o})}function KS(s){s.day++;const t=cn(s.seed^Math.imul(s.day,2654435761));s.events=[],s.temperature=Math.round(17+5*Math.sin(s.day*.12)+6*t()),s.rain=t()<.38?.14+.36*t():0,s.bank=s.bank.filter(n=>n.expires>=s.day),qS(s),ZS(s,t);for(const n of s.beds){const a=n.plant;if(!a)continue;const o=ao(a);a.stress=Ul((.3-n.water)*3+(.24-n.nutrients)*2);const c=a.genome,u=c.family==="Moonveil"?.72+.43*n.light-.003*(c.layers*c.petals-16)-.04*(c.blooms-1):1-.024*(c.fronds-7);a.growth+=u*(.84+n.nutrients*.17+t()*.11)*(1-.44*a.stress),!o&&ao(a)&&s.events.push("Moonveil opened its petals."),o&&!ao(a)&&s.events.push("A Moonveil flower is fading.")}s.beds.forEach((n,a)=>{var c;const o=n.plant;if(o){if(ao(o)&&!o.pollen){const u=(c=s.beds.find(({plant:h},p)=>h&&a!==p&&ao(h)&&t()<.94/(1+am(a,p)*.32)))==null?void 0:c.plant;u&&(o.pollen={genome:u.genome,id:u.id},s.totals.crosses++,s.events.push("Pollen passed between two Moonveils."))}!o.released&&o.growth>=(oo(o)?9.5:20)&&YS(s,o,a,t),o.growth>=(oo(o)?11.4:42)&&(n.litter+=oo(o)?.27:.56,s.events.push(o.genome.family+" left a patch of leaf litter."),delete n.plant,s.totals.deaths++)}}),s.beds.forEach((n,a)=>{n.plant||jS(s,n,a,t)})}function np(s,t){if(!Number.isSafeInteger(t)||t<0)throw new RangeError("Expected whole days");const n=structuredClone(s);for(let a=0;a<t;a++)KS(n);return n}function QS(s){const t=s,n=a=>Array.isArray(a)&&a.every(Number.isSafeInteger);return!!t&&t.version===1&&Number.isSafeInteger(t.seed)&&Number.isSafeInteger(t.day)&&t.day>0&&Number.isSafeInteger(t.nextId)&&Array.isArray(t.beds)&&t.beds.length===Kn.length&&t.beds.every(a=>a&&[a.water,a.light,a.nutrients,a.litter].every(Number.isFinite)&&(!a.plant||Dl(a.plant.genome)&&Number.isFinite(a.plant.growth)&&Number.isSafeInteger(a.plant.id)&&Number.isSafeInteger(a.plant.born)&&Number.isFinite(a.plant.stress)&&typeof a.plant.released=="boolean"&&n(a.plant.parents)&&(!a.plant.pollen||Dl(a.plant.pollen.genome)&&a.plant.pollen.genome.family===a.plant.genome.family&&Number.isSafeInteger(a.plant.pollen.id))))&&Array.isArray(t.bank)&&t.bank.every(a=>a&&Dl(a.genome)&&Kn[a.origin]&&Number.isFinite(a.ready)&&Number.isFinite(a.expires)&&n(a.parents))&&Array.isArray(t.caps)&&t.caps.length===6&&t.caps.every(Number.isFinite)&&Array.isArray(t.globes)&&t.globes.length===8&&t.globes.every(Number.isFinite)&&Array.isArray(t.events)&&t.events.every(a=>typeof a=="string")&&!!t.totals&&[t.tree,t.blossom,t.temperature,t.rain].every(Number.isFinite)&&[t.totals.births,t.totals.deaths,t.totals.seeds,t.totals.spores,t.totals.crosses,t.totals.flushes].every(Number.isSafeInteger)}function JS(s){return Date.UTC(s.getFullYear(),s.getMonth(),s.getDate())/864e5}function $S(s,t,n){const a=JS(t);if(s===void 0)return{date:a,world:L1(n)};if(!s||!Number.isSafeInteger(s.date)||s.date<0||!QS(s.world))throw new Error("Unrecognised garden save");return a<=s.date?s:{date:a,world:np(s.world,a-s.date)}}function tM(s){const t=[s],n=30;return a=>{const o=Math.floor(a/n);for(;t.length<=o;)t.push(np(t[t.length-1],n));return np(t[o],a%n)}}const ip=(s,t)=>t.some(n=>s instanceof n);let u_,f_;function eM(){return u_||(u_=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function nM(){return f_||(f_=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const ap=new WeakMap,cd=new WeakMap,Zu=new WeakMap;function iM(s){const t=new Promise((n,a)=>{const o=()=>{s.removeEventListener("success",c),s.removeEventListener("error",u)},c=()=>{n(tr(s.result)),o()},u=()=>{a(s.error),o()};s.addEventListener("success",c),s.addEventListener("error",u)});return Zu.set(t,s),t}function aM(s){if(ap.has(s))return;const t=new Promise((n,a)=>{const o=()=>{s.removeEventListener("complete",c),s.removeEventListener("error",u),s.removeEventListener("abort",u)},c=()=>{n(),o()},u=()=>{a(s.error||new DOMException("AbortError","AbortError")),o()};s.addEventListener("complete",c),s.addEventListener("error",u),s.addEventListener("abort",u)});ap.set(s,t)}let sp={get(s,t,n){if(s instanceof IDBTransaction){if(t==="done")return ap.get(s);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return tr(s[t])},set(s,t,n){return s[t]=n,!0},has(s,t){return s instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in s}};function O1(s){sp=s(sp)}function sM(s){return nM().includes(s)?function(...t){return s.apply(rp(this),t),tr(this.request)}:function(...t){return tr(s.apply(rp(this),t))}}function rM(s){return typeof s=="function"?sM(s):(s instanceof IDBTransaction&&aM(s),ip(s,eM())?new Proxy(s,sp):s)}function tr(s){if(s instanceof IDBRequest)return iM(s);if(cd.has(s))return cd.get(s);const t=rM(s);return t!==s&&(cd.set(s,t),Zu.set(t,s)),t}const rp=s=>Zu.get(s);function oM(s,t,{blocked:n,upgrade:a,blocking:o,terminated:c}={}){const u=indexedDB.open(s,t),h=tr(u);return a&&u.addEventListener("upgradeneeded",p=>{a(tr(u.result),p.oldVersion,p.newVersion,tr(u.transaction),p)}),n&&u.addEventListener("blocked",p=>n(p.oldVersion,p.newVersion,p)),h.then(p=>{c&&p.addEventListener("close",()=>c()),o&&p.addEventListener("versionchange",d=>o(d.oldVersion,d.newVersion,d))}).catch(()=>{}),h}const lM=["get","getKey","getAll","getAllKeys","count"],cM=["put","add","delete","clear"],ud=new Map;function h_(s,t){if(!(s instanceof IDBDatabase&&!(t in s)&&typeof t=="string"))return;if(ud.get(t))return ud.get(t);const n=t.replace(/FromIndex$/,""),a=t!==n,o=cM.includes(n);if(!(n in(a?IDBIndex:IDBObjectStore).prototype)||!(o||lM.includes(n)))return;const c=async function(u,...h){const p=this.transaction(u,o?"readwrite":"readonly");let d=p.store;return a&&(d=d.index(h.shift())),(await Promise.all([d[n](...h),o&&p.done]))[0]};return ud.set(t,c),c}O1(s=>({...s,get:(t,n,a)=>h_(t,n)||s.get(t,n,a),has:(t,n)=>!!h_(t,n)||s.has(t,n)}));const uM=["continue","continuePrimaryKey","advance"],d_={},op=new WeakMap,P1=new WeakMap,fM={get(s,t){if(!uM.includes(t))return s[t];let n=d_[t];return n||(n=d_[t]=function(...a){op.set(this,P1.get(this)[t](...a))}),n}};async function*hM(...s){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...s)),!t)return;t=t;const n=new Proxy(t,fM);for(P1.set(n,t),Zu.set(n,rp(t));t;)yield n,t=await(op.get(n)||t.continue()),op.delete(n)}function p_(s,t){return t===Symbol.asyncIterator&&ip(s,[IDBIndex,IDBObjectStore,IDBCursor])||t==="iterate"&&ip(s,[IDBIndex,IDBObjectStore])}O1(s=>({...s,get(t,n,a){return p_(t,n)?hM:s.get(t,n,a)},has(t,n){return p_(t,n)||s.has(t,n)}}));async function dM(s){const t=await oM("tamaguchi-garden",2,{upgrade(n){n.objectStoreNames.contains("gardens")||n.createObjectStore("gardens")},blocked:s});try{const n=t.transaction("gardens","readwrite"),a=await n.store.get("home"),o=$S(a,new Date,crypto.getRandomValues(new Uint32Array(1))[0]);return a!==o&&await n.store.put(o,"home"),await n.done,o.world}finally{t.close()}}const pM={sprout:k.jsx("path",{d:"M5 21h14M12 21v-7C12 6 22 5 22 5c0 6-4 9-10 9Zm0 3C6 17 2 14 2 8c6 0 10 3 10 9Z"}),play:k.jsx("path",{d:"m7 4 12 8-12 8Z",fill:"currentColor"}),pause:k.jsx("path",{d:"M8 5v14m8-14v14",strokeWidth:"3"}),drop:k.jsx("path",{d:"M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM9 15q0 3 3 3"}),gallery:k.jsxs(k.Fragment,{children:[k.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),k.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1.5"}),k.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),k.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"})]}),fern:k.jsx("path",{d:"M4 21C7 9 12 6 20 3c-1 9-5 15-14 14m-1 2L17 6M8 16l1-6m0 5 7-1m-4-3 1-5m0 5 5-2"}),flower:k.jsxs(k.Fragment,{children:[k.jsx("path",{d:"M12 22C2 15 10 5 12 2c2 3 10 13 0 20Zm0 0C11 13 6 9 2 8c0 9 4 14 10 14Zm0 0c1-9 6-13 10-14 0 9-4 14-10 14Z"}),k.jsx("path",{d:"M12 22V10M6 9 5 5l4 2m9 2 1-4-4 2"})]}),collection:k.jsx("path",{d:"M4 5v15M8 5v15m4-15v15m3-14 5 14M3 8h6m2 9h2"}),save:k.jsx("path",{d:"M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"}),check:k.jsx("path",{d:"m4 12 5 5 11-11"}),back:k.jsx("path",{d:"M3 10h11a6 6 0 0 1 0 12h-2M9 4l-6 6 6 6",transform:"translate(0 -1)"}),mutate:k.jsx(k.Fragment,{children:k.jsx("path",{d:"M4 3c0 10 16 8 16 18M20 3C20 13 4 11 4 21M5 6h14M5 18h14M8 9h8M8 15h8",transform:"rotate(40 12 12)"})}),tune:k.jsxs(k.Fragment,{children:[k.jsx("path",{d:"M3 7h3m5 0h10M3 17h10m5 0h3"}),k.jsx("circle",{cx:"8.5",cy:"7",r:"2.5"}),k.jsx("circle",{cx:"15.5",cy:"17",r:"2.5"})]}),sun:k.jsxs(k.Fragment,{children:[k.jsx("circle",{cx:"12",cy:"12",r:"4"}),k.jsx("path",{d:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5"})]}),moon:k.jsx("path",{d:"M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"}),studio:k.jsxs(k.Fragment,{children:[k.jsx("circle",{cx:"12",cy:"12",r:"9"}),k.jsx("path",{d:"M12 3a9 9 0 0 0 0 18Z",fill:"currentColor"})]}),hide:k.jsx("path",{d:"M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"}),show:k.jsx("path",{d:"M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6"}),close:k.jsx("path",{d:"m5 5 14 14m0-14L5 19"}),chevron:k.jsx("path",{d:"m7 10 5 5 5-5"}),reset:k.jsx(k.Fragment,{children:k.jsx("path",{d:"M3 10a9 9 0 1 0 2-4m-2-3v6h6"})})};function be({name:s}){return k.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.55",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:pM[s]})}function mM({world:s,close:t}){const n=Kt.useRef(null);Kt.useEffect(()=>{const d=n.current;return d.showModal(),()=>d.close()},[]);const{totals:a,beds:o,day:c,bank:u}=s,h=u.filter(d=>d.genome.family==="Moonveil").length,p=Math.round(o.reduce((d,g)=>d+g.water,0)*100/o.length);return k.jsx("dialog",{ref:n,onCancel:t,"aria-label":"Field notes",onClick:d=>{d.target===d.currentTarget&&t()},children:k.jsxs("section",{className:"field-notes",children:[k.jsxs("div",{className:"panel-title",children:[k.jsxs("h2",{children:["Day ",c]}),k.jsx("button",{"aria-label":"Close notes",onClick:t,children:k.jsx(be,{name:"close"})})]}),k.jsxs("p",{children:[s.rain?"Rain":"Fair skies"," · ",s.temperature," °C · ",p,"% soil moisture"]}),[...new Set(s.events)].map(d=>k.jsx("div",{children:d},d)),k.jsx("h3",{children:"In the clearing"}),o.map(({plant:d},g)=>k.jsxs("div",{className:"field-row",children:[k.jsx("span",{children:["Centre","Left","Back left","Right"][g]}),d?k.jsxs("div",{children:[k.jsxs("strong",{children:[d.genome.family," #",d.id]}),k.jsxs("div",{children:["Gen ",d.genome.generation," · ",c-d.born,"d old",ao(d)?" · Blooming":""]}),d.parents.length>0&&k.jsxs("small",{children:["From ",d.parents.map(v=>"#"+v).join(" × ")]})]}):k.jsx("strong",{children:"Open soil"})]},g)),k.jsx("h3",{children:"Under the soil"}),k.jsxs("div",{children:[h," seeds · ",u.length-h," spores"]}),k.jsx("h3",{children:"Since planting"}),k.jsxs("div",{children:[a.births," new plants · ",a.deaths," deaths"]}),k.jsxs("div",{children:[a.crosses," pollinations · ",a.flushes," mushroom flushes"]}),k.jsxs("div",{children:[a.seeds," seeds and ",a.spores," spores released"]})]})})}function gM({onWorld:s,close:t,startInForecast:n}){const[a,o]=Kt.useState(),[c,u]=Kt.useState(!1),[h,p]=Kt.useState(!1),[d,g]=Kt.useState(n?0:-1),[v,x]=Kt.useState(100),[_,M]=Kt.useState(!1),[w,S]=Kt.useState(!1),[y,U]=Kt.useState(!1),R=d>=0,b=Kt.useMemo(()=>a&&tM(a),[a]),A=Kt.useMemo(()=>R?b==null?void 0:b(d):a,[b,R,d,a]);Kt.useEffect(()=>{let N=!0,P;async function T(){if(document.hidden)return;try{const F=await dM(()=>{N&&p(!0)});if(!N)return;o(V=>(V==null?void 0:V.day)===F.day&&V.seed===F.seed?V:F),u(!1)}catch{if(!N)return;o(F=>F??L1(331)),u(!0)}p(!1);const C=new Date;C.setHours(24,0,0,0),clearTimeout(P),P=window.setTimeout(T,Math.max(1e3,C.getTime()-Date.now()))}return T(),document.addEventListener("visibilitychange",T),()=>{N=!1,clearTimeout(P),document.removeEventListener("visibilitychange",T)}},[]),Kt.useEffect(()=>{A&&s(A)},[A,s]),Kt.useEffect(()=>{if(!_)return;const N=window.setTimeout(()=>{const P=Math.min(v-1,d+(v===100?1:v===365?5:14));g(P),P===v-1&&M(!1)},460);return()=>window.clearTimeout(N)},[_,d,v]);function D(N){M(!1),g(N)}return Kt.useEffect(()=>{function N(P){if(!(w||P.altKey||P.ctrlKey||P.metaKey)){if(P.key==="Escape")y?U(!1):R?D(-1):t();else if(R){const T=P.key==="Home"?0:P.key==="End"?v-1:P.key==="ArrowLeft"?d-1:P.key==="ArrowRight"?d+1:void 0;if(T===void 0)return;P.preventDefault(),D(Math.max(0,Math.min(v-1,T)))}}}return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[d,v,R,w,y,t]),k.jsxs(k.Fragment,{children:[k.jsxs("header",{className:"living-header",children:[!y&&k.jsxs(k.Fragment,{children:[k.jsxs("button",{className:"glass",onClick:()=>R?D(-1):t(),children:[k.jsx(be,{name:"back"}),R?"Today":"Garden"]}),k.jsx("button",{className:"glass",disabled:!A,onClick:()=>{M(!1),S(!0)},children:"Field notes"})]}),k.jsx("button",{title:y?"Show controls":"Hide controls",className:y?"restore":"glass",onClick:()=>U(!y),children:k.jsx(be,{name:y?"show":"hide"})})]}),!y&&k.jsxs("footer",{className:"clearing living-footer",children:[c&&k.jsx("p",{role:"status",className:"glass",children:"Storage unavailable. Changes won’t be saved."}),A?R?k.jsxs("div",{className:"glass forecast",children:[k.jsx("div",{className:"time-spans","aria-label":"Forecast length",children:[[100,"100 days"],[365,"1 year"],[1095,"3 years"]].map(([N,P])=>k.jsx("button",{"aria-pressed":v===N,onClick:()=>{x(Number(N)),D(Math.min(d,Number(N)-1))},children:P},N))}),k.jsxs("div",{className:"time-track",children:[k.jsx("button",{className:"gold","aria-label":_?"Pause":"Play",onClick:()=>{d===v-1&&g(0),M(!_)},children:k.jsx(be,{name:_?"pause":"play"})}),k.jsxs("label",{children:[k.jsxs("span",{children:["Day ",A.day]}),k.jsxs("small",{children:["Preview · +",d,"d"]}),k.jsx("input",{"aria-label":"Days ahead",type:"range",min:0,max:v-1,value:d,onChange:N=>D(N.target.valueAsNumber)})]}),k.jsx("button",{"aria-label":"Next day",disabled:d>=v-1,onClick:()=>D(d+1),children:k.jsx(be,{name:"chevron"})})]})]}):k.jsxs("div",{className:"glass today-bar",children:[k.jsxs("div",{children:[k.jsx("small",{children:"Living garden"}),k.jsxs("span",{children:["Day ",A.day]})]}),k.jsxs("button",{className:"gold",onClick:()=>D(0),children:[k.jsx(be,{name:"play"}),"Fast-forward"]})]}):k.jsx("p",{role:"status",className:"glass",children:h?"Close other tabs running the old garden to finish the upgrade.":"Opening the clearing…"})]}),A&&w&&k.jsx(mM,{world:A,close:()=>S(!1)})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sm="180",vM=0,m_=1,_M=2,z1=1,xM=2,Ji=3,gs=0,ii=1,Dn=2,ds=0,lo=1,lp=2,g_=3,v_=4,yM=5,Ws=100,SM=101,MM=102,bM=103,EM=104,TM=200,AM=201,wM=202,RM=203,cp=204,up=205,CM=206,DM=207,UM=208,NM=209,LM=210,OM=211,PM=212,zM=213,BM=214,fp=0,hp=1,dp=2,ho=3,pp=4,mp=5,gp=6,vp=7,rm=0,IM=1,FM=2,ps=0,HM=1,GM=2,VM=3,kM=4,XM=5,WM=6,qM=7,B1=300,po=301,mo=302,_p=303,xp=304,Ku=306,yp=1e3,Ks=1001,Sp=1002,pi=1003,YM=1004,iu=1005,na=1006,fd=1007,Qs=1008,ra=1009,I1=1010,F1=1011,Bl=1012,om=1013,nr=1014,ia=1015,Wl=1016,lm=1017,cm=1018,Il=1020,H1=35902,G1=35899,V1=1021,k1=1022,Hi=1023,Fl=1026,Hl=1027,um=1028,fm=1029,X1=1030,hm=1031,dm=1033,Cu=33776,Du=33777,Uu=33778,Nu=33779,Mp=35840,bp=35841,Ep=35842,Tp=35843,Ap=36196,wp=37492,Rp=37496,Cp=37808,Dp=37809,Up=37810,Np=37811,Lp=37812,Op=37813,Pp=37814,zp=37815,Bp=37816,Ip=37817,Fp=37818,Hp=37819,Gp=37820,Vp=37821,kp=36492,Xp=36494,Wp=36495,qp=36283,Yp=36284,jp=36285,Zp=36286,jM=3200,ZM=3201,pm=0,KM=1,hs="",Ti="srgb",go="srgb-linear",Bu="linear",qe="srgb",Vr=7680,__=519,QM=512,JM=513,$M=514,W1=515,tb=516,eb=517,nb=518,ib=519,x_=35044,y_="300 es",aa=2e3,Iu=2001;class xo{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let S_=1234567;const Nl=Math.PI/180,Gl=180/Math.PI;function yo(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[n&63|128]+Hn[n>>8&255]+"-"+Hn[n>>16&255]+Hn[n>>24&255]+Hn[a&255]+Hn[a>>8&255]+Hn[a>>16&255]+Hn[a>>24&255]).toLowerCase()}function Ee(s,t,n){return Math.max(t,Math.min(n,s))}function mm(s,t){return(s%t+t)%t}function ab(s,t,n,a,o){return a+(s-t)*(o-a)/(n-t)}function sb(s,t,n){return s!==t?(n-s)/(t-s):0}function Ll(s,t,n){return(1-n)*s+n*t}function rb(s,t,n,a){return Ll(s,t,1-Math.exp(-n*a))}function ob(s,t=1){return t-Math.abs(mm(s,t*2)-t)}function lb(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*(3-2*s))}function cb(s,t,n){return s<=t?0:s>=n?1:(s=(s-t)/(n-t),s*s*s*(s*(s*6-15)+10))}function ub(s,t){return s+Math.floor(Math.random()*(t-s+1))}function fb(s,t){return s+Math.random()*(t-s)}function hb(s){return s*(.5-Math.random())}function db(s){s!==void 0&&(S_=s);let t=S_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pb(s){return s*Nl}function mb(s){return s*Gl}function gb(s){return(s&s-1)===0&&s!==0}function vb(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _b(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xb(s,t,n,a,o){const c=Math.cos,u=Math.sin,h=c(n/2),p=u(n/2),d=c((t+a)/2),g=u((t+a)/2),v=c((t-a)/2),x=u((t-a)/2),_=c((a-t)/2),M=u((a-t)/2);switch(o){case"XYX":s.set(h*g,p*v,p*x,h*d);break;case"YZY":s.set(p*x,h*g,p*v,h*d);break;case"ZXZ":s.set(p*v,p*x,h*g,h*d);break;case"XZX":s.set(h*g,p*M,p*_,h*d);break;case"YXY":s.set(p*_,h*g,p*M,h*d);break;case"ZYZ":s.set(p*M,p*_,h*g,h*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function so(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ie={DEG2RAD:Nl,RAD2DEG:Gl,generateUUID:yo,clamp:Ee,euclideanModulo:mm,mapLinear:ab,inverseLerp:sb,lerp:Ll,damp:rb,pingpong:ob,smoothstep:lb,smootherstep:cb,randInt:ub,randFloat:fb,randFloatSpread:hb,seededRandom:db,degToRad:pb,radToDeg:mb,isPowerOfTwo:gb,ceilPowerOfTwo:vb,floorPowerOfTwo:_b,setQuaternionFromProperEuler:xb,normalize:Yn,denormalize:so};class ie{constructor(t=0,n=0){ie.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Ee(this.x,t.x,n.x),this.y=Ee(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Ee(this.x,t,n),this.y=Ee(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ee(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Ee(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ir{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,u,h){let p=a[o+0],d=a[o+1],g=a[o+2],v=a[o+3];const x=c[u+0],_=c[u+1],M=c[u+2],w=c[u+3];if(h===0){t[n+0]=p,t[n+1]=d,t[n+2]=g,t[n+3]=v;return}if(h===1){t[n+0]=x,t[n+1]=_,t[n+2]=M,t[n+3]=w;return}if(v!==w||p!==x||d!==_||g!==M){let S=1-h;const y=p*x+d*_+g*M+v*w,U=y>=0?1:-1,R=1-y*y;if(R>Number.EPSILON){const A=Math.sqrt(R),D=Math.atan2(A,y*U);S=Math.sin(S*D)/A,h=Math.sin(h*D)/A}const b=h*U;if(p=p*S+x*b,d=d*S+_*b,g=g*S+M*b,v=v*S+w*b,S===1-h){const A=1/Math.sqrt(p*p+d*d+g*g+v*v);p*=A,d*=A,g*=A,v*=A}}t[n]=p,t[n+1]=d,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,a,o,c,u){const h=a[o],p=a[o+1],d=a[o+2],g=a[o+3],v=c[u],x=c[u+1],_=c[u+2],M=c[u+3];return t[n]=h*M+g*v+p*_-d*x,t[n+1]=p*M+g*x+d*v-h*_,t[n+2]=d*M+g*_+h*x-p*v,t[n+3]=g*M-h*v-p*x-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,u=t._order,h=Math.cos,p=Math.sin,d=h(a/2),g=h(o/2),v=h(c/2),x=p(a/2),_=p(o/2),M=p(c/2);switch(u){case"XYZ":this._x=x*g*v+d*_*M,this._y=d*_*v-x*g*M,this._z=d*g*M+x*_*v,this._w=d*g*v-x*_*M;break;case"YXZ":this._x=x*g*v+d*_*M,this._y=d*_*v-x*g*M,this._z=d*g*M-x*_*v,this._w=d*g*v+x*_*M;break;case"ZXY":this._x=x*g*v-d*_*M,this._y=d*_*v+x*g*M,this._z=d*g*M+x*_*v,this._w=d*g*v-x*_*M;break;case"ZYX":this._x=x*g*v-d*_*M,this._y=d*_*v+x*g*M,this._z=d*g*M-x*_*v,this._w=d*g*v+x*_*M;break;case"YZX":this._x=x*g*v+d*_*M,this._y=d*_*v+x*g*M,this._z=d*g*M-x*_*v,this._w=d*g*v-x*_*M;break;case"XZY":this._x=x*g*v-d*_*M,this._y=d*_*v-x*g*M,this._z=d*g*M+x*_*v,this._w=d*g*v+x*_*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],u=n[1],h=n[5],p=n[9],d=n[2],g=n[6],v=n[10],x=a+h+v;if(x>0){const _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(g-p)*_,this._y=(c-d)*_,this._z=(u-o)*_}else if(a>h&&a>v){const _=2*Math.sqrt(1+a-h-v);this._w=(g-p)/_,this._x=.25*_,this._y=(o+u)/_,this._z=(c+d)/_}else if(h>v){const _=2*Math.sqrt(1+h-a-v);this._w=(c-d)/_,this._x=(o+u)/_,this._y=.25*_,this._z=(p+g)/_}else{const _=2*Math.sqrt(1+v-a-h);this._w=(u-o)/_,this._x=(c+d)/_,this._y=(p+g)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,u=t._w,h=n._x,p=n._y,d=n._z,g=n._w;return this._x=a*g+u*h+o*d-c*p,this._y=o*g+u*p+c*h-a*d,this._z=c*g+u*d+a*p-o*h,this._w=u*g-a*h-o*p-c*d,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const a=this._x,o=this._y,c=this._z,u=this._w;let h=u*t._w+a*t._x+o*t._y+c*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=u,this._x=a,this._y=o,this._z=c,this;const p=1-h*h;if(p<=Number.EPSILON){const _=1-n;return this._w=_*u+n*this._w,this._x=_*a+n*this._x,this._y=_*o+n*this._y,this._z=_*c+n*this._z,this.normalize(),this}const d=Math.sqrt(p),g=Math.atan2(d,h),v=Math.sin((1-n)*g)/d,x=Math.sin(n*g)/d;return this._w=u*v+this._w*x,this._x=a*v+this._x*x,this._y=o*v+this._y*x,this._z=c*v+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(t=0,n=0,a=0){J.prototype.isVector3=!0,this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(M_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(M_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,u=t.y,h=t.z,p=t.w,d=2*(u*o-h*a),g=2*(h*n-c*o),v=2*(c*a-u*n);return this.x=n+p*d+u*v-h*g,this.y=a+p*g+h*d-c*v,this.z=o+p*v+c*g-u*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Ee(this.x,t.x,n.x),this.y=Ee(this.y,t.y,n.y),this.z=Ee(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Ee(this.x,t,n),this.y=Ee(this.y,t,n),this.z=Ee(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ee(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,u=n.x,h=n.y,p=n.z;return this.x=o*p-c*h,this.y=c*u-a*p,this.z=a*h-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return hd.copy(this).projectOnVector(t),this.sub(hd)}reflect(t){return this.sub(hd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Ee(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hd=new J,M_=new ir;class ge{constructor(t,n,a,o,c,u,h,p,d){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,p,d)}set(t,n,a,o,c,u,h,p,d){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=p,g[6]=a,g[7]=u,g[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[3],p=a[6],d=a[1],g=a[4],v=a[7],x=a[2],_=a[5],M=a[8],w=o[0],S=o[3],y=o[6],U=o[1],R=o[4],b=o[7],A=o[2],D=o[5],N=o[8];return c[0]=u*w+h*U+p*A,c[3]=u*S+h*R+p*D,c[6]=u*y+h*b+p*N,c[1]=d*w+g*U+v*A,c[4]=d*S+g*R+v*D,c[7]=d*y+g*b+v*N,c[2]=x*w+_*U+M*A,c[5]=x*S+_*R+M*D,c[8]=x*y+_*b+M*N,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],p=t[6],d=t[7],g=t[8];return n*u*g-n*h*d-a*c*g+a*h*p+o*c*d-o*u*p}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],p=t[6],d=t[7],g=t[8],v=g*u-h*d,x=h*p-g*c,_=d*c-u*p,M=n*v+a*x+o*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return t[0]=v*w,t[1]=(o*d-g*a)*w,t[2]=(h*a-o*u)*w,t[3]=x*w,t[4]=(g*n-o*p)*w,t[5]=(o*c-h*n)*w,t[6]=_*w,t[7]=(a*p-d*n)*w,t[8]=(u*n-a*c)*w,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,u,h){const p=Math.cos(c),d=Math.sin(c);return this.set(a*p,a*d,-a*(p*u+d*h)+u+t,-o*d,o*p,-o*(-d*u+p*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(dd.makeScale(t,n)),this}rotate(t){return this.premultiply(dd.makeRotation(-t)),this}translate(t,n){return this.premultiply(dd.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const dd=new ge;function q1(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fu(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yb(){const s=Fu("canvas");return s.style.display="block",s}const b_={};function Vl(s){s in b_||(b_[s]=!0,console.warn(s))}function Sb(s,t,n){return new Promise(function(a,o){function c(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}const E_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mb(){const s={enabled:!0,workingColorSpace:go,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===qe&&(o.r=Da(o.r),o.g=Da(o.g),o.b=Da(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===qe&&(o.r=co(o.r),o.g=co(o.g),o.b=co(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===hs?Bu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return Vl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return Vl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[go]:{primaries:t,whitePoint:a,transfer:Bu,toXYZ:E_,fromXYZ:T_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:t,whitePoint:a,transfer:qe,toXYZ:E_,fromXYZ:T_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),s}const Pe=Mb();function Da(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function co(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let kr;class bb{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{kr===void 0&&(kr=Fu("canvas")),kr.width=t.width,kr.height=t.height;const o=kr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=kr}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Fu("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Da(c[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Da(n[a]/255)*255):n[a]=Da(n[a]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eb=0;class gm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?c.push(pd(o[u].image)):c.push(pd(o[u]))}else c=pd(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function pd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bb.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tb=0;const md=new J;class kn extends xo{constructor(t=kn.DEFAULT_IMAGE,n=kn.DEFAULT_MAPPING,a=Ks,o=Ks,c=na,u=Qs,h=Hi,p=ra,d=kn.DEFAULT_ANISOTROPY,g=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=yo(),this.name="",this.source=new gm(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=p,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==B1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yp:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case Sp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yp:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case Sp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=B1;kn.DEFAULT_ANISOTROPY=1;class ln{constructor(t=0,n=0,a=0,o=1){ln.prototype.isVector4=!0,this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const p=t.elements,d=p[0],g=p[4],v=p[8],x=p[1],_=p[5],M=p[9],w=p[2],S=p[6],y=p[10];if(Math.abs(g-x)<.01&&Math.abs(v-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(g+x)<.1&&Math.abs(v+w)<.1&&Math.abs(M+S)<.1&&Math.abs(d+_+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const R=(d+1)/2,b=(_+1)/2,A=(y+1)/2,D=(g+x)/4,N=(v+w)/4,P=(M+S)/4;return R>b&&R>A?R<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(R),o=D/a,c=N/a):b>A?b<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(b),a=D/o,c=P/o):A<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(A),a=N/c,o=P/c),this.set(a,o,c,n),this}let U=Math.sqrt((S-M)*(S-M)+(v-w)*(v-w)+(x-g)*(x-g));return Math.abs(U)<.001&&(U=1),this.x=(S-M)/U,this.y=(v-w)/U,this.z=(x-g)/U,this.w=Math.acos((d+_+y-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Ee(this.x,t.x,n.x),this.y=Ee(this.y,t.y,n.y),this.z=Ee(this.z,t.z,n.z),this.w=Ee(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Ee(this.x,t,n),this.y=Ee(this.y,t,n),this.z=Ee(this.z,t,n),this.w=Ee(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Ee(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ab extends xo{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:na,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new ln(0,0,t,n),this.scissorTest=!1,this.viewport=new ln(0,0,t,n);const o={width:t,height:n,depth:a.depth},c=new kn(o);this.textures=[];const u=a.count;for(let h=0;h<u;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(t={}){const n={minFilter:na,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new gm(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ar extends Ab{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class Y1 extends kn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=pi,this.minFilter=pi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wb extends kn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=pi,this.minFilter=pi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(t=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(Li.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(Li.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=Li.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let u=0,h=c.count;u<h;u++)t.isMesh===!0?t.getVertexPosition(u,Li):Li.fromBufferAttribute(c,u),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),au.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),au.copy(a.boundingBox)),au.applyMatrix4(t.matrixWorld),this.union(au)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xl),su.subVectors(this.max,xl),Xr.subVectors(t.a,xl),Wr.subVectors(t.b,xl),qr.subVectors(t.c,xl),as.subVectors(Wr,Xr),ss.subVectors(qr,Wr),zs.subVectors(Xr,qr);let n=[0,-as.z,as.y,0,-ss.z,ss.y,0,-zs.z,zs.y,as.z,0,-as.x,ss.z,0,-ss.x,zs.z,0,-zs.x,-as.y,as.x,0,-ss.y,ss.x,0,-zs.y,zs.x,0];return!gd(n,Xr,Wr,qr,su)||(n=[1,0,0,0,1,0,0,0,1],!gd(n,Xr,Wr,qr,su))?!1:(ru.crossVectors(as,ss),n=[ru.x,ru.y,ru.z],gd(n,Xr,Wr,qr,su))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ma),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ma=[new J,new J,new J,new J,new J,new J,new J,new J],Li=new J,au=new vs,Xr=new J,Wr=new J,qr=new J,as=new J,ss=new J,zs=new J,xl=new J,su=new J,ru=new J,Bs=new J;function gd(s,t,n,a,o){for(let c=0,u=s.length-3;c<=u;c+=3){Bs.fromArray(s,c);const h=o.x*Math.abs(Bs.x)+o.y*Math.abs(Bs.y)+o.z*Math.abs(Bs.z),p=t.dot(Bs),d=n.dot(Bs),g=a.dot(Bs);if(Math.max(-Math.max(p,d,g),Math.min(p,d,g))>h)return!1}return!0}const Rb=new vs,yl=new J,vd=new J;class So{constructor(t=new J,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):Rb.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yl.subVectors(t,this.center);const n=yl.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(yl,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yl.copy(t.center).add(vd)),this.expandByPoint(yl.copy(t.center).sub(vd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ba=new J,_d=new J,ou=new J,rs=new J,xd=new J,lu=new J,yd=new J;class j1{constructor(t=new J,n=new J(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ba)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=ba.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ba.copy(this.origin).addScaledVector(this.direction,n),ba.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){_d.copy(t).add(n).multiplyScalar(.5),ou.copy(n).sub(t).normalize(),rs.copy(this.origin).sub(_d);const c=t.distanceTo(n)*.5,u=-this.direction.dot(ou),h=rs.dot(this.direction),p=-rs.dot(ou),d=rs.lengthSq(),g=Math.abs(1-u*u);let v,x,_,M;if(g>0)if(v=u*p-h,x=u*h-p,M=c*g,v>=0)if(x>=-M)if(x<=M){const w=1/g;v*=w,x*=w,_=v*(v+u*x+2*h)+x*(u*v+x+2*p)+d}else x=c,v=Math.max(0,-(u*x+h)),_=-v*v+x*(x+2*p)+d;else x=-c,v=Math.max(0,-(u*x+h)),_=-v*v+x*(x+2*p)+d;else x<=-M?(v=Math.max(0,-(-u*c+h)),x=v>0?-c:Math.min(Math.max(-c,-p),c),_=-v*v+x*(x+2*p)+d):x<=M?(v=0,x=Math.min(Math.max(-c,-p),c),_=x*(x+2*p)+d):(v=Math.max(0,-(u*c+h)),x=v>0?c:Math.min(Math.max(-c,-p),c),_=-v*v+x*(x+2*p)+d);else x=u>0?-c:c,v=Math.max(0,-(u*x+h)),_=-v*v+x*(x+2*p)+d;return a&&a.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(_d).addScaledVector(ou,x),_}intersectSphere(t,n){ba.subVectors(t.center,this.origin);const a=ba.dot(this.direction),o=ba.dot(ba)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),h=a-u,p=a+u;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,u,h,p;const d=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,x=this.origin;return d>=0?(a=(t.min.x-x.x)*d,o=(t.max.x-x.x)*d):(a=(t.max.x-x.x)*d,o=(t.min.x-x.x)*d),g>=0?(c=(t.min.y-x.y)*g,u=(t.max.y-x.y)*g):(c=(t.max.y-x.y)*g,u=(t.min.y-x.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),v>=0?(h=(t.min.z-x.z)*v,p=(t.max.z-x.z)*v):(h=(t.max.z-x.z)*v,p=(t.min.z-x.z)*v),a>p||h>o)||((h>a||a!==a)&&(a=h),(p<o||o!==o)&&(o=p),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,ba)!==null}intersectTriangle(t,n,a,o,c){xd.subVectors(n,t),lu.subVectors(a,t),yd.crossVectors(xd,lu);let u=this.direction.dot(yd),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;rs.subVectors(this.origin,t);const p=h*this.direction.dot(lu.crossVectors(rs,lu));if(p<0)return null;const d=h*this.direction.dot(xd.cross(rs));if(d<0||p+d>u)return null;const g=-h*rs.dot(yd);return g<0?null:this.at(g/u,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,n,a,o,c,u,h,p,d,g,v,x,_,M,w,S){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,p,d,g,v,x,_,M,w,S)}set(t,n,a,o,c,u,h,p,d,g,v,x,_,M,w,S){const y=this.elements;return y[0]=t,y[4]=n,y[8]=a,y[12]=o,y[1]=c,y[5]=u,y[9]=h,y[13]=p,y[2]=d,y[6]=g,y[10]=v,y[14]=x,y[3]=_,y[7]=M,y[11]=w,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,a=t.elements,o=1/Yr.setFromMatrixColumn(t,0).length(),c=1/Yr.setFromMatrixColumn(t,1).length(),u=1/Yr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),h=Math.sin(a),p=Math.cos(o),d=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const x=u*g,_=u*v,M=h*g,w=h*v;n[0]=p*g,n[4]=-p*v,n[8]=d,n[1]=_+M*d,n[5]=x-w*d,n[9]=-h*p,n[2]=w-x*d,n[6]=M+_*d,n[10]=u*p}else if(t.order==="YXZ"){const x=p*g,_=p*v,M=d*g,w=d*v;n[0]=x+w*h,n[4]=M*h-_,n[8]=u*d,n[1]=u*v,n[5]=u*g,n[9]=-h,n[2]=_*h-M,n[6]=w+x*h,n[10]=u*p}else if(t.order==="ZXY"){const x=p*g,_=p*v,M=d*g,w=d*v;n[0]=x-w*h,n[4]=-u*v,n[8]=M+_*h,n[1]=_+M*h,n[5]=u*g,n[9]=w-x*h,n[2]=-u*d,n[6]=h,n[10]=u*p}else if(t.order==="ZYX"){const x=u*g,_=u*v,M=h*g,w=h*v;n[0]=p*g,n[4]=M*d-_,n[8]=x*d+w,n[1]=p*v,n[5]=w*d+x,n[9]=_*d-M,n[2]=-d,n[6]=h*p,n[10]=u*p}else if(t.order==="YZX"){const x=u*p,_=u*d,M=h*p,w=h*d;n[0]=p*g,n[4]=w-x*v,n[8]=M*v+_,n[1]=v,n[5]=u*g,n[9]=-h*g,n[2]=-d*g,n[6]=_*v+M,n[10]=x-w*v}else if(t.order==="XZY"){const x=u*p,_=u*d,M=h*p,w=h*d;n[0]=p*g,n[4]=-v,n[8]=d*g,n[1]=x*v+w,n[5]=u*g,n[9]=_*v-M,n[2]=M*v-_,n[6]=h*g,n[10]=w*v+x}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cb,t,Db)}lookAt(t,n,a){const o=this.elements;return fi.subVectors(t,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),os.crossVectors(a,fi),os.lengthSq()===0&&(Math.abs(a.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),os.crossVectors(a,fi)),os.normalize(),cu.crossVectors(fi,os),o[0]=os.x,o[4]=cu.x,o[8]=fi.x,o[1]=os.y,o[5]=cu.y,o[9]=fi.y,o[2]=os.z,o[6]=cu.z,o[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[4],p=a[8],d=a[12],g=a[1],v=a[5],x=a[9],_=a[13],M=a[2],w=a[6],S=a[10],y=a[14],U=a[3],R=a[7],b=a[11],A=a[15],D=o[0],N=o[4],P=o[8],T=o[12],C=o[1],F=o[5],V=o[9],W=o[13],K=o[2],Z=o[6],B=o[10],G=o[14],X=o[3],tt=o[7],O=o[11],q=o[15];return c[0]=u*D+h*C+p*K+d*X,c[4]=u*N+h*F+p*Z+d*tt,c[8]=u*P+h*V+p*B+d*O,c[12]=u*T+h*W+p*G+d*q,c[1]=g*D+v*C+x*K+_*X,c[5]=g*N+v*F+x*Z+_*tt,c[9]=g*P+v*V+x*B+_*O,c[13]=g*T+v*W+x*G+_*q,c[2]=M*D+w*C+S*K+y*X,c[6]=M*N+w*F+S*Z+y*tt,c[10]=M*P+w*V+S*B+y*O,c[14]=M*T+w*W+S*G+y*q,c[3]=U*D+R*C+b*K+A*X,c[7]=U*N+R*F+b*Z+A*tt,c[11]=U*P+R*V+b*B+A*O,c[15]=U*T+R*W+b*G+A*q,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],u=t[1],h=t[5],p=t[9],d=t[13],g=t[2],v=t[6],x=t[10],_=t[14],M=t[3],w=t[7],S=t[11],y=t[15];return M*(+c*p*v-o*d*v-c*h*x+a*d*x+o*h*_-a*p*_)+w*(+n*p*_-n*d*x+c*u*x-o*u*_+o*d*g-c*p*g)+S*(+n*d*v-n*h*_-c*u*v+a*u*_+c*h*g-a*d*g)+y*(-o*h*g-n*p*v+n*h*x+o*u*v-a*u*x+a*p*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],p=t[6],d=t[7],g=t[8],v=t[9],x=t[10],_=t[11],M=t[12],w=t[13],S=t[14],y=t[15],U=v*S*d-w*x*d+w*p*_-h*S*_-v*p*y+h*x*y,R=M*x*d-g*S*d-M*p*_+u*S*_+g*p*y-u*x*y,b=g*w*d-M*v*d+M*h*_-u*w*_-g*h*y+u*v*y,A=M*v*p-g*w*p-M*h*x+u*w*x+g*h*S-u*v*S,D=n*U+a*R+o*b+c*A;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/D;return t[0]=U*N,t[1]=(w*x*c-v*S*c-w*o*_+a*S*_+v*o*y-a*x*y)*N,t[2]=(h*S*c-w*p*c+w*o*d-a*S*d-h*o*y+a*p*y)*N,t[3]=(v*p*c-h*x*c-v*o*d+a*x*d+h*o*_-a*p*_)*N,t[4]=R*N,t[5]=(g*S*c-M*x*c+M*o*_-n*S*_-g*o*y+n*x*y)*N,t[6]=(M*p*c-u*S*c-M*o*d+n*S*d+u*o*y-n*p*y)*N,t[7]=(u*x*c-g*p*c+g*o*d-n*x*d-u*o*_+n*p*_)*N,t[8]=b*N,t[9]=(M*v*c-g*w*c-M*a*_+n*w*_+g*a*y-n*v*y)*N,t[10]=(u*w*c-M*h*c+M*a*d-n*w*d-u*a*y+n*h*y)*N,t[11]=(g*h*c-u*v*c-g*a*d+n*v*d+u*a*_-n*h*_)*N,t[12]=A*N,t[13]=(g*w*o-M*v*o+M*a*x-n*w*x-g*a*S+n*v*S)*N,t[14]=(M*h*o-u*w*o-M*a*p+n*w*p+u*a*S-n*h*S)*N,t[15]=(u*v*o-g*h*o+g*a*p-n*v*p-u*a*x+n*h*x)*N,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,u=t.x,h=t.y,p=t.z,d=c*u,g=c*h;return this.set(d*u+a,d*h-o*p,d*p+o*h,0,d*h+o*p,g*h+a,g*p-o*u,0,d*p-o*h,g*p+o*u,c*p*p+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,u=n._y,h=n._z,p=n._w,d=c+c,g=u+u,v=h+h,x=c*d,_=c*g,M=c*v,w=u*g,S=u*v,y=h*v,U=p*d,R=p*g,b=p*v,A=a.x,D=a.y,N=a.z;return o[0]=(1-(w+y))*A,o[1]=(_+b)*A,o[2]=(M-R)*A,o[3]=0,o[4]=(_-b)*D,o[5]=(1-(x+y))*D,o[6]=(S+U)*D,o[7]=0,o[8]=(M+R)*N,o[9]=(S-U)*N,o[10]=(1-(x+w))*N,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;let c=Yr.set(o[0],o[1],o[2]).length();const u=Yr.set(o[4],o[5],o[6]).length(),h=Yr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),t.x=o[12],t.y=o[13],t.z=o[14],Oi.copy(this);const d=1/c,g=1/u,v=1/h;return Oi.elements[0]*=d,Oi.elements[1]*=d,Oi.elements[2]*=d,Oi.elements[4]*=g,Oi.elements[5]*=g,Oi.elements[6]*=g,Oi.elements[8]*=v,Oi.elements[9]*=v,Oi.elements[10]*=v,n.setFromRotationMatrix(Oi),a.x=c,a.y=u,a.z=h,this}makePerspective(t,n,a,o,c,u,h=aa,p=!1){const d=this.elements,g=2*c/(n-t),v=2*c/(a-o),x=(n+t)/(n-t),_=(a+o)/(a-o);let M,w;if(p)M=c/(u-c),w=u*c/(u-c);else if(h===aa)M=-(u+c)/(u-c),w=-2*u*c/(u-c);else if(h===Iu)M=-u/(u-c),w=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=g,d[4]=0,d[8]=x,d[12]=0,d[1]=0,d[5]=v,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=w,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,n,a,o,c,u,h=aa,p=!1){const d=this.elements,g=2/(n-t),v=2/(a-o),x=-(n+t)/(n-t),_=-(a+o)/(a-o);let M,w;if(p)M=1/(u-c),w=u/(u-c);else if(h===aa)M=-2/(u-c),w=-(u+c)/(u-c);else if(h===Iu)M=-1/(u-c),w=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=g,d[4]=0,d[8]=0,d[12]=x,d[1]=0,d[5]=v,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=M,d[14]=w,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const Yr=new J,Oi=new Ye,Cb=new J(0,0,0),Db=new J(1,1,1),os=new J,cu=new J,fi=new J,A_=new Ye,w_=new ir;class Vi{constructor(t=0,n=0,a=0,o=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],h=o[8],p=o[1],d=o[5],g=o[9],v=o[2],x=o[6],_=o[10];switch(n){case"XYZ":this._y=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,_),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(x,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(p,d)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Ee(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,d),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,d),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return A_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A_,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return w_.setFromEuler(this),this.setFromQuaternion(w_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class Z1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ub=0;const R_=new J,jr=new ir,Ea=new Ye,uu=new J,Sl=new J,Nb=new J,Lb=new ir,C_=new J(1,0,0),D_=new J(0,1,0),U_=new J(0,0,1),N_={type:"added"},Ob={type:"removed"},Zr={type:"childadded",child:null},Sd={type:"childremoved",child:null};class Ke extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new J,n=new Vi,a=new ir,o=new J(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ge}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Z1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return jr.setFromAxisAngle(t,n),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,n){return jr.setFromAxisAngle(t,n),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(C_,t)}rotateY(t){return this.rotateOnAxis(D_,t)}rotateZ(t){return this.rotateOnAxis(U_,t)}translateOnAxis(t,n){return R_.copy(t).applyQuaternion(this.quaternion),this.position.add(R_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(C_,t)}translateY(t){return this.translateOnAxis(D_,t)}translateZ(t){return this.translateOnAxis(U_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?uu.copy(t):uu.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(Sl,uu,this.up):Ea.lookAt(uu,Sl,this.up),this.quaternion.setFromRotationMatrix(Ea),o&&(Ea.extractRotation(o.matrixWorld),jr.setFromRotationMatrix(Ea),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(N_),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Ob),Sd.child=t,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ea.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ea),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(N_),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,t,Nb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,Lb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let d=0,g=p.length;d<g;d++){const v=p[d];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,d=this.material.length;p<d;p++)h.push(c(t.materials,this.material[p]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];o.animations.push(c(t.animations,p))}}if(n){const h=u(t.geometries),p=u(t.materials),d=u(t.textures),g=u(t.images),v=u(t.shapes),x=u(t.skeletons),_=u(t.animations),M=u(t.nodes);h.length>0&&(a.geometries=h),p.length>0&&(a.materials=p),d.length>0&&(a.textures=d),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),x.length>0&&(a.skeletons=x),_.length>0&&(a.animations=_),M.length>0&&(a.nodes=M)}return a.object=o,a;function u(h){const p=[];for(const d in h){const g=h[d];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}Ke.DEFAULT_UP=new J(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pi=new J,Ta=new J,Md=new J,Aa=new J,Kr=new J,Qr=new J,L_=new J,bd=new J,Ed=new J,Td=new J,Ad=new ln,wd=new ln,Rd=new ln;class Fi{constructor(t=new J,n=new J,a=new J){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),Pi.subVectors(t,n),o.cross(Pi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){Pi.subVectors(o,n),Ta.subVectors(a,n),Md.subVectors(t,n);const u=Pi.dot(Pi),h=Pi.dot(Ta),p=Pi.dot(Md),d=Ta.dot(Ta),g=Ta.dot(Md),v=u*d-h*h;if(v===0)return c.set(0,0,0),null;const x=1/v,_=(d*p-h*g)*x,M=(u*g-h*p)*x;return c.set(1-_-M,M,_)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,Aa)===null?!1:Aa.x>=0&&Aa.y>=0&&Aa.x+Aa.y<=1}static getInterpolation(t,n,a,o,c,u,h,p){return this.getBarycoord(t,n,a,o,Aa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Aa.x),p.addScaledVector(u,Aa.y),p.addScaledVector(h,Aa.z),p)}static getInterpolatedAttribute(t,n,a,o,c,u){return Ad.setScalar(0),wd.setScalar(0),Rd.setScalar(0),Ad.fromBufferAttribute(t,n),wd.fromBufferAttribute(t,a),Rd.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(Ad,c.x),u.addScaledVector(wd,c.y),u.addScaledVector(Rd,c.z),u}static isFrontFacing(t,n,a,o){return Pi.subVectors(a,n),Ta.subVectors(t,n),Pi.cross(Ta).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),Ta.subVectors(this.a,this.b),Pi.cross(Ta).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Fi.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return Fi.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return Fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let u,h;Kr.subVectors(o,a),Qr.subVectors(c,a),bd.subVectors(t,a);const p=Kr.dot(bd),d=Qr.dot(bd);if(p<=0&&d<=0)return n.copy(a);Ed.subVectors(t,o);const g=Kr.dot(Ed),v=Qr.dot(Ed);if(g>=0&&v<=g)return n.copy(o);const x=p*v-g*d;if(x<=0&&p>=0&&g<=0)return u=p/(p-g),n.copy(a).addScaledVector(Kr,u);Td.subVectors(t,c);const _=Kr.dot(Td),M=Qr.dot(Td);if(M>=0&&_<=M)return n.copy(c);const w=_*d-p*M;if(w<=0&&d>=0&&M<=0)return h=d/(d-M),n.copy(a).addScaledVector(Qr,h);const S=g*M-_*v;if(S<=0&&v-g>=0&&_-M>=0)return L_.subVectors(c,o),h=(v-g)/(v-g+(_-M)),n.copy(o).addScaledVector(L_,h);const y=1/(S+w+x);return u=w*y,h=x*y,n.copy(a).addScaledVector(Kr,u).addScaledVector(Qr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const K1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},fu={h:0,s:0,l:0};function Cd(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}class kt{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Pe.workingColorSpace){return this.r=t,this.g=n,this.b=a,Pe.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Pe.workingColorSpace){if(t=mm(t,1),n=Ee(n,0,1),a=Ee(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=Cd(u,c,t+1/3),this.g=Cd(u,c,t),this.b=Cd(u,c,t-1/3)}return Pe.colorSpaceToWorking(this,o),this}setStyle(t,n=Ti){function a(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ti){const a=K1[t.toLowerCase()];return a!==void 0?this.setHex(a,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ti){return Pe.workingToColorSpace(Gn.copy(this),t),Math.round(Ee(Gn.r*255,0,255))*65536+Math.round(Ee(Gn.g*255,0,255))*256+Math.round(Ee(Gn.b*255,0,255))}getHexString(t=Ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Pe.workingColorSpace){Pe.workingToColorSpace(Gn.copy(this),n);const a=Gn.r,o=Gn.g,c=Gn.b,u=Math.max(a,o,c),h=Math.min(a,o,c);let p,d;const g=(h+u)/2;if(h===u)p=0,d=0;else{const v=u-h;switch(d=g<=.5?v/(u+h):v/(2-u-h),u){case a:p=(o-c)/v+(o<c?6:0);break;case o:p=(c-a)/v+2;break;case c:p=(a-o)/v+4;break}p/=6}return t.h=p,t.s=d,t.l=g,t}getRGB(t,n=Pe.workingColorSpace){return Pe.workingToColorSpace(Gn.copy(this),n),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Ti){Pe.workingToColorSpace(Gn.copy(this),t);const n=Gn.r,a=Gn.g,o=Gn.b;return t!==Ti?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+n,ls.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(ls),t.getHSL(fu);const a=Ll(ls.h,fu.h,n),o=Ll(ls.s,fu.s,n),c=Ll(ls.l,fu.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new kt;kt.NAMES=K1;let Pb=0;class sr extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=lo,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cp,this.blendDst=up,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=__,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(a.blending=this.blending),this.side!==gs&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==cp&&(a.blendSrc=this.blendSrc),this.blendDst!==up&&(a.blendDst=this.blendDst),this.blendEquation!==Ws&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==ho&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==__&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const h in c){const p=c[h];delete p.metadata,u.push(p)}return u}if(n){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Q1 extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mn=new J,hu=new ie;let zb=0;class mi{constructor(t,n,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zb++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=x_,this.updateRanges=[],this.gpuType=ia,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)hu.fromBufferAttribute(this,n),hu.applyMatrix3(t),this.setXY(n,hu.x,hu.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=so(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Yn(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=so(n,this.array)),n}setX(t,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=so(n,this.array)),n}setY(t,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=so(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=so(n,this.array)),n}setW(t,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=Yn(n,this.array),a=Yn(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=Yn(n,this.array),a=Yn(a,this.array),o=Yn(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=Yn(n,this.array),a=Yn(a,this.array),o=Yn(o,this.array),c=Yn(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==x_&&(t.usage=this.usage),t}}class J1 extends mi{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class $1 extends mi{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class Ce extends mi{constructor(t,n,a){super(new Float32Array(t),n,a)}}let Bb=0;const bi=new Ye,Dd=new Ke,Jr=new J,hi=new vs,Ml=new vs,wn=new J;class Mn extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(q1(t)?$1:J1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new ge().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,n,a){return bi.makeTranslation(t,n,a),this.applyMatrix4(bi),this}scale(t,n,a){return bi.makeScale(t,n,a),this.applyMatrix4(bi),this}lookAt(t){return Dd.lookAt(t),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ce(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];hi.setFromBufferAttribute(c),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){const a=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),n)for(let c=0,u=n.length;c<u;c++){const h=n[c];Ml.setFromBufferAttribute(h),this.morphTargetsRelative?(wn.addVectors(hi.min,Ml.min),hi.expandByPoint(wn),wn.addVectors(hi.max,Ml.max),hi.expandByPoint(wn)):(hi.expandByPoint(Ml.min),hi.expandByPoint(Ml.max))}hi.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)wn.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(wn));if(n)for(let c=0,u=n.length;c<u;c++){const h=n[c],p=this.morphTargetsRelative;for(let d=0,g=h.count;d<g;d++)wn.fromBufferAttribute(h,d),p&&(Jr.fromBufferAttribute(t,d),wn.add(Jr)),o=Math.max(o,a.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mi(new Float32Array(4*a.count),4));const u=this.getAttribute("tangent"),h=[],p=[];for(let P=0;P<a.count;P++)h[P]=new J,p[P]=new J;const d=new J,g=new J,v=new J,x=new ie,_=new ie,M=new ie,w=new J,S=new J;function y(P,T,C){d.fromBufferAttribute(a,P),g.fromBufferAttribute(a,T),v.fromBufferAttribute(a,C),x.fromBufferAttribute(c,P),_.fromBufferAttribute(c,T),M.fromBufferAttribute(c,C),g.sub(d),v.sub(d),_.sub(x),M.sub(x);const F=1/(_.x*M.y-M.x*_.y);isFinite(F)&&(w.copy(g).multiplyScalar(M.y).addScaledVector(v,-_.y).multiplyScalar(F),S.copy(v).multiplyScalar(_.x).addScaledVector(g,-M.x).multiplyScalar(F),h[P].add(w),h[T].add(w),h[C].add(w),p[P].add(S),p[T].add(S),p[C].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let P=0,T=U.length;P<T;++P){const C=U[P],F=C.start,V=C.count;for(let W=F,K=F+V;W<K;W+=3)y(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const R=new J,b=new J,A=new J,D=new J;function N(P){A.fromBufferAttribute(o,P),D.copy(A);const T=h[P];R.copy(T),R.sub(A.multiplyScalar(A.dot(T))).normalize(),b.crossVectors(D,T);const F=b.dot(p[P])<0?-1:1;u.setXYZW(P,R.x,R.y,R.z,F)}for(let P=0,T=U.length;P<T;++P){const C=U[P],F=C.start,V=C.count;for(let W=F,K=F+V;W<K;W+=3)N(t.getX(W+0)),N(t.getX(W+1)),N(t.getX(W+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new mi(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let x=0,_=a.count;x<_;x++)a.setXYZ(x,0,0,0);const o=new J,c=new J,u=new J,h=new J,p=new J,d=new J,g=new J,v=new J;if(t)for(let x=0,_=t.count;x<_;x+=3){const M=t.getX(x+0),w=t.getX(x+1),S=t.getX(x+2);o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),h.fromBufferAttribute(a,M),p.fromBufferAttribute(a,w),d.fromBufferAttribute(a,S),h.add(g),p.add(g),d.add(g),a.setXYZ(M,h.x,h.y,h.z),a.setXYZ(w,p.x,p.y,p.z),a.setXYZ(S,d.x,d.y,d.z)}else for(let x=0,_=n.count;x<_;x+=3)o.fromBufferAttribute(n,x+0),c.fromBufferAttribute(n,x+1),u.fromBufferAttribute(n,x+2),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),a.setXYZ(x+0,g.x,g.y,g.z),a.setXYZ(x+1,g.x,g.y,g.z),a.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)wn.fromBufferAttribute(t,n),wn.normalize(),t.setXYZ(n,wn.x,wn.y,wn.z)}toNonIndexed(){function t(h,p){const d=h.array,g=h.itemSize,v=h.normalized,x=new d.constructor(p.length*g);let _=0,M=0;for(let w=0,S=p.length;w<S;w++){h.isInterleavedBufferAttribute?_=p[w]*h.data.stride+h.offset:_=p[w]*g;for(let y=0;y<g;y++)x[M++]=d[_++]}return new mi(x,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Mn,a=this.index.array,o=this.attributes;for(const h in o){const p=o[h],d=t(p,a);n.setAttribute(h,d)}const c=this.morphAttributes;for(const h in c){const p=[],d=c[h];for(let g=0,v=d.length;g<v;g++){const x=d[g],_=t(x,a);p.push(_)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,p=u.length;h<p;h++){const d=u[h];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const d in p)p[d]!==void 0&&(t[d]=p[d]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const d=a[p];t.data.attributes[p]=d.toJSON(t.data)}const o={};let c=!1;for(const p in this.morphAttributes){const d=this.morphAttributes[p],g=[];for(let v=0,x=d.length;v<x;v++){const _=d[v];g.push(_.toJSON(t.data))}g.length>0&&(o[p]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const d in o){const g=o[d];this.setAttribute(d,g.clone(n))}const c=t.morphAttributes;for(const d in c){const g=[],v=c[d];for(let x=0,_=v.length;x<_;x++)g.push(v[x].clone(n));this.morphAttributes[d]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let d=0,g=u.length;d<g;d++){const v=u[d];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const O_=new Ye,Is=new j1,du=new So,P_=new J,pu=new J,mu=new J,gu=new J,Ud=new J,vu=new J,z_=new J,_u=new J;class ve extends Ke{constructor(t=new Mn,n=new Q1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){vu.set(0,0,0);for(let p=0,d=c.length;p<d;p++){const g=h[p],v=c[p];g!==0&&(Ud.fromBufferAttribute(v,t),u?vu.addScaledVector(Ud,g):vu.addScaledVector(Ud.sub(n),g))}n.add(vu)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),du.copy(a.boundingSphere),du.applyMatrix4(c),Is.copy(t.ray).recast(t.near),!(du.containsPoint(Is.origin)===!1&&(Is.intersectSphere(du,P_)===null||Is.origin.distanceToSquared(P_)>(t.far-t.near)**2))&&(O_.copy(c).invert(),Is.copy(t.ray).applyMatrix4(O_),!(a.boundingBox!==null&&Is.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,Is)))}_computeIntersections(t,n,a){let o;const c=this.geometry,u=this.material,h=c.index,p=c.attributes.position,d=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,x=c.groups,_=c.drawRange;if(h!==null)if(Array.isArray(u))for(let M=0,w=x.length;M<w;M++){const S=x[M],y=u[S.materialIndex],U=Math.max(S.start,_.start),R=Math.min(h.count,Math.min(S.start+S.count,_.start+_.count));for(let b=U,A=R;b<A;b+=3){const D=h.getX(b),N=h.getX(b+1),P=h.getX(b+2);o=xu(this,y,t,a,d,g,v,D,N,P),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const M=Math.max(0,_.start),w=Math.min(h.count,_.start+_.count);for(let S=M,y=w;S<y;S+=3){const U=h.getX(S),R=h.getX(S+1),b=h.getX(S+2);o=xu(this,u,t,a,d,g,v,U,R,b),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(u))for(let M=0,w=x.length;M<w;M++){const S=x[M],y=u[S.materialIndex],U=Math.max(S.start,_.start),R=Math.min(p.count,Math.min(S.start+S.count,_.start+_.count));for(let b=U,A=R;b<A;b+=3){const D=b,N=b+1,P=b+2;o=xu(this,y,t,a,d,g,v,D,N,P),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const M=Math.max(0,_.start),w=Math.min(p.count,_.start+_.count);for(let S=M,y=w;S<y;S+=3){const U=S,R=S+1,b=S+2;o=xu(this,u,t,a,d,g,v,U,R,b),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function Ib(s,t,n,a,o,c,u,h){let p;if(t.side===ii?p=a.intersectTriangle(u,c,o,!0,h):p=a.intersectTriangle(o,c,u,t.side===gs,h),p===null)return null;_u.copy(h),_u.applyMatrix4(s.matrixWorld);const d=n.ray.origin.distanceTo(_u);return d<n.near||d>n.far?null:{distance:d,point:_u.clone(),object:s}}function xu(s,t,n,a,o,c,u,h,p,d){s.getVertexPosition(h,pu),s.getVertexPosition(p,mu),s.getVertexPosition(d,gu);const g=Ib(s,t,n,a,pu,mu,gu,z_);if(g){const v=new J;Fi.getBarycoord(z_,pu,mu,gu,v),o&&(g.uv=Fi.getInterpolatedAttribute(o,h,p,d,v,new ie)),c&&(g.uv1=Fi.getInterpolatedAttribute(c,h,p,d,v,new ie)),u&&(g.normal=Fi.getInterpolatedAttribute(u,h,p,d,v,new J),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const x={a:h,b:p,c:d,normal:new J,materialIndex:0};Fi.getNormal(pu,mu,gu,x.normal),g.face=x,g.barycoord=v}return g}class ql extends Mn{constructor(t=1,n=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const h=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const p=[],d=[],g=[],v=[];let x=0,_=0;M("z","y","x",-1,-1,a,n,t,u,c,0),M("z","y","x",1,-1,a,n,-t,u,c,1),M("x","z","y",1,1,t,a,n,o,u,2),M("x","z","y",1,-1,t,a,-n,o,u,3),M("x","y","z",1,-1,t,n,a,o,c,4),M("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(p),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(v,2));function M(w,S,y,U,R,b,A,D,N,P,T){const C=b/N,F=A/P,V=b/2,W=A/2,K=D/2,Z=N+1,B=P+1;let G=0,X=0;const tt=new J;for(let O=0;O<B;O++){const q=O*F-W;for(let nt=0;nt<Z;nt++){const at=nt*C-V;tt[w]=at*U,tt[S]=q*R,tt[y]=K,d.push(tt.x,tt.y,tt.z),tt[w]=0,tt[S]=0,tt[y]=D>0?1:-1,g.push(tt.x,tt.y,tt.z),v.push(nt/N),v.push(1-O/P),G+=1}}for(let O=0;O<P;O++)for(let q=0;q<N;q++){const nt=x+q+Z*O,at=x+q+Z*(O+1),_t=x+(q+1)+Z*(O+1),yt=x+(q+1)+Z*O;p.push(nt,at,yt),p.push(at,_t,yt),X+=6}h.addGroup(_,X,T),_+=X,x+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vo(s){const t={};for(const n in s){t[n]={};for(const a in s[n]){const o=s[n][a];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone():Array.isArray(o)?t[n][a]=o.slice():t[n][a]=o}}return t}function jn(s){const t={};for(let n=0;n<s.length;n++){const a=vo(s[n]);for(const o in a)t[o]=a[o]}return t}function Fb(s){const t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function tx(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}const ex={clone:vo,merge:jn};var Hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ua extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hb,this.fragmentShader=Gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=Fb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class nx extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=aa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new J,B_=new ie,I_=new ie;class Bi extends nx{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,n){return this.getViewBounds(t,B_,I_),n.subVectors(I_,B_)}setViewOffset(t,n,a,o,c,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Nl*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,d=u.fullHeight;c+=u.offsetX*o/p,n-=u.offsetY*a/d,o*=u.width/p,a*=u.height/d}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const $r=-90,to=1;class Vb extends Ke{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Bi($r,to,t,n);o.layers=this.layers,this.add(o);const c=new Bi($r,to,t,n);c.layers=this.layers,this.add(c);const u=new Bi($r,to,t,n);u.layers=this.layers,this.add(u);const h=new Bi($r,to,t,n);h.layers=this.layers,this.add(h);const p=new Bi($r,to,t,n);p.layers=this.layers,this.add(p);const d=new Bi($r,to,t,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,u,h,p]=n;for(const d of n)this.remove(d);if(t===aa)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Iu)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of n)this.add(d),d.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,h,p,d,g]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;const w=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,o),t.render(n,c),t.setRenderTarget(a,1,o),t.render(n,u),t.setRenderTarget(a,2,o),t.render(n,h),t.setRenderTarget(a,3,o),t.render(n,p),t.setRenderTarget(a,4,o),t.render(n,d),a.texture.generateMipmaps=w,t.setRenderTarget(a,5,o),t.render(n,g),t.setRenderTarget(v,x,_),t.xr.enabled=M,a.texture.needsPMREMUpdate=!0}}class ix extends kn{constructor(t=[],n=po,a,o,c,u,h,p,d,g){super(t,n,a,o,c,u,h,p,d,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kb extends ar{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new ix(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ql(5,5,5),c=new Ua({name:"CubemapFromEquirect",uniforms:vo(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ii,blending:ds});c.uniforms.tEquirect.value=n;const u=new ve(o,c),h=n.minFilter;return n.minFilter===Qs&&(n.minFilter=na),new Vb(1,10,this).update(t,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(c)}}class nn extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xb={type:"move"};class Nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,u=null;const h=this._targetRay,p=this._grip,d=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(d&&t.hand){u=!0;for(const w of t.hand.values()){const S=n.getJointPose(w,a),y=this._getHandJoint(d,w);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],x=g.position.distanceTo(v.position),_=.02,M=.005;d.inputState.pinching&&x>_+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&x<=_-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Xb)))}return h!==null&&(h.visible=o!==null),p!==null&&(p.visible=c!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new nn;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}class Wb extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class qb extends kn{constructor(t=null,n=1,a=1,o,c,u,h,p,d=pi,g=pi,v,x){super(null,u,h,p,d,g,o,c,v,x),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class F_ extends mi{constructor(t,n,a,o=1){super(t,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const eo=new Ye,H_=new Ye,yu=[],G_=new vs,Yb=new Ye,bl=new ve,El=new So;class Gi extends ve{constructor(t,n,a){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new F_(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<a;o++)this.setMatrixAt(o,Yb)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,eo),G_.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(G_)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new So),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,eo),El.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(El)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const a=n.morphTargetInfluences,o=this.morphTexture.source.data.data,c=a.length+1,u=t*c+1;for(let h=0;h<a.length;h++)a[h]=o[u+h]}raycast(t,n){const a=this.matrixWorld,o=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(a),t.ray.intersectsSphere(El)!==!1))for(let c=0;c<o;c++){this.getMatrixAt(c,eo),H_.multiplyMatrices(a,eo),bl.matrixWorld=H_,bl.raycast(t,yu);for(let u=0,h=yu.length;u<h;u++){const p=yu[u];p.instanceId=c,p.object=this,n.push(p)}yu.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new F_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){const a=n.morphTargetInfluences,o=a.length+1;this.morphTexture===null&&(this.morphTexture=new qb(new Float32Array(o*this.count),o,this.count,um,ia));const c=this.morphTexture.source.data.data;let u=0;for(let d=0;d<a.length;d++)u+=a[d];const h=this.geometry.morphTargetsRelative?1:1-u,p=o*t;c[p]=h,c.set(a,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ld=new J,jb=new J,Zb=new ge;class ks{constructor(t=new J(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Ld.subVectors(a,n).cross(jb.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const a=t.delta(Ld),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||Zb.getNormalMatrix(t),o=this.coplanarPoint(Ld).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new So,Kb=new ie(.5,.5),Su=new J;class vm{constructor(t=new ks,n=new ks,a=new ks,o=new ks,c=new ks,u=new ks){this.planes=[t,n,a,o,c,u]}set(t,n,a,o,c,u){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(a),h[3].copy(o),h[4].copy(c),h[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=aa,a=!1){const o=this.planes,c=t.elements,u=c[0],h=c[1],p=c[2],d=c[3],g=c[4],v=c[5],x=c[6],_=c[7],M=c[8],w=c[9],S=c[10],y=c[11],U=c[12],R=c[13],b=c[14],A=c[15];if(o[0].setComponents(d-u,_-g,y-M,A-U).normalize(),o[1].setComponents(d+u,_+g,y+M,A+U).normalize(),o[2].setComponents(d+h,_+v,y+w,A+R).normalize(),o[3].setComponents(d-h,_-v,y-w,A-R).normalize(),a)o[4].setComponents(p,x,S,b).normalize(),o[5].setComponents(d-p,_-x,y-S,A-b).normalize();else if(o[4].setComponents(d-p,_-x,y-S,A-b).normalize(),n===aa)o[5].setComponents(d+p,_+x,y+S,A+b).normalize();else if(n===Iu)o[5].setComponents(p,x,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);const n=Kb.distanceTo(t.center);return Fs.radius=.7071067811865476+n,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(Su.x=o.normal.x>0?t.max.x:t.min.x,Su.y=o.normal.y>0?t.max.y:t.min.y,Su.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(Su)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ax extends sr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const V_=new Ye,Kp=new j1,Mu=new So,bu=new J;class Qb extends Ke{constructor(t=new Mn,n=new ax){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),Mu.copy(a.boundingSphere),Mu.applyMatrix4(o),Mu.radius+=c,t.ray.intersectsSphere(Mu)===!1)return;V_.copy(o).invert(),Kp.copy(t.ray).applyMatrix4(V_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,d=a.index,v=a.attributes.position;if(d!==null){const x=Math.max(0,u.start),_=Math.min(d.count,u.start+u.count);for(let M=x,w=_;M<w;M++){const S=d.getX(M);bu.fromBufferAttribute(v,S),k_(bu,S,p,o,t,n,this)}}else{const x=Math.max(0,u.start),_=Math.min(v.count,u.start+u.count);for(let M=x,w=_;M<w;M++)bu.fromBufferAttribute(v,M),k_(bu,M,p,o,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function k_(s,t,n,a,o,c,u){const h=Kp.distanceSqToPoint(s);if(h<n){const p=new J;Kp.closestPointToPoint(s,p),p.applyMatrix4(a);const d=o.ray.origin.distanceTo(p);if(d<o.near||d>o.far)return;c.push({distance:d,distanceToRay:Math.sqrt(h),point:p,index:t,face:null,faceIndex:null,barycoord:null,object:u})}}class sx extends kn{constructor(t,n,a,o,c,u,h,p,d){super(t,n,a,o,c,u,h,p,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rx extends kn{constructor(t,n,a=nr,o,c,u,h=pi,p=pi,d,g=Fl,v=1){if(g!==Fl&&g!==Hl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:n,depth:v};super(x,o,c,u,h,p,g,a,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class ox extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _m extends Mn{constructor(t=1,n=1,a=1,o=32,c=1,u=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:h,thetaLength:p};const d=this;o=Math.floor(o),c=Math.floor(c);const g=[],v=[],x=[],_=[];let M=0;const w=[],S=a/2;let y=0;U(),u===!1&&(t>0&&R(!0),n>0&&R(!1)),this.setIndex(g),this.setAttribute("position",new Ce(v,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(_,2));function U(){const b=new J,A=new J;let D=0;const N=(n-t)/a;for(let P=0;P<=c;P++){const T=[],C=P/c,F=C*(n-t)+t;for(let V=0;V<=o;V++){const W=V/o,K=W*p+h,Z=Math.sin(K),B=Math.cos(K);A.x=F*Z,A.y=-C*a+S,A.z=F*B,v.push(A.x,A.y,A.z),b.set(Z,N,B).normalize(),x.push(b.x,b.y,b.z),_.push(W,1-C),T.push(M++)}w.push(T)}for(let P=0;P<o;P++)for(let T=0;T<c;T++){const C=w[T][P],F=w[T+1][P],V=w[T+1][P+1],W=w[T][P+1];(t>0||T!==0)&&(g.push(C,F,W),D+=3),(n>0||T!==c-1)&&(g.push(F,V,W),D+=3)}d.addGroup(y,D,0),y+=D}function R(b){const A=M,D=new ie,N=new J;let P=0;const T=b===!0?t:n,C=b===!0?1:-1;for(let V=1;V<=o;V++)v.push(0,S*C,0),x.push(0,C,0),_.push(.5,.5),M++;const F=M;for(let V=0;V<=o;V++){const K=V/o*p+h,Z=Math.cos(K),B=Math.sin(K);N.x=T*B,N.y=S*C,N.z=T*Z,v.push(N.x,N.y,N.z),x.push(0,C,0),D.x=Z*.5+.5,D.y=B*.5*C+.5,_.push(D.x,D.y),M++}for(let V=0;V<o;V++){const W=A+V,K=F+V;b===!0?g.push(K,K+1,W):g.push(K+1,K,W),P+=3}d.addGroup(y,P,b===!0?1:2),y+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _m(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xm extends Mn{constructor(t=[],n=[],a=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:a,detail:o};const c=[],u=[];h(o),d(a),g(),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(c.slice(),3)),this.setAttribute("uv",new Ce(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function h(U){const R=new J,b=new J,A=new J;for(let D=0;D<n.length;D+=3)_(n[D+0],R),_(n[D+1],b),_(n[D+2],A),p(R,b,A,U)}function p(U,R,b,A){const D=A+1,N=[];for(let P=0;P<=D;P++){N[P]=[];const T=U.clone().lerp(b,P/D),C=R.clone().lerp(b,P/D),F=D-P;for(let V=0;V<=F;V++)V===0&&P===D?N[P][V]=T:N[P][V]=T.clone().lerp(C,V/F)}for(let P=0;P<D;P++)for(let T=0;T<2*(D-P)-1;T++){const C=Math.floor(T/2);T%2===0?(x(N[P][C+1]),x(N[P+1][C]),x(N[P][C])):(x(N[P][C+1]),x(N[P+1][C+1]),x(N[P+1][C]))}}function d(U){const R=new J;for(let b=0;b<c.length;b+=3)R.x=c[b+0],R.y=c[b+1],R.z=c[b+2],R.normalize().multiplyScalar(U),c[b+0]=R.x,c[b+1]=R.y,c[b+2]=R.z}function g(){const U=new J;for(let R=0;R<c.length;R+=3){U.x=c[R+0],U.y=c[R+1],U.z=c[R+2];const b=S(U)/2/Math.PI+.5,A=y(U)/Math.PI+.5;u.push(b,1-A)}M(),v()}function v(){for(let U=0;U<u.length;U+=6){const R=u[U+0],b=u[U+2],A=u[U+4],D=Math.max(R,b,A),N=Math.min(R,b,A);D>.9&&N<.1&&(R<.2&&(u[U+0]+=1),b<.2&&(u[U+2]+=1),A<.2&&(u[U+4]+=1))}}function x(U){c.push(U.x,U.y,U.z)}function _(U,R){const b=U*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function M(){const U=new J,R=new J,b=new J,A=new J,D=new ie,N=new ie,P=new ie;for(let T=0,C=0;T<c.length;T+=9,C+=6){U.set(c[T+0],c[T+1],c[T+2]),R.set(c[T+3],c[T+4],c[T+5]),b.set(c[T+6],c[T+7],c[T+8]),D.set(u[C+0],u[C+1]),N.set(u[C+2],u[C+3]),P.set(u[C+4],u[C+5]),A.copy(U).add(R).add(b).divideScalar(3);const F=S(A);w(D,C+0,U,F),w(N,C+2,R,F),w(P,C+4,b,F)}}function w(U,R,b,A){A<0&&U.x===1&&(u[R]=U.x-1),b.x===0&&b.z===0&&(u[R]=A/2/Math.PI+.5)}function S(U){return Math.atan2(U.z,-U.x)}function y(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xm(t.vertices,t.indices,t.radius,t.details)}}class Na{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const c=a.length;let u;n?u=n:u=t*a[c-1];let h=0,p=c-1,d;for(;h<=p;)if(o=Math.floor(h+(p-h)/2),d=a[o]-u,d<0)h=o+1;else if(d>0)p=o-1;else{p=o;break}if(o=p,a[o]===u)return o/(c-1);const g=a[o],x=a[o+1]-g,_=(u-g)/x;return(o+_)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),h=this.getPoint(c),p=n||(u.isVector2?new ie:new J);return p.copy(h).sub(u).normalize(),p}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new J,o=[],c=[],u=[],h=new J,p=new Ye;for(let _=0;_<=t;_++){const M=_/t;o[_]=this.getTangentAt(M,new J)}c[0]=new J,u[0]=new J;let d=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),x=Math.abs(o[0].z);g<=d&&(d=g,a.set(1,0,0)),v<=d&&(d=v,a.set(0,1,0)),x<=d&&a.set(0,0,1),h.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],h),u[0].crossVectors(o[0],c[0]);for(let _=1;_<=t;_++){if(c[_]=c[_-1].clone(),u[_]=u[_-1].clone(),h.crossVectors(o[_-1],o[_]),h.length()>Number.EPSILON){h.normalize();const M=Math.acos(Ee(o[_-1].dot(o[_]),-1,1));c[_].applyMatrix4(p.makeRotationAxis(h,M))}u[_].crossVectors(o[_],c[_])}if(n===!0){let _=Math.acos(Ee(c[0].dot(c[t]),-1,1));_/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(_=-_);for(let M=1;M<=t;M++)c[M].applyMatrix4(p.makeRotationAxis(o[M],_*M)),u[M].crossVectors(o[M],c[M])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lx extends Na{constructor(t=0,n=0,a=1,o=1,c=0,u=Math.PI*2,h=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=u,this.aClockwise=h,this.aRotation=p}getPoint(t,n=new ie){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const u=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(u?c=0:c=o),this.aClockwise===!0&&!u&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),x=p-this.aX,_=d-this.aY;p=x*g-_*v+this.aX,d=x*v+_*g+this.aY}return a.set(p,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jb extends lx{constructor(t,n,a,o,c,u){super(t,n,a,a,o,c,u),this.isArcCurve=!0,this.type="ArcCurve"}}function ym(){let s=0,t=0,n=0,a=0;function o(c,u,h,p){s=c,t=h,n=-3*c+3*u-2*h-p,a=2*c-2*u+h+p}return{initCatmullRom:function(c,u,h,p,d){o(u,h,d*(h-c),d*(p-u))},initNonuniformCatmullRom:function(c,u,h,p,d,g,v){let x=(u-c)/d-(h-c)/(d+g)+(h-u)/g,_=(h-u)/g-(p-u)/(g+v)+(p-h)/v;x*=g,_*=g,o(u,h,x,_)},calc:function(c){const u=c*c,h=u*c;return s+t*c+n*u+a*h}}}const Eu=new J,Od=new ym,Pd=new ym,zd=new ym;class ms extends Na{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new J){const a=n,o=this.points,c=o.length,u=(c-(this.closed?0:1))*t;let h=Math.floor(u),p=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:p===0&&h===c-1&&(h=c-2,p=1);let d,g;this.closed||h>0?d=o[(h-1)%c]:(Eu.subVectors(o[0],o[1]).add(o[0]),d=Eu);const v=o[h%c],x=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(Eu.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){const _=this.curveType==="chordal"?.5:.25;let M=Math.pow(d.distanceToSquared(v),_),w=Math.pow(v.distanceToSquared(x),_),S=Math.pow(x.distanceToSquared(g),_);w<1e-4&&(w=1),M<1e-4&&(M=w),S<1e-4&&(S=w),Od.initNonuniformCatmullRom(d.x,v.x,x.x,g.x,M,w,S),Pd.initNonuniformCatmullRom(d.y,v.y,x.y,g.y,M,w,S),zd.initNonuniformCatmullRom(d.z,v.z,x.z,g.z,M,w,S)}else this.curveType==="catmullrom"&&(Od.initCatmullRom(d.x,v.x,x.x,g.x,this.tension),Pd.initCatmullRom(d.y,v.y,x.y,g.y,this.tension),zd.initCatmullRom(d.z,v.z,x.z,g.z,this.tension));return a.set(Od.calc(p),Pd.calc(p),zd.calc(p)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new J().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function X_(s,t,n,a,o){const c=(a-t)*.5,u=(o-n)*.5,h=s*s,p=s*h;return(2*n-2*a+c+u)*p+(-3*n+3*a-2*c-u)*h+c*s+n}function $b(s,t){const n=1-s;return n*n*t}function tE(s,t){return 2*(1-s)*s*t}function eE(s,t){return s*s*t}function Ol(s,t,n,a){return $b(s,t)+tE(s,n)+eE(s,a)}function nE(s,t){const n=1-s;return n*n*n*t}function iE(s,t){const n=1-s;return 3*n*n*s*t}function aE(s,t){return 3*(1-s)*s*s*t}function sE(s,t){return s*s*s*t}function Pl(s,t,n,a,o){return nE(s,t)+iE(s,n)+aE(s,a)+sE(s,o)}class rE extends Na{constructor(t=new ie,n=new ie,a=new ie,o=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new ie){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(Pl(t,o.x,c.x,u.x,h.x),Pl(t,o.y,c.y,u.y,h.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kl extends Na{constructor(t=new J,n=new J,a=new J,o=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new J){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(Pl(t,o.x,c.x,u.x,h.x),Pl(t,o.y,c.y,u.y,h.y),Pl(t,o.z,c.z,u.z,h.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oE extends Na{constructor(t=new ie,n=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new ie){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new ie){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cx extends Na{constructor(t=new J,n=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new J){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new J){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lE extends Na{constructor(t=new ie,n=new ie,a=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new ie){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(Ol(t,o.x,c.x,u.x),Ol(t,o.y,c.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sm extends Na{constructor(t=new J,n=new J,a=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new J){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(Ol(t,o.x,c.x,u.x),Ol(t,o.y,c.y,u.y),Ol(t,o.z,c.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cE extends Na{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new ie){const a=n,o=this.points,c=(o.length-1)*t,u=Math.floor(c),h=c-u,p=o[u===0?u:u-1],d=o[u],g=o[u>o.length-2?o.length-1:u+1],v=o[u>o.length-3?o.length-1:u+2];return a.set(X_(h,p.x,d.x,g.x,v.x),X_(h,p.y,d.y,g.y,v.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new ie().fromArray(o))}return this}}var uE=Object.freeze({__proto__:null,ArcCurve:Jb,CatmullRomCurve3:ms,CubicBezierCurve:rE,CubicBezierCurve3:kl,EllipseCurve:lx,LineCurve:oE,LineCurve3:cx,QuadraticBezierCurve:lE,QuadraticBezierCurve3:Sm,SplineCurve:cE});class Hu extends xm{constructor(t=1,n=0){const a=(1+Math.sqrt(5))/2,o=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,c,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Hu(t.radius,t.detail)}}class La extends Mn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,u=n/2,h=Math.floor(a),p=Math.floor(o),d=h+1,g=p+1,v=t/h,x=n/p,_=[],M=[],w=[],S=[];for(let y=0;y<g;y++){const U=y*x-u;for(let R=0;R<d;R++){const b=R*v-c;M.push(b,-U,0),w.push(0,0,1),S.push(R/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<h;U++){const R=U+d*y,b=U+d*(y+1),A=U+1+d*(y+1),D=U+1+d*y;_.push(R,b,D),_.push(b,A,D)}this.setIndex(_),this.setAttribute("position",new Ce(M,3)),this.setAttribute("normal",new Ce(w,3)),this.setAttribute("uv",new Ce(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.width,t.height,t.widthSegments,t.heightSegments)}}class _s extends Mn{constructor(t=1,n=32,a=16,o=0,c=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:c,thetaStart:u,thetaLength:h},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const p=Math.min(u+h,Math.PI);let d=0;const g=[],v=new J,x=new J,_=[],M=[],w=[],S=[];for(let y=0;y<=a;y++){const U=[],R=y/a;let b=0;y===0&&u===0?b=.5/n:y===a&&p===Math.PI&&(b=-.5/n);for(let A=0;A<=n;A++){const D=A/n;v.x=-t*Math.cos(o+D*c)*Math.sin(u+R*h),v.y=t*Math.cos(u+R*h),v.z=t*Math.sin(o+D*c)*Math.sin(u+R*h),M.push(v.x,v.y,v.z),x.copy(v).normalize(),w.push(x.x,x.y,x.z),S.push(D+b,1-R),U.push(d++)}g.push(U)}for(let y=0;y<a;y++)for(let U=0;U<n;U++){const R=g[y][U+1],b=g[y][U],A=g[y+1][U],D=g[y+1][U+1];(y!==0||u>0)&&_.push(R,b,D),(y!==a-1||p<Math.PI)&&_.push(b,A,D)}this.setIndex(_),this.setAttribute("position",new Ce(M,3)),this.setAttribute("normal",new Ce(w,3)),this.setAttribute("uv",new Ce(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rr extends Mn{constructor(t=new Sm(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),n=64,a=1,o=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:a,radialSegments:o,closed:c};const u=t.computeFrenetFrames(n,c);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const h=new J,p=new J,d=new ie;let g=new J;const v=[],x=[],_=[],M=[];w(),this.setIndex(M),this.setAttribute("position",new Ce(v,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(_,2));function w(){for(let R=0;R<n;R++)S(R);S(c===!1?n:0),U(),y()}function S(R){g=t.getPointAt(R/n,g);const b=u.normals[R],A=u.binormals[R];for(let D=0;D<=o;D++){const N=D/o*Math.PI*2,P=Math.sin(N),T=-Math.cos(N);p.x=T*b.x+P*A.x,p.y=T*b.y+P*A.y,p.z=T*b.z+P*A.z,p.normalize(),x.push(p.x,p.y,p.z),h.x=g.x+a*p.x,h.y=g.y+a*p.y,h.z=g.z+a*p.z,v.push(h.x,h.y,h.z)}}function y(){for(let R=1;R<=n;R++)for(let b=1;b<=o;b++){const A=(o+1)*(R-1)+(b-1),D=(o+1)*R+(b-1),N=(o+1)*R+b,P=(o+1)*(R-1)+b;M.push(A,D,P),M.push(D,N,P)}}function U(){for(let R=0;R<=n;R++)for(let b=0;b<=o;b++)d.x=R/n,d.y=b/o,_.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new rr(new uE[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class _o extends sr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pm,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wi extends sr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pm,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fE extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hE extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ux extends Ke{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class dE extends ux{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}}const Bd=new Ye,W_=new J,q_=new J;class pE{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=ra,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vm,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;W_.setFromMatrixPosition(t.matrixWorld),n.position.copy(W_),q_.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(q_),n.updateMatrixWorld(),Bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd,n.coordinateSystem,n.reversedDepth),n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Bd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Gu extends nx{constructor(t=-1,n=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,h=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=d*this.view.offsetX,u=c+d*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class mE extends pE{constructor(){super(new Gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Y_ extends ux{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new mE}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gE extends Bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function j_(s,t,n,a){const o=vE(a);switch(n){case V1:return s*t;case um:return s*t/o.components*o.byteLength;case fm:return s*t/o.components*o.byteLength;case X1:return s*t*2/o.components*o.byteLength;case hm:return s*t*2/o.components*o.byteLength;case k1:return s*t*3/o.components*o.byteLength;case Hi:return s*t*4/o.components*o.byteLength;case dm:return s*t*4/o.components*o.byteLength;case Cu:case Du:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uu:case Nu:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bp:case Tp:return Math.max(s,16)*Math.max(t,8)/4;case Mp:case Ep:return Math.max(s,8)*Math.max(t,8)/2;case Ap:case wp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cp:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dp:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Up:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Np:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Lp:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Op:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pp:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zp:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bp:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ip:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Fp:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hp:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Gp:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vp:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kp:case Xp:case Wp:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qp:case Yp:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jp:case Zp:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function vE(s){switch(s){case ra:case I1:return{byteLength:1,components:1};case Bl:case F1:case Wl:return{byteLength:2,components:1};case lm:case cm:return{byteLength:2,components:4};case nr:case om:case ia:return{byteLength:4,components:1};case H1:case G1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fx(){let s=null,t=!1,n=null,a=null;function o(c,u){n(c,u),a=s.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(a=s.requestAnimationFrame(o),t=!0)},stop:function(){s.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function _E(s){const t=new WeakMap;function n(h,p){const d=h.array,g=h.usage,v=d.byteLength,x=s.createBuffer();s.bindBuffer(p,x),s.bufferData(p,d,g),h.onUploadCallback();let _;if(d instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=s.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?_=s.HALF_FLOAT:_=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=s.SHORT;else if(d instanceof Uint32Array)_=s.UNSIGNED_INT;else if(d instanceof Int32Array)_=s.INT;else if(d instanceof Int8Array)_=s.BYTE;else if(d instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:v}}function a(h,p,d){const g=p.array,v=p.updateRanges;if(s.bindBuffer(d,h),v.length===0)s.bufferSubData(d,0,g);else{v.sort((_,M)=>_.start-M.start);let x=0;for(let _=1;_<v.length;_++){const M=v[x],w=v[_];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++x,v[x]=w)}v.length=x+1;for(let _=0,M=v.length;_<M;_++){const w=v[_];s.bufferSubData(d,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(s.deleteBuffer(p.buffer),t.delete(h))}function u(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=t.get(h);if(d===void 0)t.set(h,n(h,p));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,h,p),d.version=h.version}}return{get:o,remove:c,update:u}}var xE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yE=`#ifdef USE_ALPHAHASH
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
#endif`,SE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ME=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,EE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TE=`#ifdef USE_AOMAP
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
#endif`,AE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wE=`#ifdef USE_BATCHING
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
#endif`,RE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NE=`#ifdef USE_IRIDESCENCE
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
#endif`,LE=`#ifdef USE_BUMPMAP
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
#endif`,OE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,PE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,FE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,HE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,GE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,VE=`#define PI 3.141592653589793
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
} // validated`,kE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,XE=`vec3 transformedNormal = objectNormal;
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
#endif`,WE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZE="gl_FragColor = linearToOutputTexel( gl_FragColor );",KE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QE=`#ifdef USE_ENVMAP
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
#endif`,JE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$E=`#ifdef USE_ENVMAP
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
#endif`,tT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eT=`#ifdef USE_ENVMAP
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
#endif`,nT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rT=`#ifdef USE_GRADIENTMAP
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
}`,oT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uT=`uniform bool receiveShadow;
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
#endif`,fT=`#ifdef USE_ENVMAP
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
#endif`,hT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gT=`PhysicalMaterial material;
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
#endif`,vT=`struct PhysicalMaterial {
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
}`,_T=`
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
#endif`,xT=`#if defined( RE_IndirectDiffuse )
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
#endif`,yT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ST=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ET=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RT=`#if defined( USE_POINTS_UV )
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
#endif`,CT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,UT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OT=`#ifdef USE_MORPHTARGETS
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
#endif`,PT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,GT=`#ifdef USE_NORMALMAP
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
#endif`,VT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$T=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,eA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iA=`float getShadowMask() {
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
}`,aA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sA=`#ifdef USE_SKINNING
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
#endif`,rA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oA=`#ifdef USE_SKINNING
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
#endif`,lA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#ifdef USE_TRANSMISSION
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xA=`uniform sampler2D t2D;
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`#include <common>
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
}`,TA=`#if DEPTH_PACKING == 3200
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
}`,AA=`#define DISTANCE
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
}`,wA=`#define DISTANCE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DA=`uniform float scale;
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
}`,UA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,LA=`uniform vec3 diffuse;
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
}`,OA=`#define LAMBERT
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
}`,PA=`#define LAMBERT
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
}`,zA=`#define MATCAP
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
}`,BA=`#define MATCAP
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
}`,IA=`#define NORMAL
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
}`,FA=`#define NORMAL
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
}`,HA=`#define PHONG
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
}`,GA=`#define PHONG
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
}`,VA=`#define STANDARD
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
}`,kA=`#define STANDARD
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
}`,XA=`#define TOON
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
}`,WA=`#define TOON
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
}`,qA=`uniform float size;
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
}`,YA=`uniform vec3 diffuse;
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
}`,jA=`#include <common>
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
}`,ZA=`uniform vec3 color;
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
}`,KA=`uniform float rotation;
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
}`,QA=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:xE,alphahash_pars_fragment:yE,alphamap_fragment:SE,alphamap_pars_fragment:ME,alphatest_fragment:bE,alphatest_pars_fragment:EE,aomap_fragment:TE,aomap_pars_fragment:AE,batching_pars_vertex:wE,batching_vertex:RE,begin_vertex:CE,beginnormal_vertex:DE,bsdfs:UE,iridescence_fragment:NE,bumpmap_pars_fragment:LE,clipping_planes_fragment:OE,clipping_planes_pars_fragment:PE,clipping_planes_pars_vertex:zE,clipping_planes_vertex:BE,color_fragment:IE,color_pars_fragment:FE,color_pars_vertex:HE,color_vertex:GE,common:VE,cube_uv_reflection_fragment:kE,defaultnormal_vertex:XE,displacementmap_pars_vertex:WE,displacementmap_vertex:qE,emissivemap_fragment:YE,emissivemap_pars_fragment:jE,colorspace_fragment:ZE,colorspace_pars_fragment:KE,envmap_fragment:QE,envmap_common_pars_fragment:JE,envmap_pars_fragment:$E,envmap_pars_vertex:tT,envmap_physical_pars_fragment:fT,envmap_vertex:eT,fog_vertex:nT,fog_pars_vertex:iT,fog_fragment:aT,fog_pars_fragment:sT,gradientmap_pars_fragment:rT,lightmap_pars_fragment:oT,lights_lambert_fragment:lT,lights_lambert_pars_fragment:cT,lights_pars_begin:uT,lights_toon_fragment:hT,lights_toon_pars_fragment:dT,lights_phong_fragment:pT,lights_phong_pars_fragment:mT,lights_physical_fragment:gT,lights_physical_pars_fragment:vT,lights_fragment_begin:_T,lights_fragment_maps:xT,lights_fragment_end:yT,logdepthbuf_fragment:ST,logdepthbuf_pars_fragment:MT,logdepthbuf_pars_vertex:bT,logdepthbuf_vertex:ET,map_fragment:TT,map_pars_fragment:AT,map_particle_fragment:wT,map_particle_pars_fragment:RT,metalnessmap_fragment:CT,metalnessmap_pars_fragment:DT,morphinstance_vertex:UT,morphcolor_vertex:NT,morphnormal_vertex:LT,morphtarget_pars_vertex:OT,morphtarget_vertex:PT,normal_fragment_begin:zT,normal_fragment_maps:BT,normal_pars_fragment:IT,normal_pars_vertex:FT,normal_vertex:HT,normalmap_pars_fragment:GT,clearcoat_normal_fragment_begin:VT,clearcoat_normal_fragment_maps:kT,clearcoat_pars_fragment:XT,iridescence_pars_fragment:WT,opaque_fragment:qT,packing:YT,premultiplied_alpha_fragment:jT,project_vertex:ZT,dithering_fragment:KT,dithering_pars_fragment:QT,roughnessmap_fragment:JT,roughnessmap_pars_fragment:$T,shadowmap_pars_fragment:tA,shadowmap_pars_vertex:eA,shadowmap_vertex:nA,shadowmask_pars_fragment:iA,skinbase_vertex:aA,skinning_pars_vertex:sA,skinning_vertex:rA,skinnormal_vertex:oA,specularmap_fragment:lA,specularmap_pars_fragment:cA,tonemapping_fragment:uA,tonemapping_pars_fragment:fA,transmission_fragment:hA,transmission_pars_fragment:dA,uv_pars_fragment:pA,uv_pars_vertex:mA,uv_vertex:gA,worldpos_vertex:vA,background_vert:_A,background_frag:xA,backgroundCube_vert:yA,backgroundCube_frag:SA,cube_vert:MA,cube_frag:bA,depth_vert:EA,depth_frag:TA,distanceRGBA_vert:AA,distanceRGBA_frag:wA,equirect_vert:RA,equirect_frag:CA,linedashed_vert:DA,linedashed_frag:UA,meshbasic_vert:NA,meshbasic_frag:LA,meshlambert_vert:OA,meshlambert_frag:PA,meshmatcap_vert:zA,meshmatcap_frag:BA,meshnormal_vert:IA,meshnormal_frag:FA,meshphong_vert:HA,meshphong_frag:GA,meshphysical_vert:VA,meshphysical_frag:kA,meshtoon_vert:XA,meshtoon_frag:WA,points_vert:qA,points_frag:YA,shadow_vert:jA,shadow_frag:ZA,sprite_vert:KA,sprite_frag:QA},Gt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ta={basic:{uniforms:jn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:jn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:jn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:jn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:jn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:jn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:jn([Gt.points,Gt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:jn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:jn([Gt.common,Gt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:jn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:jn([Gt.sprite,Gt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:jn([Gt.common,Gt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:jn([Gt.lights,Gt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};ta.physical={uniforms:jn([ta.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const Tu={r:0,b:0,g:0},Hs=new Vi,JA=new Ye;function $A(s,t,n,a,o,c,u){const h=new kt(0);let p=c===!0?0:1,d,g,v=null,x=0,_=null;function M(R){let b=R.isScene===!0?R.background:null;return b&&b.isTexture&&(b=(R.backgroundBlurriness>0?n:t).get(b)),b}function w(R){let b=!1;const A=M(R);A===null?y(h,p):A&&A.isColor&&(y(A,1),b=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?a.buffers.color.setClear(0,0,0,1,u):D==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,u),(s.autoClear||b)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(R,b){const A=M(b);A&&(A.isCubeTexture||A.mapping===Ku)?(g===void 0&&(g=new ve(new ql(1,1,1),new Ua({name:"BackgroundCubeMaterial",uniforms:vo(ta.backgroundCube.uniforms),vertexShader:ta.backgroundCube.vertexShader,fragmentShader:ta.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(D,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Hs.copy(b.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),g.material.uniforms.envMap.value=A,g.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(JA.makeRotationFromEuler(Hs)),g.material.toneMapped=Pe.getTransfer(A.colorSpace)!==qe,(v!==A||x!==A.version||_!==s.toneMapping)&&(g.material.needsUpdate=!0,v=A,x=A.version,_=s.toneMapping),g.layers.enableAll(),R.unshift(g,g.geometry,g.material,0,0,null)):A&&A.isTexture&&(d===void 0&&(d=new ve(new La(2,2),new Ua({name:"BackgroundMaterial",uniforms:vo(ta.background.uniforms),vertexShader:ta.background.vertexShader,fragmentShader:ta.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=A,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=Pe.getTransfer(A.colorSpace)!==qe,A.matrixAutoUpdate===!0&&A.updateMatrix(),d.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||x!==A.version||_!==s.toneMapping)&&(d.material.needsUpdate=!0,v=A,x=A.version,_=s.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null))}function y(R,b){R.getRGB(Tu,tx(s)),a.buffers.color.setClear(Tu.r,Tu.g,Tu.b,b,u)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(R,b=1){h.set(R),p=b,y(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(R){p=R,y(h,p)},render:w,addToRenderList:S,dispose:U}}function t2(s,t){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},o=x(null);let c=o,u=!1;function h(C,F,V,W,K){let Z=!1;const B=v(W,V,F);c!==B&&(c=B,d(c.object)),Z=_(C,W,V,K),Z&&M(C,W,V,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(Z||u)&&(u=!1,b(C,F,V,W),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function p(){return s.createVertexArray()}function d(C){return s.bindVertexArray(C)}function g(C){return s.deleteVertexArray(C)}function v(C,F,V){const W=V.wireframe===!0;let K=a[C.id];K===void 0&&(K={},a[C.id]=K);let Z=K[F.id];Z===void 0&&(Z={},K[F.id]=Z);let B=Z[W];return B===void 0&&(B=x(p()),Z[W]=B),B}function x(C){const F=[],V=[],W=[];for(let K=0;K<n;K++)F[K]=0,V[K]=0,W[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:W,object:C,attributes:{},index:null}}function _(C,F,V,W){const K=c.attributes,Z=F.attributes;let B=0;const G=V.getAttributes();for(const X in G)if(G[X].location>=0){const O=K[X];let q=Z[X];if(q===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),O===void 0||O.attribute!==q||q&&O.data!==q.data)return!0;B++}return c.attributesNum!==B||c.index!==W}function M(C,F,V,W){const K={},Z=F.attributes;let B=0;const G=V.getAttributes();for(const X in G)if(G[X].location>=0){let O=Z[X];O===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(O=C.instanceColor));const q={};q.attribute=O,O&&O.data&&(q.data=O.data),K[X]=q,B++}c.attributes=K,c.attributesNum=B,c.index=W}function w(){const C=c.newAttributes;for(let F=0,V=C.length;F<V;F++)C[F]=0}function S(C){y(C,0)}function y(C,F){const V=c.newAttributes,W=c.enabledAttributes,K=c.attributeDivisors;V[C]=1,W[C]===0&&(s.enableVertexAttribArray(C),W[C]=1),K[C]!==F&&(s.vertexAttribDivisor(C,F),K[C]=F)}function U(){const C=c.newAttributes,F=c.enabledAttributes;for(let V=0,W=F.length;V<W;V++)F[V]!==C[V]&&(s.disableVertexAttribArray(V),F[V]=0)}function R(C,F,V,W,K,Z,B){B===!0?s.vertexAttribIPointer(C,F,V,K,Z):s.vertexAttribPointer(C,F,V,W,K,Z)}function b(C,F,V,W){w();const K=W.attributes,Z=V.getAttributes(),B=F.defaultAttributeValues;for(const G in Z){const X=Z[G];if(X.location>=0){let tt=K[G];if(tt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){const O=tt.normalized,q=tt.itemSize,nt=t.get(tt);if(nt===void 0)continue;const at=nt.buffer,_t=nt.type,yt=nt.bytesPerElement,Q=_t===s.INT||_t===s.UNSIGNED_INT||tt.gpuType===om;if(tt.isInterleavedBufferAttribute){const rt=tt.data,vt=rt.stride,Rt=tt.offset;if(rt.isInstancedInterleavedBuffer){for(let wt=0;wt<X.locationSize;wt++)y(X.location+wt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let wt=0;wt<X.locationSize;wt++)S(X.location+wt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let wt=0;wt<X.locationSize;wt++)R(X.location+wt,q/X.locationSize,_t,O,vt*yt,(Rt+q/X.locationSize*wt)*yt,Q)}else{if(tt.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)y(X.location+rt,tt.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let rt=0;rt<X.locationSize;rt++)S(X.location+rt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let rt=0;rt<X.locationSize;rt++)R(X.location+rt,q/X.locationSize,_t,O,q*yt,q/X.locationSize*rt*yt,Q)}}else if(B!==void 0){const O=B[G];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(X.location,O);break;case 3:s.vertexAttrib3fv(X.location,O);break;case 4:s.vertexAttrib4fv(X.location,O);break;default:s.vertexAttrib1fv(X.location,O)}}}}U()}function A(){P();for(const C in a){const F=a[C];for(const V in F){const W=F[V];for(const K in W)g(W[K].object),delete W[K];delete F[V]}delete a[C]}}function D(C){if(a[C.id]===void 0)return;const F=a[C.id];for(const V in F){const W=F[V];for(const K in W)g(W[K].object),delete W[K];delete F[V]}delete a[C.id]}function N(C){for(const F in a){const V=a[F];if(V[C.id]===void 0)continue;const W=V[C.id];for(const K in W)g(W[K].object),delete W[K];delete V[C.id]}}function P(){T(),u=!0,c!==o&&(c=o,d(c.object))}function T(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:P,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:D,releaseStatesOfProgram:N,initAttributes:w,enableAttribute:S,disableUnusedAttributes:U}}function e2(s,t,n){let a;function o(d){a=d}function c(d,g){s.drawArrays(a,d,g),n.update(g,a,1)}function u(d,g,v){v!==0&&(s.drawArraysInstanced(a,d,g,v),n.update(g,a,v))}function h(d,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,d,0,g,0,v);let _=0;for(let M=0;M<v;M++)_+=g[M];n.update(_,a,1)}function p(d,g,v,x){if(v===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<d.length;M++)u(d[M],g[M],x[M]);else{_.multiDrawArraysInstancedWEBGL(a,d,0,g,0,x,0,v);let M=0;for(let w=0;w<v;w++)M+=g[w]*x[w];n.update(M,a,1)}}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function n2(s,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");o=s.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(N){return!(N!==Hi&&a.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(N){const P=N===Wl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ra&&a.convert(N)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==ia&&!P)}function p(N){if(N==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const g=p(d);g!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",g,"instead."),d=g);const v=n.logarithmicDepthBuffer===!0,x=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),U=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=M>0,D=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:U,maxVaryings:R,maxFragmentUniforms:b,vertexTextures:A,maxSamples:D}}function i2(s){const t=this;let n=null,a=0,o=!1,c=!1;const u=new ks,h=new ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const _=v.length!==0||x||a!==0||o;return o=x,a=v.length,_},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,x){n=g(v,x,0)},this.setState=function(v,x,_){const M=v.clippingPlanes,w=v.clipIntersection,S=v.clipShadows,y=s.get(v);if(!o||M===null||M.length===0||c&&!S)c?g(null):d();else{const U=c?0:a,R=U*4;let b=y.clippingState||null;p.value=b,b=g(M,x,R,_);for(let A=0;A!==R;++A)b[A]=n[A];y.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function d(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(v,x,_,M){const w=v!==null?v.length:0;let S=null;if(w!==0){if(S=p.value,M!==!0||S===null){const y=_+w*4,U=x.matrixWorldInverse;h.getNormalMatrix(U),(S===null||S.length<y)&&(S=new Float32Array(y));for(let R=0,b=_;R!==w;++R,b+=4)u.copy(v[R]).applyMatrix4(U,h),u.normal.toArray(S,b),S[b+3]=u.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,S}}function a2(s){let t=new WeakMap;function n(u,h){return h===_p?u.mapping=po:h===xp&&(u.mapping=mo),u}function a(u){if(u&&u.isTexture){const h=u.mapping;if(h===_p||h===xp)if(t.has(u)){const p=t.get(u).texture;return n(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const d=new kb(p.height);return d.fromEquirectangularTexture(s,u),t.set(u,d),u.addEventListener("dispose",o),n(d.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}const ro=4,Z_=[.125,.215,.35,.446,.526,.582],qs=20,Id=new Gu,K_=new kt;let Fd=null,Hd=0,Gd=0,Vd=!1;const Xs=(1+Math.sqrt(5))/2,no=1/Xs,Q_=[new J(-Xs,no,0),new J(Xs,no,0),new J(-no,0,Xs),new J(no,0,Xs),new J(0,Xs,-no),new J(0,Xs,no),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],s2=new J;class J_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,a=.1,o=100,c={}){const{size:u=256,position:h=s2}=c;Fd=this._renderer.getRenderTarget(),Hd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,a,o,p,h),n>0&&this._blur(p,0,0,n),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fd,Hd,Gd),this._renderer.xr.enabled=Vd,t.scissorTest=!1,Au(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===po||t.mapping===mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fd=this._renderer.getRenderTarget(),Hd=this._renderer.getActiveCubeFace(),Gd=this._renderer.getActiveMipmapLevel(),Vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:na,minFilter:na,generateMipmaps:!1,type:Wl,format:Hi,colorSpace:go,depthBuffer:!1},o=$_(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$_(t,n,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(c)),this._blurMaterial=o2(c,t,n)}return o}_compileMaterial(t){const n=new ve(this._lodPlanes[0],t);this._renderer.compile(n,Id)}_sceneToCubeUV(t,n,a,o,c){const p=new Bi(90,1,n,a),d=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,x=v.autoClear,_=v.toneMapping;v.getClearColor(K_),v.toneMapping=ps,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null));const w=new Q1({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),S=new ve(new ql,w);let y=!1;const U=t.background;U?U.isColor&&(w.color.copy(U),t.background=null,y=!0):(w.color.copy(K_),y=!0);for(let R=0;R<6;R++){const b=R%3;b===0?(p.up.set(0,d[R],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+g[R],c.y,c.z)):b===1?(p.up.set(0,0,d[R]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+g[R],c.z)):(p.up.set(0,d[R],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+g[R]));const A=this._cubeSize;Au(o,b*A,R>2?A:0,A,A),v.setRenderTarget(o),y&&v.render(S,p),v.render(t,p)}S.geometry.dispose(),S.material.dispose(),v.toneMapping=_,v.autoClear=x,t.background=U}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===po||t.mapping===mo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=e1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=t1());const c=o?this._cubemapMaterial:this._equirectMaterial,u=new ve(this._lodPlanes[0],c),h=c.uniforms;h.envMap.value=t;const p=this._cubeSize;Au(n,0,0,3*p,2*p),a.setRenderTarget(n),a.render(u,Id)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const u=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),h=Q_[(o-c-1)%Q_.length];this._blur(t,c-1,c,u,h)}n.autoClear=a}_blur(t,n,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(t,u,n,a,o,"latitudinal",c),this._halfBlur(u,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,u,h){const p=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new ve(this._lodPlanes[o],d),x=d.uniforms,_=this._sizeLods[a]-1,M=isFinite(c)?Math.PI/(2*_):2*Math.PI/(2*qs-1),w=c/M,S=isFinite(c)?1+Math.floor(g*w):qs;S>qs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qs}`);const y=[];let U=0;for(let N=0;N<qs;++N){const P=N/w,T=Math.exp(-P*P/2);y.push(T),N===0?U+=T:N<S&&(U+=2*T)}for(let N=0;N<y.length;N++)y[N]=y[N]/U;x.envMap.value=t.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=u==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:R}=this;x.dTheta.value=M,x.mipInt.value=R-a;const b=this._sizeLods[o],A=3*b*(o>R-ro?o-R+ro:0),D=4*(this._cubeSize-b);Au(n,A,D,3*b,2*b),p.setRenderTarget(n),p.render(v,Id)}}function r2(s){const t=[],n=[],a=[];let o=s;const c=s-ro+1+Z_.length;for(let u=0;u<c;u++){const h=Math.pow(2,o);n.push(h);let p=1/h;u>s-ro?p=Z_[u-s+ro-1]:u===0&&(p=0),a.push(p);const d=1/(h-2),g=-d,v=1+d,x=[g,g,v,g,v,v,g,g,v,v,g,v],_=6,M=6,w=3,S=2,y=1,U=new Float32Array(w*M*_),R=new Float32Array(S*M*_),b=new Float32Array(y*M*_);for(let D=0;D<_;D++){const N=D%3*2/3-1,P=D>2?0:-1,T=[N,P,0,N+2/3,P,0,N+2/3,P+1,0,N,P,0,N+2/3,P+1,0,N,P+1,0];U.set(T,w*M*D),R.set(x,S*M*D);const C=[D,D,D,D,D,D];b.set(C,y*M*D)}const A=new Mn;A.setAttribute("position",new mi(U,w)),A.setAttribute("uv",new mi(R,S)),A.setAttribute("faceIndex",new mi(b,y)),t.push(A),o>ro&&o--}return{lodPlanes:t,sizeLods:n,sigmas:a}}function $_(s,t,n){const a=new ar(s,t,n);return a.texture.mapping=Ku,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Au(s,t,n,a,o){s.viewport.set(t,n,a,o),s.scissor.set(t,n,a,o)}function o2(s,t,n){const a=new Float32Array(qs),o=new J(0,1,0);return new Ua({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Mm(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function t1(){return new Ua({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mm(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function e1(){return new Ua({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Mm(){return`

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
	`}function l2(s){let t=new WeakMap,n=null;function a(h){if(h&&h.isTexture){const p=h.mapping,d=p===_p||p===xp,g=p===po||p===mo;if(d||g){let v=t.get(h);const x=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return n===null&&(n=new J_(s)),v=d?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const _=h.image;return d&&_&&_.height>0||g&&_&&o(_)?(n===null&&(n=new J_(s)),v=d?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function o(h){let p=0;const d=6;for(let g=0;g<d;g++)h[g]!==void 0&&p++;return p===d}function c(h){const p=h.target;p.removeEventListener("dispose",c);const d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:u}}function c2(s){const t={};function n(a){if(t[a]!==void 0)return t[a];let o;switch(a){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(a)}return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&Vl("THREE.WebGLRenderer: "+a+" extension not supported."),o}}}function u2(s,t,n,a){const o={},c=new WeakMap;function u(v){const x=v.target;x.index!==null&&t.remove(x.index);for(const M in x.attributes)t.remove(x.attributes[M]);x.removeEventListener("dispose",u),delete o[x.id];const _=c.get(x);_&&(t.remove(_),c.delete(x)),a.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function h(v,x){return o[x.id]===!0||(x.addEventListener("dispose",u),o[x.id]=!0,n.memory.geometries++),x}function p(v){const x=v.attributes;for(const _ in x)t.update(x[_],s.ARRAY_BUFFER)}function d(v){const x=[],_=v.index,M=v.attributes.position;let w=0;if(_!==null){const U=_.array;w=_.version;for(let R=0,b=U.length;R<b;R+=3){const A=U[R+0],D=U[R+1],N=U[R+2];x.push(A,D,D,N,N,A)}}else if(M!==void 0){const U=M.array;w=M.version;for(let R=0,b=U.length/3-1;R<b;R+=3){const A=R+0,D=R+1,N=R+2;x.push(A,D,D,N,N,A)}}else return;const S=new(q1(x)?$1:J1)(x,1);S.version=w;const y=c.get(v);y&&t.remove(y),c.set(v,S)}function g(v){const x=c.get(v);if(x){const _=v.index;_!==null&&x.version<_.version&&d(v)}else d(v);return c.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function f2(s,t,n){let a;function o(x){a=x}let c,u;function h(x){c=x.type,u=x.bytesPerElement}function p(x,_){s.drawElements(a,_,c,x*u),n.update(_,a,1)}function d(x,_,M){M!==0&&(s.drawElementsInstanced(a,_,c,x*u,M),n.update(_,a,M))}function g(x,_,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,_,0,c,x,0,M);let S=0;for(let y=0;y<M;y++)S+=_[y];n.update(S,a,1)}function v(x,_,M,w){if(M===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)d(x[y]/u,_[y],w[y]);else{S.multiDrawElementsInstancedWEBGL(a,_,0,c,x,0,w,0,M);let y=0;for(let U=0;U<M;U++)y+=_[U]*w[U];n.update(y,a,1)}}this.setMode=o,this.setIndex=h,this.render=p,this.renderInstances=d,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function h2(s){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,h){switch(n.calls++,u){case s.TRIANGLES:n.triangles+=h*(c/3);break;case s.LINES:n.lines+=h*(c/2);break;case s.LINE_STRIP:n.lines+=h*(c-1);break;case s.LINE_LOOP:n.lines+=h*c;break;case s.POINTS:n.points+=h*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function d2(s,t,n){const a=new WeakMap,o=new ln;function c(u,h,p){const d=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let x=a.get(h);if(x===void 0||x.count!==v){let C=function(){P.dispose(),a.delete(h),h.removeEventListener("dispose",C)};var _=C;x!==void 0&&x.texture.dispose();const M=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let b=0;M===!0&&(b=1),w===!0&&(b=2),S===!0&&(b=3);let A=h.attributes.position.count*b,D=1;A>t.maxTextureSize&&(D=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const N=new Float32Array(A*D*4*v),P=new Y1(N,A,D,v);P.type=ia,P.needsUpdate=!0;const T=b*4;for(let F=0;F<v;F++){const V=y[F],W=U[F],K=R[F],Z=A*D*4*F;for(let B=0;B<V.count;B++){const G=B*T;M===!0&&(o.fromBufferAttribute(V,B),N[Z+G+0]=o.x,N[Z+G+1]=o.y,N[Z+G+2]=o.z,N[Z+G+3]=0),w===!0&&(o.fromBufferAttribute(W,B),N[Z+G+4]=o.x,N[Z+G+5]=o.y,N[Z+G+6]=o.z,N[Z+G+7]=0),S===!0&&(o.fromBufferAttribute(K,B),N[Z+G+8]=o.x,N[Z+G+9]=o.y,N[Z+G+10]=o.z,N[Z+G+11]=K.itemSize===4?o.w:1)}}x={count:v,texture:P,size:new ie(A,D)},a.set(h,x),h.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,n);else{let M=0;for(let S=0;S<d.length;S++)M+=d[S];const w=h.morphTargetsRelative?1:1-M;p.getUniforms().setValue(s,"morphTargetBaseInfluence",w),p.getUniforms().setValue(s,"morphTargetInfluences",d)}p.getUniforms().setValue(s,"morphTargetsTexture",x.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:c}}function p2(s,t,n,a){let o=new WeakMap;function c(p){const d=a.render.frame,g=p.geometry,v=t.get(p,g);if(o.get(v)!==d&&(t.update(v),o.set(v,d)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),o.get(p)!==d&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,d))),p.isSkinnedMesh){const x=p.skeleton;o.get(x)!==d&&(x.update(),o.set(x,d))}return v}function u(){o=new WeakMap}function h(p){const d=p.target;d.removeEventListener("dispose",h),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:c,dispose:u}}const hx=new kn,n1=new rx(1,1),dx=new Y1,px=new wb,mx=new ix,i1=[],a1=[],s1=new Float32Array(16),r1=new Float32Array(9),o1=new Float32Array(4);function Mo(s,t,n){const a=s[0];if(a<=0||a>0)return s;const o=t*n;let c=i1[o];if(c===void 0&&(c=new Float32Array(o),i1[o]=c),t!==0){a.toArray(c,0);for(let u=1,h=0;u!==t;++u)h+=n,s[u].toArray(c,h)}return c}function yn(s,t){if(s.length!==t.length)return!1;for(let n=0,a=s.length;n<a;n++)if(s[n]!==t[n])return!1;return!0}function Sn(s,t){for(let n=0,a=t.length;n<a;n++)s[n]=t[n]}function Qu(s,t){let n=a1[t];n===void 0&&(n=new Int32Array(t),a1[t]=n);for(let a=0;a!==t;++a)n[a]=s.allocateTextureUnit();return n}function m2(s,t){const n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function g2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;s.uniform2fv(this.addr,t),Sn(n,t)}}function v2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yn(n,t))return;s.uniform3fv(this.addr,t),Sn(n,t)}}function _2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;s.uniform4fv(this.addr,t),Sn(n,t)}}function x2(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(yn(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),Sn(n,t)}else{if(yn(n,a))return;o1.set(a),s.uniformMatrix2fv(this.addr,!1,o1),Sn(n,a)}}function y2(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(yn(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),Sn(n,t)}else{if(yn(n,a))return;r1.set(a),s.uniformMatrix3fv(this.addr,!1,r1),Sn(n,a)}}function S2(s,t){const n=this.cache,a=t.elements;if(a===void 0){if(yn(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),Sn(n,t)}else{if(yn(n,a))return;s1.set(a),s.uniformMatrix4fv(this.addr,!1,s1),Sn(n,a)}}function M2(s,t){const n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function b2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;s.uniform2iv(this.addr,t),Sn(n,t)}}function E2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;s.uniform3iv(this.addr,t),Sn(n,t)}}function T2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;s.uniform4iv(this.addr,t),Sn(n,t)}}function A2(s,t){const n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function w2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;s.uniform2uiv(this.addr,t),Sn(n,t)}}function R2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;s.uniform3uiv(this.addr,t),Sn(n,t)}}function C2(s,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;s.uniform4uiv(this.addr,t),Sn(n,t)}}function D2(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(n1.compareFunction=W1,c=n1):c=hx,n.setTexture2D(t||c,o)}function U2(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||px,o)}function N2(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||mx,o)}function L2(s,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(s.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||dx,o)}function O2(s){switch(s){case 5126:return m2;case 35664:return g2;case 35665:return v2;case 35666:return _2;case 35674:return x2;case 35675:return y2;case 35676:return S2;case 5124:case 35670:return M2;case 35667:case 35671:return b2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return w2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return L2}}function P2(s,t){s.uniform1fv(this.addr,t)}function z2(s,t){const n=Mo(t,this.size,2);s.uniform2fv(this.addr,n)}function B2(s,t){const n=Mo(t,this.size,3);s.uniform3fv(this.addr,n)}function I2(s,t){const n=Mo(t,this.size,4);s.uniform4fv(this.addr,n)}function F2(s,t){const n=Mo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function H2(s,t){const n=Mo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function G2(s,t){const n=Mo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function V2(s,t){s.uniform1iv(this.addr,t)}function k2(s,t){s.uniform2iv(this.addr,t)}function X2(s,t){s.uniform3iv(this.addr,t)}function W2(s,t){s.uniform4iv(this.addr,t)}function q2(s,t){s.uniform1uiv(this.addr,t)}function Y2(s,t){s.uniform2uiv(this.addr,t)}function j2(s,t){s.uniform3uiv(this.addr,t)}function Z2(s,t){s.uniform4uiv(this.addr,t)}function K2(s,t,n){const a=this.cache,o=t.length,c=Qu(n,o);yn(a,c)||(s.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==o;++u)n.setTexture2D(t[u]||hx,c[u])}function Q2(s,t,n){const a=this.cache,o=t.length,c=Qu(n,o);yn(a,c)||(s.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||px,c[u])}function J2(s,t,n){const a=this.cache,o=t.length,c=Qu(n,o);yn(a,c)||(s.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||mx,c[u])}function $2(s,t,n){const a=this.cache,o=t.length,c=Qu(n,o);yn(a,c)||(s.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||dx,c[u])}function tw(s){switch(s){case 5126:return P2;case 35664:return z2;case 35665:return B2;case 35666:return I2;case 35674:return F2;case 35675:return H2;case 35676:return G2;case 5124:case 35670:return V2;case 35667:case 35671:return k2;case 35668:case 35672:return X2;case 35669:case 35673:return W2;case 5125:return q2;case 36294:return Y2;case 36295:return j2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return $2}}class ew{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=O2(n.type)}}class nw{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tw(n.type)}}class iw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const h=o[c];h.setValue(t,n[h.id],a)}}}const kd=/(\w+)(\])?(\[|\.)?/g;function l1(s,t){s.seq.push(t),s.map[t.id]=t}function aw(s,t,n){const a=s.name,o=a.length;for(kd.lastIndex=0;;){const c=kd.exec(a),u=kd.lastIndex;let h=c[1];const p=c[2]==="]",d=c[3];if(p&&(h=h|0),d===void 0||d==="["&&u+2===o){l1(n,d===void 0?new ew(h,s,t):new nw(h,s,t));break}else{let v=n.map[h];v===void 0&&(v=new iw(h),l1(n,v)),n=v}}}class Lu{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<a;++o){const c=t.getActiveUniform(n,o),u=t.getUniformLocation(n,c.name);aw(c,u,this)}}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,u=n.length;c!==u;++c){const h=n[c],p=a[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function c1(s,t,n){const a=s.createShader(t);return s.shaderSource(a,n),s.compileShader(a),a}const sw=37297;let rw=0;function ow(s,t){const n=s.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let u=o;u<c;u++){const h=u+1;a.push(`${h===t?">":" "} ${h}: ${n[u]}`)}return a.join(`
`)}const u1=new ge;function lw(s){Pe._getMatrix(u1,Pe.workingColorSpace,s);const t=`mat3( ${u1.elements.map(n=>n.toFixed(4))} )`;switch(Pe.getTransfer(s)){case Bu:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function f1(s,t,n){const a=s.getShaderParameter(t,s.COMPILE_STATUS),c=(s.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const h=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+ow(s.getShaderSource(t),h)}else return c}function cw(s,t){const n=lw(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function uw(s,t){let n;switch(t){case HM:n="Linear";break;case GM:n="Reinhard";break;case VM:n="Cineon";break;case kM:n="ACESFilmic";break;case WM:n="AgX";break;case qM:n="Neutral";break;case XM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const wu=new J;function fw(){Pe.getLuminanceCoefficients(wu);const s=wu.x.toFixed(4),t=wu.y.toFixed(4),n=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function dw(s){const t=[];for(const n in s){const a=s[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function pw(s,t){const n={},a=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=s.getActiveAttrib(t,o),u=c.name;let h=1;c.type===s.FLOAT_MAT2&&(h=2),c.type===s.FLOAT_MAT3&&(h=3),c.type===s.FLOAT_MAT4&&(h=4),n[u]={type:c.type,location:s.getAttribLocation(t,u),locationSize:h}}return n}function wl(s){return s!==""}function h1(s,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function d1(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qp(s){return s.replace(mw,vw)}const gw=new Map;function vw(s,t){let n=ye[t];if(n===void 0){const a=gw.get(t);if(a!==void 0)n=ye[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return Qp(n)}const _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p1(s){return s.replace(_w,xw)}function xw(s,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function m1(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yw(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===z1?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===xM?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Sw(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case po:case mo:t="ENVMAP_TYPE_CUBE";break;case Ku:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mw(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case mo:t="ENVMAP_MODE_REFRACTION";break}return t}function bw(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case rm:t="ENVMAP_BLENDING_MULTIPLY";break;case IM:t="ENVMAP_BLENDING_MIX";break;case FM:t="ENVMAP_BLENDING_ADD";break}return t}function Ew(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:a,maxMip:n}}function Tw(s,t,n,a){const o=s.getContext(),c=n.defines;let u=n.vertexShader,h=n.fragmentShader;const p=yw(n),d=Sw(n),g=Mw(n),v=bw(n),x=Ew(n),_=hw(n),M=dw(c),w=o.createProgram();let S,y,U=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(wl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(wl).join(`
`),y.length>0&&(y+=`
`)):(S=[m1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),y=[m1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ps?"#define TONE_MAPPING":"",n.toneMapping!==ps?ye.tonemapping_pars_fragment:"",n.toneMapping!==ps?uw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,cw("linearToOutputTexel",n.outputColorSpace),fw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wl).join(`
`)),u=Qp(u),u=h1(u,n),u=d1(u,n),h=Qp(h),h=h1(h,n),h=d1(h,n),u=p1(u),h=p1(h),n.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,S=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",n.glslVersion===y_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===y_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=U+S+u,b=U+y+h,A=c1(o,o.VERTEX_SHADER,R),D=c1(o,o.FRAGMENT_SHADER,b);o.attachShader(w,A),o.attachShader(w,D),n.index0AttributeName!==void 0?o.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function N(F){if(s.debug.checkShaderErrors){const V=o.getProgramInfoLog(w)||"",W=o.getShaderInfoLog(A)||"",K=o.getShaderInfoLog(D)||"",Z=V.trim(),B=W.trim(),G=K.trim();let X=!0,tt=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,A,D);else{const O=f1(o,A,"vertex"),q=f1(o,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Z+`
`+O+`
`+q)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(B===""||G==="")&&(tt=!1);tt&&(F.diagnostics={runnable:X,programLog:Z,vertexShader:{log:B,prefix:S},fragmentShader:{log:G,prefix:y}})}o.deleteShader(A),o.deleteShader(D),P=new Lu(o,w),T=pw(o,w)}let P;this.getUniforms=function(){return P===void 0&&N(this),P};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(w,sw)),C},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rw++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=A,this.fragmentShader=D,this}let Aw=0;class ww{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(a),u=this._getShaderCacheForMaterial(t);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new Rw(t),n.set(t,a)),a}}class Rw{constructor(t){this.id=Aw++,this.code=t,this.usedTimes=0}}function Cw(s,t,n,a,o,c,u){const h=new Z1,p=new ww,d=new Set,g=[],v=o.logarithmicDepthBuffer,x=o.vertexTextures;let _=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(T){return d.add(T),T===0?"uv":`uv${T}`}function S(T,C,F,V,W){const K=V.fog,Z=W.geometry,B=T.isMeshStandardMaterial?V.environment:null,G=(T.isMeshStandardMaterial?n:t).get(T.envMap||B),X=G&&G.mapping===Ku?G.image.height:null,tt=M[T.type];T.precision!==null&&(_=o.getMaxPrecision(T.precision),_!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",_,"instead."));const O=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,q=O!==void 0?O.length:0;let nt=0;Z.morphAttributes.position!==void 0&&(nt=1),Z.morphAttributes.normal!==void 0&&(nt=2),Z.morphAttributes.color!==void 0&&(nt=3);let at,_t,yt,Q;if(tt){const Ne=ta[tt];at=Ne.vertexShader,_t=Ne.fragmentShader}else at=T.vertexShader,_t=T.fragmentShader,p.update(T),yt=p.getVertexShaderID(T),Q=p.getFragmentShaderID(T);const rt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Rt=W.isInstancedMesh===!0,wt=W.isBatchedMesh===!0,Xt=!!T.map,Re=!!T.matcap,Y=!!G,he=!!T.aoMap,ee=!!T.lightMap,Wt=!!T.bumpMap,Pt=!!T.normalMap,De=!!T.displacementMap,Yt=!!T.emissiveMap,At=!!T.metalnessMap,lt=!!T.roughnessMap,Lt=T.anisotropy>0,H=T.clearcoat>0,L=T.dispersion>0,ct=T.iridescence>0,xt=T.sheen>0,St=T.transmission>0,dt=Lt&&!!T.anisotropyMap,Bt=H&&!!T.clearcoatMap,Ot=H&&!!T.clearcoatNormalMap,$t=H&&!!T.clearcoatRoughnessMap,ne=ct&&!!T.iridescenceMap,Ct=ct&&!!T.iridescenceThicknessMap,Ht=xt&&!!T.sheenColorMap,se=xt&&!!T.sheenRoughnessMap,Jt=!!T.specularMap,It=!!T.specularColorMap,pe=!!T.specularIntensityMap,et=St&&!!T.transmissionMap,Nt=St&&!!T.thicknessMap,zt=!!T.gradientMap,qt=!!T.alphaMap,Dt=T.alphaTest>0,Tt=!!T.alphaHash,Qt=!!T.extensions;let de=ps;T.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(de=s.toneMapping);const Fe={shaderID:tt,shaderType:T.type,shaderName:T.name,vertexShader:at,fragmentShader:_t,defines:T.defines,customVertexShaderID:yt,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:_,batching:wt,batchingColor:wt&&W._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&W.instanceColor!==null,instancingMorph:Rt&&W.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:go,alphaToCoverage:!!T.alphaToCoverage,map:Xt,matcap:Re,envMap:Y,envMapMode:Y&&G.mapping,envMapCubeUVHeight:X,aoMap:he,lightMap:ee,bumpMap:Wt,normalMap:Pt,displacementMap:x&&De,emissiveMap:Yt,normalMapObjectSpace:Pt&&T.normalMapType===KM,normalMapTangentSpace:Pt&&T.normalMapType===pm,metalnessMap:At,roughnessMap:lt,anisotropy:Lt,anisotropyMap:dt,clearcoat:H,clearcoatMap:Bt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:$t,dispersion:L,iridescence:ct,iridescenceMap:ne,iridescenceThicknessMap:Ct,sheen:xt,sheenColorMap:Ht,sheenRoughnessMap:se,specularMap:Jt,specularColorMap:It,specularIntensityMap:pe,transmission:St,transmissionMap:et,thicknessMap:Nt,gradientMap:zt,opaque:T.transparent===!1&&T.blending===lo&&T.alphaToCoverage===!1,alphaMap:qt,alphaTest:Dt,alphaHash:Tt,combine:T.combine,mapUv:Xt&&w(T.map.channel),aoMapUv:he&&w(T.aoMap.channel),lightMapUv:ee&&w(T.lightMap.channel),bumpMapUv:Wt&&w(T.bumpMap.channel),normalMapUv:Pt&&w(T.normalMap.channel),displacementMapUv:De&&w(T.displacementMap.channel),emissiveMapUv:Yt&&w(T.emissiveMap.channel),metalnessMapUv:At&&w(T.metalnessMap.channel),roughnessMapUv:lt&&w(T.roughnessMap.channel),anisotropyMapUv:dt&&w(T.anisotropyMap.channel),clearcoatMapUv:Bt&&w(T.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&w(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&w(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&w(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&w(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&w(T.sheenColorMap.channel),sheenRoughnessMapUv:se&&w(T.sheenRoughnessMap.channel),specularMapUv:Jt&&w(T.specularMap.channel),specularColorMapUv:It&&w(T.specularColorMap.channel),specularIntensityMapUv:pe&&w(T.specularIntensityMap.channel),transmissionMapUv:et&&w(T.transmissionMap.channel),thicknessMapUv:Nt&&w(T.thicknessMap.channel),alphaMapUv:qt&&w(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Pt||Lt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(Xt||qt),fog:!!K,useFog:T.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:vt,skinning:W.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:nt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:Xt&&T.map.isVideoTexture===!0&&Pe.getTransfer(T.map.colorSpace)===qe,decodeVideoTextureEmissive:Yt&&T.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(T.emissiveMap.colorSpace)===qe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Dn,flipSided:T.side===ii,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Qt&&T.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&T.extensions.multiDraw===!0||wt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Fe.vertexUv1s=d.has(1),Fe.vertexUv2s=d.has(2),Fe.vertexUv3s=d.has(3),d.clear(),Fe}function y(T){const C=[];if(T.shaderID?C.push(T.shaderID):(C.push(T.customVertexShaderID),C.push(T.customFragmentShaderID)),T.defines!==void 0)for(const F in T.defines)C.push(F),C.push(T.defines[F]);return T.isRawShaderMaterial===!1&&(U(C,T),R(C,T),C.push(s.outputColorSpace)),C.push(T.customProgramCacheKey),C.join()}function U(T,C){T.push(C.precision),T.push(C.outputColorSpace),T.push(C.envMapMode),T.push(C.envMapCubeUVHeight),T.push(C.mapUv),T.push(C.alphaMapUv),T.push(C.lightMapUv),T.push(C.aoMapUv),T.push(C.bumpMapUv),T.push(C.normalMapUv),T.push(C.displacementMapUv),T.push(C.emissiveMapUv),T.push(C.metalnessMapUv),T.push(C.roughnessMapUv),T.push(C.anisotropyMapUv),T.push(C.clearcoatMapUv),T.push(C.clearcoatNormalMapUv),T.push(C.clearcoatRoughnessMapUv),T.push(C.iridescenceMapUv),T.push(C.iridescenceThicknessMapUv),T.push(C.sheenColorMapUv),T.push(C.sheenRoughnessMapUv),T.push(C.specularMapUv),T.push(C.specularColorMapUv),T.push(C.specularIntensityMapUv),T.push(C.transmissionMapUv),T.push(C.thicknessMapUv),T.push(C.combine),T.push(C.fogExp2),T.push(C.sizeAttenuation),T.push(C.morphTargetsCount),T.push(C.morphAttributeCount),T.push(C.numDirLights),T.push(C.numPointLights),T.push(C.numSpotLights),T.push(C.numSpotLightMaps),T.push(C.numHemiLights),T.push(C.numRectAreaLights),T.push(C.numDirLightShadows),T.push(C.numPointLightShadows),T.push(C.numSpotLightShadows),T.push(C.numSpotLightShadowsWithMaps),T.push(C.numLightProbes),T.push(C.shadowMapType),T.push(C.toneMapping),T.push(C.numClippingPlanes),T.push(C.numClipIntersection),T.push(C.depthPacking)}function R(T,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),T.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),T.push(h.mask)}function b(T){const C=M[T.type];let F;if(C){const V=ta[C];F=ex.clone(V.uniforms)}else F=T.uniforms;return F}function A(T,C){let F;for(let V=0,W=g.length;V<W;V++){const K=g[V];if(K.cacheKey===C){F=K,++F.usedTimes;break}}return F===void 0&&(F=new Tw(s,C,T,c),g.push(F)),F}function D(T){if(--T.usedTimes===0){const C=g.indexOf(T);g[C]=g[g.length-1],g.pop(),T.destroy()}}function N(T){p.remove(T)}function P(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:b,acquireProgram:A,releaseProgram:D,releaseShaderCache:N,programs:g,dispose:P}}function Dw(){let s=new WeakMap;function t(u){return s.has(u)}function n(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function a(u){s.delete(u)}function o(u,h,p){s.get(u)[h]=p}function c(){s=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function Uw(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function g1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function v1(){const s=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function u(v,x,_,M,w,S){let y=s[t];return y===void 0?(y={id:v.id,object:v,geometry:x,material:_,groupOrder:M,renderOrder:v.renderOrder,z:w,group:S},s[t]=y):(y.id=v.id,y.object=v,y.geometry=x,y.material=_,y.groupOrder=M,y.renderOrder=v.renderOrder,y.z=w,y.group=S),t++,y}function h(v,x,_,M,w,S){const y=u(v,x,_,M,w,S);_.transmission>0?a.push(y):_.transparent===!0?o.push(y):n.push(y)}function p(v,x,_,M,w,S){const y=u(v,x,_,M,w,S);_.transmission>0?a.unshift(y):_.transparent===!0?o.unshift(y):n.unshift(y)}function d(v,x){n.length>1&&n.sort(v||Uw),a.length>1&&a.sort(x||g1),o.length>1&&o.sort(x||g1)}function g(){for(let v=t,x=s.length;v<x;v++){const _=s[v];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:h,unshift:p,finish:g,sort:d}}function Nw(){let s=new WeakMap;function t(a,o){const c=s.get(a);let u;return c===void 0?(u=new v1,s.set(a,[u])):o>=c.length?(u=new v1,c.push(u)):u=c[o],u}function n(){s=new WeakMap}return{get:t,dispose:n}}function Lw(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new J,color:new kt};break;case"SpotLight":n={position:new J,direction:new J,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":n={color:new kt,position:new J,halfWidth:new J,halfHeight:new J};break}return s[t.id]=n,n}}}function Ow(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}let Pw=0;function zw(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Bw(s){const t=new Lw,n=Ow(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)a.probe.push(new J);const o=new J,c=new Ye,u=new Ye;function h(d){let g=0,v=0,x=0;for(let T=0;T<9;T++)a.probe[T].set(0,0,0);let _=0,M=0,w=0,S=0,y=0,U=0,R=0,b=0,A=0,D=0,N=0;d.sort(zw);for(let T=0,C=d.length;T<C;T++){const F=d[T],V=F.color,W=F.intensity,K=F.distance,Z=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=V.r*W,v+=V.g*W,x+=V.b*W;else if(F.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(F.sh.coefficients[B],W);N++}else if(F.isDirectionalLight){const B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const G=F.shadow,X=n.get(F);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,a.directionalShadow[_]=X,a.directionalShadowMap[_]=Z,a.directionalShadowMatrix[_]=F.shadow.matrix,U++}a.directional[_]=B,_++}else if(F.isSpotLight){const B=t.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(V).multiplyScalar(W),B.distance=K,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,a.spot[w]=B;const G=F.shadow;if(F.map&&(a.spotLightMap[A]=F.map,A++,G.updateMatrices(F),F.castShadow&&D++),a.spotLightMatrix[w]=G.matrix,F.castShadow){const X=n.get(F);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,a.spotShadow[w]=X,a.spotShadowMap[w]=Z,b++}w++}else if(F.isRectAreaLight){const B=t.get(F);B.color.copy(V).multiplyScalar(W),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),a.rectArea[S]=B,S++}else if(F.isPointLight){const B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){const G=F.shadow,X=n.get(F);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,a.pointShadow[M]=X,a.pointShadowMap[M]=Z,a.pointShadowMatrix[M]=F.shadow.matrix,R++}a.point[M]=B,M++}else if(F.isHemisphereLight){const B=t.get(F);B.skyColor.copy(F.color).multiplyScalar(W),B.groundColor.copy(F.groundColor).multiplyScalar(W),a.hemi[y]=B,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Gt.LTC_FLOAT_1,a.rectAreaLTC2=Gt.LTC_FLOAT_2):(a.rectAreaLTC1=Gt.LTC_HALF_1,a.rectAreaLTC2=Gt.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=x;const P=a.hash;(P.directionalLength!==_||P.pointLength!==M||P.spotLength!==w||P.rectAreaLength!==S||P.hemiLength!==y||P.numDirectionalShadows!==U||P.numPointShadows!==R||P.numSpotShadows!==b||P.numSpotMaps!==A||P.numLightProbes!==N)&&(a.directional.length=_,a.spot.length=w,a.rectArea.length=S,a.point.length=M,a.hemi.length=y,a.directionalShadow.length=U,a.directionalShadowMap.length=U,a.pointShadow.length=R,a.pointShadowMap.length=R,a.spotShadow.length=b,a.spotShadowMap.length=b,a.directionalShadowMatrix.length=U,a.pointShadowMatrix.length=R,a.spotLightMatrix.length=b+A-D,a.spotLightMap.length=A,a.numSpotLightShadowsWithMaps=D,a.numLightProbes=N,P.directionalLength=_,P.pointLength=M,P.spotLength=w,P.rectAreaLength=S,P.hemiLength=y,P.numDirectionalShadows=U,P.numPointShadows=R,P.numSpotShadows=b,P.numSpotMaps=A,P.numLightProbes=N,a.version=Pw++)}function p(d,g){let v=0,x=0,_=0,M=0,w=0;const S=g.matrixWorldInverse;for(let y=0,U=d.length;y<U;y++){const R=d[y];if(R.isDirectionalLight){const b=a.directional[v];b.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(S),v++}else if(R.isSpotLight){const b=a.spot[_];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(o),b.direction.transformDirection(S),_++}else if(R.isRectAreaLight){const b=a.rectArea[M];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(S),u.identity(),c.copy(R.matrixWorld),c.premultiply(S),u.extractRotation(c),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(u),b.halfHeight.applyMatrix4(u),M++}else if(R.isPointLight){const b=a.point[x];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(S),x++}else if(R.isHemisphereLight){const b=a.hemi[w];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(S),w++}}}return{setup:h,setupView:p,state:a}}function _1(s){const t=new Bw(s),n=[],a=[];function o(g){d.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function u(g){a.push(g)}function h(){t.setup(n)}function p(g){t.setupView(n,g)}const d={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:u}}function Iw(s){let t=new WeakMap;function n(o,c=0){const u=t.get(o);let h;return u===void 0?(h=new _1(s),t.set(o,[h])):c>=u.length?(h=new _1(s),u.push(h)):h=u[c],h}function a(){t=new WeakMap}return{get:n,dispose:a}}const Fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`;function Gw(s,t,n){let a=new vm;const o=new ie,c=new ie,u=new ln,h=new fE({depthPacking:ZM}),p=new hE,d={},g=n.maxTextureSize,v={[gs]:ii,[ii]:gs,[Dn]:Dn},x=new Ua({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Fw,fragmentShader:Hw}),_=x.clone();_.defines.HORIZONTAL_PASS=1;const M=new Mn;M.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ve(M,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=z1;let y=this.type;this.render=function(D,N,P){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;const T=s.getRenderTarget(),C=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ds),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const W=y!==Ji&&this.type===Ji,K=y===Ji&&this.type!==Ji;for(let Z=0,B=D.length;Z<B;Z++){const G=D[Z],X=G.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const tt=X.getFrameExtents();if(o.multiply(tt),c.copy(X.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/tt.x),o.x=c.x*tt.x,X.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/tt.y),o.y=c.y*tt.y,X.mapSize.y=c.y)),X.map===null||W===!0||K===!0){const q=this.type!==Ji?{minFilter:pi,magFilter:pi}:{};X.map!==null&&X.map.dispose(),X.map=new ar(o.x,o.y,q),X.map.texture.name=G.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const O=X.getViewportCount();for(let q=0;q<O;q++){const nt=X.getViewport(q);u.set(c.x*nt.x,c.y*nt.y,c.x*nt.z,c.y*nt.w),V.viewport(u),X.updateMatrices(G,q),a=X.getFrustum(),b(N,P,X.camera,G,this.type)}X.isPointLightShadow!==!0&&this.type===Ji&&U(X,P),X.needsUpdate=!1}y=this.type,S.needsUpdate=!1,s.setRenderTarget(T,C,F)};function U(D,N){const P=t.update(w);x.defines.VSM_SAMPLES!==D.blurSamples&&(x.defines.VSM_SAMPLES=D.blurSamples,_.defines.VSM_SAMPLES=D.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ar(o.x,o.y)),x.uniforms.shadow_pass.value=D.map.texture,x.uniforms.resolution.value=D.mapSize,x.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(N,null,P,x,w,null),_.uniforms.shadow_pass.value=D.mapPass.texture,_.uniforms.resolution.value=D.mapSize,_.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(N,null,P,_,w,null)}function R(D,N,P,T){let C=null;const F=P.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)C=F;else if(C=P.isPointLight===!0?p:h,s.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const V=C.uuid,W=N.uuid;let K=d[V];K===void 0&&(K={},d[V]=K);let Z=K[W];Z===void 0&&(Z=C.clone(),K[W]=Z,N.addEventListener("dispose",A)),C=Z}if(C.visible=N.visible,C.wireframe=N.wireframe,T===Ji?C.side=N.shadowSide!==null?N.shadowSide:N.side:C.side=N.shadowSide!==null?N.shadowSide:v[N.side],C.alphaMap=N.alphaMap,C.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,C.map=N.map,C.clipShadows=N.clipShadows,C.clippingPlanes=N.clippingPlanes,C.clipIntersection=N.clipIntersection,C.displacementMap=N.displacementMap,C.displacementScale=N.displacementScale,C.displacementBias=N.displacementBias,C.wireframeLinewidth=N.wireframeLinewidth,C.linewidth=N.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const V=s.properties.get(C);V.light=P}return C}function b(D,N,P,T,C){if(D.visible===!1)return;if(D.layers.test(N.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&C===Ji)&&(!D.frustumCulled||a.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,D.matrixWorld);const W=t.update(D),K=D.material;if(Array.isArray(K)){const Z=W.groups;for(let B=0,G=Z.length;B<G;B++){const X=Z[B],tt=K[X.materialIndex];if(tt&&tt.visible){const O=R(D,tt,T,C);D.onBeforeShadow(s,D,N,P,W,O,X),s.renderBufferDirect(P,null,W,O,D,X),D.onAfterShadow(s,D,N,P,W,O,X)}}}else if(K.visible){const Z=R(D,K,T,C);D.onBeforeShadow(s,D,N,P,W,Z,null),s.renderBufferDirect(P,null,W,Z,D,null),D.onAfterShadow(s,D,N,P,W,Z,null)}}const V=D.children;for(let W=0,K=V.length;W<K;W++)b(V[W],N,P,T,C)}function A(D){D.target.removeEventListener("dispose",A);for(const P in d){const T=d[P],C=D.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}const Vw={[fp]:hp,[dp]:gp,[pp]:vp,[ho]:mp,[hp]:fp,[gp]:dp,[vp]:pp,[mp]:ho};function kw(s,t){function n(){let et=!1;const Nt=new ln;let zt=null;const qt=new ln(0,0,0,0);return{setMask:function(Dt){zt!==Dt&&!et&&(s.colorMask(Dt,Dt,Dt,Dt),zt=Dt)},setLocked:function(Dt){et=Dt},setClear:function(Dt,Tt,Qt,de,Fe){Fe===!0&&(Dt*=de,Tt*=de,Qt*=de),Nt.set(Dt,Tt,Qt,de),qt.equals(Nt)===!1&&(s.clearColor(Dt,Tt,Qt,de),qt.copy(Nt))},reset:function(){et=!1,zt=null,qt.set(-1,0,0,0)}}}function a(){let et=!1,Nt=!1,zt=null,qt=null,Dt=null;return{setReversed:function(Tt){if(Nt!==Tt){const Qt=t.get("EXT_clip_control");Tt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Nt=Tt;const de=Dt;Dt=null,this.setClear(de)}},getReversed:function(){return Nt},setTest:function(Tt){Tt?rt(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(Tt){zt!==Tt&&!et&&(s.depthMask(Tt),zt=Tt)},setFunc:function(Tt){if(Nt&&(Tt=Vw[Tt]),qt!==Tt){switch(Tt){case fp:s.depthFunc(s.NEVER);break;case hp:s.depthFunc(s.ALWAYS);break;case dp:s.depthFunc(s.LESS);break;case ho:s.depthFunc(s.LEQUAL);break;case pp:s.depthFunc(s.EQUAL);break;case mp:s.depthFunc(s.GEQUAL);break;case gp:s.depthFunc(s.GREATER);break;case vp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}qt=Tt}},setLocked:function(Tt){et=Tt},setClear:function(Tt){Dt!==Tt&&(Nt&&(Tt=1-Tt),s.clearDepth(Tt),Dt=Tt)},reset:function(){et=!1,zt=null,qt=null,Dt=null,Nt=!1}}}function o(){let et=!1,Nt=null,zt=null,qt=null,Dt=null,Tt=null,Qt=null,de=null,Fe=null;return{setTest:function(Ne){et||(Ne?rt(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(Ne){Nt!==Ne&&!et&&(s.stencilMask(Ne),Nt=Ne)},setFunc:function(Ne,Ri,gn){(zt!==Ne||qt!==Ri||Dt!==gn)&&(s.stencilFunc(Ne,Ri,gn),zt=Ne,qt=Ri,Dt=gn)},setOp:function(Ne,Ri,gn){(Tt!==Ne||Qt!==Ri||de!==gn)&&(s.stencilOp(Ne,Ri,gn),Tt=Ne,Qt=Ri,de=gn)},setLocked:function(Ne){et=Ne},setClear:function(Ne){Fe!==Ne&&(s.clearStencil(Ne),Fe=Ne)},reset:function(){et=!1,Nt=null,zt=null,qt=null,Dt=null,Tt=null,Qt=null,de=null,Fe=null}}}const c=new n,u=new a,h=new o,p=new WeakMap,d=new WeakMap;let g={},v={},x=new WeakMap,_=[],M=null,w=!1,S=null,y=null,U=null,R=null,b=null,A=null,D=null,N=new kt(0,0,0),P=0,T=!1,C=null,F=null,V=null,W=null,K=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=G>=1):X.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=G>=2);let tt=null,O={};const q=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),at=new ln().fromArray(q),_t=new ln().fromArray(nt);function yt(et,Nt,zt,qt){const Dt=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(et,Tt),s.texParameteri(et,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(et,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<zt;Qt++)et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?s.texImage3D(Nt,0,s.RGBA,1,1,qt,0,s.RGBA,s.UNSIGNED_BYTE,Dt):s.texImage2D(Nt+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Dt);return Tt}const Q={};Q[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),h.setClear(0),rt(s.DEPTH_TEST),u.setFunc(ho),Wt(!1),Pt(m_),rt(s.CULL_FACE),he(ds);function rt(et){g[et]!==!0&&(s.enable(et),g[et]=!0)}function vt(et){g[et]!==!1&&(s.disable(et),g[et]=!1)}function Rt(et,Nt){return v[et]!==Nt?(s.bindFramebuffer(et,Nt),v[et]=Nt,et===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Nt),et===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Nt),!0):!1}function wt(et,Nt){let zt=_,qt=!1;if(et){zt=x.get(Nt),zt===void 0&&(zt=[],x.set(Nt,zt));const Dt=et.textures;if(zt.length!==Dt.length||zt[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Qt=Dt.length;Tt<Qt;Tt++)zt[Tt]=s.COLOR_ATTACHMENT0+Tt;zt.length=Dt.length,qt=!0}}else zt[0]!==s.BACK&&(zt[0]=s.BACK,qt=!0);qt&&s.drawBuffers(zt)}function Xt(et){return M!==et?(s.useProgram(et),M=et,!0):!1}const Re={[Ws]:s.FUNC_ADD,[SM]:s.FUNC_SUBTRACT,[MM]:s.FUNC_REVERSE_SUBTRACT};Re[bM]=s.MIN,Re[EM]=s.MAX;const Y={[TM]:s.ZERO,[AM]:s.ONE,[wM]:s.SRC_COLOR,[cp]:s.SRC_ALPHA,[LM]:s.SRC_ALPHA_SATURATE,[UM]:s.DST_COLOR,[CM]:s.DST_ALPHA,[RM]:s.ONE_MINUS_SRC_COLOR,[up]:s.ONE_MINUS_SRC_ALPHA,[NM]:s.ONE_MINUS_DST_COLOR,[DM]:s.ONE_MINUS_DST_ALPHA,[OM]:s.CONSTANT_COLOR,[PM]:s.ONE_MINUS_CONSTANT_COLOR,[zM]:s.CONSTANT_ALPHA,[BM]:s.ONE_MINUS_CONSTANT_ALPHA};function he(et,Nt,zt,qt,Dt,Tt,Qt,de,Fe,Ne){if(et===ds){w===!0&&(vt(s.BLEND),w=!1);return}if(w===!1&&(rt(s.BLEND),w=!0),et!==yM){if(et!==S||Ne!==T){if((y!==Ws||b!==Ws)&&(s.blendEquation(s.FUNC_ADD),y=Ws,b=Ws),Ne)switch(et){case lo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lp:s.blendFunc(s.ONE,s.ONE);break;case g_:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case v_:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case lp:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case g_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case v_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}U=null,R=null,A=null,D=null,N.set(0,0,0),P=0,S=et,T=Ne}return}Dt=Dt||Nt,Tt=Tt||zt,Qt=Qt||qt,(Nt!==y||Dt!==b)&&(s.blendEquationSeparate(Re[Nt],Re[Dt]),y=Nt,b=Dt),(zt!==U||qt!==R||Tt!==A||Qt!==D)&&(s.blendFuncSeparate(Y[zt],Y[qt],Y[Tt],Y[Qt]),U=zt,R=qt,A=Tt,D=Qt),(de.equals(N)===!1||Fe!==P)&&(s.blendColor(de.r,de.g,de.b,Fe),N.copy(de),P=Fe),S=et,T=!1}function ee(et,Nt){et.side===Dn?vt(s.CULL_FACE):rt(s.CULL_FACE);let zt=et.side===ii;Nt&&(zt=!zt),Wt(zt),et.blending===lo&&et.transparent===!1?he(ds):he(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),u.setFunc(et.depthFunc),u.setTest(et.depthTest),u.setMask(et.depthWrite),c.setMask(et.colorWrite);const qt=et.stencilWrite;h.setTest(qt),qt&&(h.setMask(et.stencilWriteMask),h.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),h.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),Yt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(et){C!==et&&(et?s.frontFace(s.CW):s.frontFace(s.CCW),C=et)}function Pt(et){et!==vM?(rt(s.CULL_FACE),et!==F&&(et===m_?s.cullFace(s.BACK):et===_M?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),F=et}function De(et){et!==V&&(B&&s.lineWidth(et),V=et)}function Yt(et,Nt,zt){et?(rt(s.POLYGON_OFFSET_FILL),(W!==Nt||K!==zt)&&(s.polygonOffset(Nt,zt),W=Nt,K=zt)):vt(s.POLYGON_OFFSET_FILL)}function At(et){et?rt(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function lt(et){et===void 0&&(et=s.TEXTURE0+Z-1),tt!==et&&(s.activeTexture(et),tt=et)}function Lt(et,Nt,zt){zt===void 0&&(tt===null?zt=s.TEXTURE0+Z-1:zt=tt);let qt=O[zt];qt===void 0&&(qt={type:void 0,texture:void 0},O[zt]=qt),(qt.type!==et||qt.texture!==Nt)&&(tt!==zt&&(s.activeTexture(zt),tt=zt),s.bindTexture(et,Nt||Q[et]),qt.type=et,qt.texture=Nt)}function H(){const et=O[tt];et!==void 0&&et.type!==void 0&&(s.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function L(){try{s.compressedTexImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function xt(){try{s.texSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function St(){try{s.texSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function dt(){try{s.compressedTexSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Bt(){try{s.compressedTexSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ot(){try{s.texStorage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function $t(){try{s.texStorage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ne(){try{s.texImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ct(){try{s.texImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ht(et){at.equals(et)===!1&&(s.scissor(et.x,et.y,et.z,et.w),at.copy(et))}function se(et){_t.equals(et)===!1&&(s.viewport(et.x,et.y,et.z,et.w),_t.copy(et))}function Jt(et,Nt){let zt=d.get(Nt);zt===void 0&&(zt=new WeakMap,d.set(Nt,zt));let qt=zt.get(et);qt===void 0&&(qt=s.getUniformBlockIndex(Nt,et.name),zt.set(et,qt))}function It(et,Nt){const qt=d.get(Nt).get(et);p.get(Nt)!==qt&&(s.uniformBlockBinding(Nt,qt,et.__bindingPointIndex),p.set(Nt,qt))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},tt=null,O={},v={},x=new WeakMap,_=[],M=null,w=!1,S=null,y=null,U=null,R=null,b=null,A=null,D=null,N=new kt(0,0,0),P=0,T=!1,C=null,F=null,V=null,W=null,K=null,at.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),c.reset(),u.reset(),h.reset()}return{buffers:{color:c,depth:u,stencil:h},enable:rt,disable:vt,bindFramebuffer:Rt,drawBuffers:wt,useProgram:Xt,setBlending:he,setMaterial:ee,setFlipSided:Wt,setCullFace:Pt,setLineWidth:De,setPolygonOffset:Yt,setScissorTest:At,activeTexture:lt,bindTexture:Lt,unbindTexture:H,compressedTexImage2D:L,compressedTexImage3D:ct,texImage2D:ne,texImage3D:Ct,updateUBOMapping:Jt,uniformBlockBinding:It,texStorage2D:Ot,texStorage3D:$t,texSubImage2D:xt,texSubImage3D:St,compressedTexSubImage2D:dt,compressedTexSubImage3D:Bt,scissor:Ht,viewport:se,reset:pe}}function Xw(s,t,n,a,o,c,u){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ie,g=new WeakMap;let v;const x=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(H,L){return _?new OffscreenCanvas(H,L):Fu("canvas")}function w(H,L,ct){let xt=1;const St=Lt(H);if((St.width>ct||St.height>ct)&&(xt=ct/Math.max(St.width,St.height)),xt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){const dt=Math.floor(xt*St.width),Bt=Math.floor(xt*St.height);v===void 0&&(v=M(dt,Bt));const Ot=L?M(dt,Bt):v;return Ot.width=dt,Ot.height=Bt,Ot.getContext("2d").drawImage(H,0,0,dt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+dt+"x"+Bt+")."),Ot}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),H;return H}function S(H){return H.generateMipmaps}function y(H){s.generateMipmap(H)}function U(H){return H.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?s.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(H,L,ct,xt,St=!1){if(H!==null){if(s[H]!==void 0)return s[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let dt=L;if(L===s.RED&&(ct===s.FLOAT&&(dt=s.R32F),ct===s.HALF_FLOAT&&(dt=s.R16F),ct===s.UNSIGNED_BYTE&&(dt=s.R8)),L===s.RED_INTEGER&&(ct===s.UNSIGNED_BYTE&&(dt=s.R8UI),ct===s.UNSIGNED_SHORT&&(dt=s.R16UI),ct===s.UNSIGNED_INT&&(dt=s.R32UI),ct===s.BYTE&&(dt=s.R8I),ct===s.SHORT&&(dt=s.R16I),ct===s.INT&&(dt=s.R32I)),L===s.RG&&(ct===s.FLOAT&&(dt=s.RG32F),ct===s.HALF_FLOAT&&(dt=s.RG16F),ct===s.UNSIGNED_BYTE&&(dt=s.RG8)),L===s.RG_INTEGER&&(ct===s.UNSIGNED_BYTE&&(dt=s.RG8UI),ct===s.UNSIGNED_SHORT&&(dt=s.RG16UI),ct===s.UNSIGNED_INT&&(dt=s.RG32UI),ct===s.BYTE&&(dt=s.RG8I),ct===s.SHORT&&(dt=s.RG16I),ct===s.INT&&(dt=s.RG32I)),L===s.RGB_INTEGER&&(ct===s.UNSIGNED_BYTE&&(dt=s.RGB8UI),ct===s.UNSIGNED_SHORT&&(dt=s.RGB16UI),ct===s.UNSIGNED_INT&&(dt=s.RGB32UI),ct===s.BYTE&&(dt=s.RGB8I),ct===s.SHORT&&(dt=s.RGB16I),ct===s.INT&&(dt=s.RGB32I)),L===s.RGBA_INTEGER&&(ct===s.UNSIGNED_BYTE&&(dt=s.RGBA8UI),ct===s.UNSIGNED_SHORT&&(dt=s.RGBA16UI),ct===s.UNSIGNED_INT&&(dt=s.RGBA32UI),ct===s.BYTE&&(dt=s.RGBA8I),ct===s.SHORT&&(dt=s.RGBA16I),ct===s.INT&&(dt=s.RGBA32I)),L===s.RGB&&(ct===s.UNSIGNED_INT_5_9_9_9_REV&&(dt=s.RGB9_E5),ct===s.UNSIGNED_INT_10F_11F_11F_REV&&(dt=s.R11F_G11F_B10F)),L===s.RGBA){const Bt=St?Bu:Pe.getTransfer(xt);ct===s.FLOAT&&(dt=s.RGBA32F),ct===s.HALF_FLOAT&&(dt=s.RGBA16F),ct===s.UNSIGNED_BYTE&&(dt=Bt===qe?s.SRGB8_ALPHA8:s.RGBA8),ct===s.UNSIGNED_SHORT_4_4_4_4&&(dt=s.RGBA4),ct===s.UNSIGNED_SHORT_5_5_5_1&&(dt=s.RGB5_A1)}return(dt===s.R16F||dt===s.R32F||dt===s.RG16F||dt===s.RG32F||dt===s.RGBA16F||dt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function b(H,L){let ct;return H?L===null||L===nr||L===Il?ct=s.DEPTH24_STENCIL8:L===ia?ct=s.DEPTH32F_STENCIL8:L===Bl&&(ct=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===nr||L===Il?ct=s.DEPTH_COMPONENT24:L===ia?ct=s.DEPTH_COMPONENT32F:L===Bl&&(ct=s.DEPTH_COMPONENT16),ct}function A(H,L){return S(H)===!0||H.isFramebufferTexture&&H.minFilter!==pi&&H.minFilter!==na?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function D(H){const L=H.target;L.removeEventListener("dispose",D),P(L),L.isVideoTexture&&g.delete(L)}function N(H){const L=H.target;L.removeEventListener("dispose",N),C(L)}function P(H){const L=a.get(H);if(L.__webglInit===void 0)return;const ct=H.source,xt=x.get(ct);if(xt){const St=xt[L.__cacheKey];St.usedTimes--,St.usedTimes===0&&T(H),Object.keys(xt).length===0&&x.delete(ct)}a.remove(H)}function T(H){const L=a.get(H);s.deleteTexture(L.__webglTexture);const ct=H.source,xt=x.get(ct);delete xt[L.__cacheKey],u.memory.textures--}function C(H){const L=a.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),a.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(L.__webglFramebuffer[xt]))for(let St=0;St<L.__webglFramebuffer[xt].length;St++)s.deleteFramebuffer(L.__webglFramebuffer[xt][St]);else s.deleteFramebuffer(L.__webglFramebuffer[xt]);L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer[xt])}else{if(Array.isArray(L.__webglFramebuffer))for(let xt=0;xt<L.__webglFramebuffer.length;xt++)s.deleteFramebuffer(L.__webglFramebuffer[xt]);else s.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&s.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&s.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let xt=0;xt<L.__webglColorRenderbuffer.length;xt++)L.__webglColorRenderbuffer[xt]&&s.deleteRenderbuffer(L.__webglColorRenderbuffer[xt]);L.__webglDepthRenderbuffer&&s.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const ct=H.textures;for(let xt=0,St=ct.length;xt<St;xt++){const dt=a.get(ct[xt]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),u.memory.textures--),a.remove(ct[xt])}a.remove(H)}let F=0;function V(){F=0}function W(){const H=F;return H>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+o.maxTextures),F+=1,H}function K(H){const L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function Z(H,L){const ct=a.get(H);if(H.isVideoTexture&&At(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ct.__version!==H.version){const xt=H.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(ct,H,L);return}}else H.isExternalTexture&&(ct.__webglTexture=H.sourceTexture?H.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,ct.__webglTexture,s.TEXTURE0+L)}function B(H,L){const ct=a.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ct.__version!==H.version){Q(ct,H,L);return}n.bindTexture(s.TEXTURE_2D_ARRAY,ct.__webglTexture,s.TEXTURE0+L)}function G(H,L){const ct=a.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ct.__version!==H.version){Q(ct,H,L);return}n.bindTexture(s.TEXTURE_3D,ct.__webglTexture,s.TEXTURE0+L)}function X(H,L){const ct=a.get(H);if(H.version>0&&ct.__version!==H.version){rt(ct,H,L);return}n.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture,s.TEXTURE0+L)}const tt={[yp]:s.REPEAT,[Ks]:s.CLAMP_TO_EDGE,[Sp]:s.MIRRORED_REPEAT},O={[pi]:s.NEAREST,[YM]:s.NEAREST_MIPMAP_NEAREST,[iu]:s.NEAREST_MIPMAP_LINEAR,[na]:s.LINEAR,[fd]:s.LINEAR_MIPMAP_NEAREST,[Qs]:s.LINEAR_MIPMAP_LINEAR},q={[QM]:s.NEVER,[ib]:s.ALWAYS,[JM]:s.LESS,[W1]:s.LEQUAL,[$M]:s.EQUAL,[nb]:s.GEQUAL,[tb]:s.GREATER,[eb]:s.NOTEQUAL};function nt(H,L){if(L.type===ia&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===na||L.magFilter===fd||L.magFilter===iu||L.magFilter===Qs||L.minFilter===na||L.minFilter===fd||L.minFilter===iu||L.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(H,s.TEXTURE_WRAP_S,tt[L.wrapS]),s.texParameteri(H,s.TEXTURE_WRAP_T,tt[L.wrapT]),(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)&&s.texParameteri(H,s.TEXTURE_WRAP_R,tt[L.wrapR]),s.texParameteri(H,s.TEXTURE_MAG_FILTER,O[L.magFilter]),s.texParameteri(H,s.TEXTURE_MIN_FILTER,O[L.minFilter]),L.compareFunction&&(s.texParameteri(H,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(H,s.TEXTURE_COMPARE_FUNC,q[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===pi||L.minFilter!==iu&&L.minFilter!==Qs||L.type===ia&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||a.get(L).__currentAnisotropy){const ct=t.get("EXT_texture_filter_anisotropic");s.texParameterf(H,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,o.getMaxAnisotropy())),a.get(L).__currentAnisotropy=L.anisotropy}}}function at(H,L){let ct=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",D));const xt=L.source;let St=x.get(xt);St===void 0&&(St={},x.set(xt,St));const dt=K(L);if(dt!==H.__cacheKey){St[dt]===void 0&&(St[dt]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ct=!0),St[dt].usedTimes++;const Bt=St[H.__cacheKey];Bt!==void 0&&(St[H.__cacheKey].usedTimes--,Bt.usedTimes===0&&T(L)),H.__cacheKey=dt,H.__webglTexture=St[dt].texture}return ct}function _t(H,L,ct){return Math.floor(Math.floor(H/ct)/L)}function yt(H,L,ct,xt){const dt=H.updateRanges;if(dt.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,ct,xt,L.data);else{dt.sort((Ct,Ht)=>Ct.start-Ht.start);let Bt=0;for(let Ct=1;Ct<dt.length;Ct++){const Ht=dt[Bt],se=dt[Ct],Jt=Ht.start+Ht.count,It=_t(se.start,L.width,4),pe=_t(Ht.start,L.width,4);se.start<=Jt+1&&It===pe&&_t(se.start+se.count-1,L.width,4)===It?Ht.count=Math.max(Ht.count,se.start+se.count-Ht.start):(++Bt,dt[Bt]=se)}dt.length=Bt+1;const Ot=s.getParameter(s.UNPACK_ROW_LENGTH),$t=s.getParameter(s.UNPACK_SKIP_PIXELS),ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,L.width);for(let Ct=0,Ht=dt.length;Ct<Ht;Ct++){const se=dt[Ct],Jt=Math.floor(se.start/4),It=Math.ceil(se.count/4),pe=Jt%L.width,et=Math.floor(Jt/L.width),Nt=It,zt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),s.pixelStorei(s.UNPACK_SKIP_ROWS,et),n.texSubImage2D(s.TEXTURE_2D,0,pe,et,Nt,zt,ct,xt,L.data)}H.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ot),s.pixelStorei(s.UNPACK_SKIP_PIXELS,$t),s.pixelStorei(s.UNPACK_SKIP_ROWS,ne)}}function Q(H,L,ct){let xt=s.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),L.isData3DTexture&&(xt=s.TEXTURE_3D);const St=at(H,L),dt=L.source;n.bindTexture(xt,H.__webglTexture,s.TEXTURE0+ct);const Bt=a.get(dt);if(dt.version!==Bt.__version||St===!0){n.activeTexture(s.TEXTURE0+ct);const Ot=Pe.getPrimaries(Pe.workingColorSpace),$t=L.colorSpace===hs?null:Pe.getPrimaries(L.colorSpace),ne=L.colorSpace===hs||Ot===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Ct=w(L.image,!1,o.maxTextureSize);Ct=lt(L,Ct);const Ht=c.convert(L.format,L.colorSpace),se=c.convert(L.type);let Jt=R(L.internalFormat,Ht,se,L.colorSpace,L.isVideoTexture);nt(xt,L);let It;const pe=L.mipmaps,et=L.isVideoTexture!==!0,Nt=Bt.__version===void 0||St===!0,zt=dt.dataReady,qt=A(L,Ct);if(L.isDepthTexture)Jt=b(L.format===Hl,L.type),Nt&&(et?n.texStorage2D(s.TEXTURE_2D,1,Jt,Ct.width,Ct.height):n.texImage2D(s.TEXTURE_2D,0,Jt,Ct.width,Ct.height,0,Ht,se,null));else if(L.isDataTexture)if(pe.length>0){et&&Nt&&n.texStorage2D(s.TEXTURE_2D,qt,Jt,pe[0].width,pe[0].height);for(let Dt=0,Tt=pe.length;Dt<Tt;Dt++)It=pe[Dt],et?zt&&n.texSubImage2D(s.TEXTURE_2D,Dt,0,0,It.width,It.height,Ht,se,It.data):n.texImage2D(s.TEXTURE_2D,Dt,Jt,It.width,It.height,0,Ht,se,It.data);L.generateMipmaps=!1}else et?(Nt&&n.texStorage2D(s.TEXTURE_2D,qt,Jt,Ct.width,Ct.height),zt&&yt(L,Ct,Ht,se)):n.texImage2D(s.TEXTURE_2D,0,Jt,Ct.width,Ct.height,0,Ht,se,Ct.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){et&&Nt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,qt,Jt,pe[0].width,pe[0].height,Ct.depth);for(let Dt=0,Tt=pe.length;Dt<Tt;Dt++)if(It=pe[Dt],L.format!==Hi)if(Ht!==null)if(et){if(zt)if(L.layerUpdates.size>0){const Qt=j_(It.width,It.height,L.format,L.type);for(const de of L.layerUpdates){const Fe=It.data.subarray(de*Qt/It.data.BYTES_PER_ELEMENT,(de+1)*Qt/It.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,de,It.width,It.height,1,Ht,Fe)}L.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,It.width,It.height,Ct.depth,Ht,It.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Dt,Jt,It.width,It.height,Ct.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?zt&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Dt,0,0,0,It.width,It.height,Ct.depth,Ht,se,It.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Dt,Jt,It.width,It.height,Ct.depth,0,Ht,se,It.data)}else{et&&Nt&&n.texStorage2D(s.TEXTURE_2D,qt,Jt,pe[0].width,pe[0].height);for(let Dt=0,Tt=pe.length;Dt<Tt;Dt++)It=pe[Dt],L.format!==Hi?Ht!==null?et?zt&&n.compressedTexSubImage2D(s.TEXTURE_2D,Dt,0,0,It.width,It.height,Ht,It.data):n.compressedTexImage2D(s.TEXTURE_2D,Dt,Jt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?zt&&n.texSubImage2D(s.TEXTURE_2D,Dt,0,0,It.width,It.height,Ht,se,It.data):n.texImage2D(s.TEXTURE_2D,Dt,Jt,It.width,It.height,0,Ht,se,It.data)}else if(L.isDataArrayTexture)if(et){if(Nt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,qt,Jt,Ct.width,Ct.height,Ct.depth),zt)if(L.layerUpdates.size>0){const Dt=j_(Ct.width,Ct.height,L.format,L.type);for(const Tt of L.layerUpdates){const Qt=Ct.data.subarray(Tt*Dt/Ct.data.BYTES_PER_ELEMENT,(Tt+1)*Dt/Ct.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Tt,Ct.width,Ct.height,1,Ht,se,Qt)}L.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ct.width,Ct.height,Ct.depth,Ht,se,Ct.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Jt,Ct.width,Ct.height,Ct.depth,0,Ht,se,Ct.data);else if(L.isData3DTexture)et?(Nt&&n.texStorage3D(s.TEXTURE_3D,qt,Jt,Ct.width,Ct.height,Ct.depth),zt&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ct.width,Ct.height,Ct.depth,Ht,se,Ct.data)):n.texImage3D(s.TEXTURE_3D,0,Jt,Ct.width,Ct.height,Ct.depth,0,Ht,se,Ct.data);else if(L.isFramebufferTexture){if(Nt)if(et)n.texStorage2D(s.TEXTURE_2D,qt,Jt,Ct.width,Ct.height);else{let Dt=Ct.width,Tt=Ct.height;for(let Qt=0;Qt<qt;Qt++)n.texImage2D(s.TEXTURE_2D,Qt,Jt,Dt,Tt,0,Ht,se,null),Dt>>=1,Tt>>=1}}else if(pe.length>0){if(et&&Nt){const Dt=Lt(pe[0]);n.texStorage2D(s.TEXTURE_2D,qt,Jt,Dt.width,Dt.height)}for(let Dt=0,Tt=pe.length;Dt<Tt;Dt++)It=pe[Dt],et?zt&&n.texSubImage2D(s.TEXTURE_2D,Dt,0,0,Ht,se,It):n.texImage2D(s.TEXTURE_2D,Dt,Jt,Ht,se,It);L.generateMipmaps=!1}else if(et){if(Nt){const Dt=Lt(Ct);n.texStorage2D(s.TEXTURE_2D,qt,Jt,Dt.width,Dt.height)}zt&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ht,se,Ct)}else n.texImage2D(s.TEXTURE_2D,0,Jt,Ht,se,Ct);S(L)&&y(xt),Bt.__version=dt.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function rt(H,L,ct){if(L.image.length!==6)return;const xt=at(H,L),St=L.source;n.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+ct);const dt=a.get(St);if(St.version!==dt.__version||xt===!0){n.activeTexture(s.TEXTURE0+ct);const Bt=Pe.getPrimaries(Pe.workingColorSpace),Ot=L.colorSpace===hs?null:Pe.getPrimaries(L.colorSpace),$t=L.colorSpace===hs||Bt===Ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);const ne=L.isCompressedTexture||L.image[0].isCompressedTexture,Ct=L.image[0]&&L.image[0].isDataTexture,Ht=[];for(let Tt=0;Tt<6;Tt++)!ne&&!Ct?Ht[Tt]=w(L.image[Tt],!0,o.maxCubemapSize):Ht[Tt]=Ct?L.image[Tt].image:L.image[Tt],Ht[Tt]=lt(L,Ht[Tt]);const se=Ht[0],Jt=c.convert(L.format,L.colorSpace),It=c.convert(L.type),pe=R(L.internalFormat,Jt,It,L.colorSpace),et=L.isVideoTexture!==!0,Nt=dt.__version===void 0||xt===!0,zt=St.dataReady;let qt=A(L,se);nt(s.TEXTURE_CUBE_MAP,L);let Dt;if(ne){et&&Nt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,qt,pe,se.width,se.height);for(let Tt=0;Tt<6;Tt++){Dt=Ht[Tt].mipmaps;for(let Qt=0;Qt<Dt.length;Qt++){const de=Dt[Qt];L.format!==Hi?Jt!==null?et?zt&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,de.width,de.height,Jt,de.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,pe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?zt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,de.width,de.height,Jt,It,de.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,pe,de.width,de.height,0,Jt,It,de.data)}}}else{if(Dt=L.mipmaps,et&&Nt){Dt.length>0&&qt++;const Tt=Lt(Ht[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,qt,pe,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Ct){et?zt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Ht[Tt].width,Ht[Tt].height,Jt,It,Ht[Tt].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pe,Ht[Tt].width,Ht[Tt].height,0,Jt,It,Ht[Tt].data);for(let Qt=0;Qt<Dt.length;Qt++){const Fe=Dt[Qt].image[Tt].image;et?zt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,Fe.width,Fe.height,Jt,It,Fe.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,pe,Fe.width,Fe.height,0,Jt,It,Fe.data)}}else{et?zt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Jt,It,Ht[Tt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pe,Jt,It,Ht[Tt]);for(let Qt=0;Qt<Dt.length;Qt++){const de=Dt[Qt];et?zt&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,Jt,It,de.image[Tt]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,pe,Jt,It,de.image[Tt])}}}S(L)&&y(s.TEXTURE_CUBE_MAP),dt.__version=St.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function vt(H,L,ct,xt,St,dt){const Bt=c.convert(ct.format,ct.colorSpace),Ot=c.convert(ct.type),$t=R(ct.internalFormat,Bt,Ot,ct.colorSpace),ne=a.get(L),Ct=a.get(ct);if(Ct.__renderTarget=L,!ne.__hasExternalTextures){const Ht=Math.max(1,L.width>>dt),se=Math.max(1,L.height>>dt);St===s.TEXTURE_3D||St===s.TEXTURE_2D_ARRAY?n.texImage3D(St,dt,$t,Ht,se,L.depth,0,Bt,Ot,null):n.texImage2D(St,dt,$t,Ht,se,0,Bt,Ot,null)}n.bindFramebuffer(s.FRAMEBUFFER,H),Yt(L)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,St,Ct.__webglTexture,0,De(L)):(St===s.TEXTURE_2D||St>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,St,Ct.__webglTexture,dt),n.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(H,L,ct){if(s.bindRenderbuffer(s.RENDERBUFFER,H),L.depthBuffer){const xt=L.depthTexture,St=xt&&xt.isDepthTexture?xt.type:null,dt=b(L.stencilBuffer,St),Bt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ot=De(L);Yt(L)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ot,dt,L.width,L.height):ct?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,dt,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,dt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Bt,s.RENDERBUFFER,H)}else{const xt=L.textures;for(let St=0;St<xt.length;St++){const dt=xt[St],Bt=c.convert(dt.format,dt.colorSpace),Ot=c.convert(dt.type),$t=R(dt.internalFormat,Bt,Ot,dt.colorSpace),ne=De(L);ct&&Yt(L)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,$t,L.width,L.height):Yt(L)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,$t,L.width,L.height):s.renderbufferStorage(s.RENDERBUFFER,$t,L.width,L.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(H,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=a.get(L.depthTexture);xt.__renderTarget=L,(!xt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),Z(L.depthTexture,0);const St=xt.__webglTexture,dt=De(L);if(L.depthTexture.format===Fl)Yt(L)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,St,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,St,0);else if(L.depthTexture.format===Hl)Yt(L)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,St,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Xt(H){const L=a.get(H),ct=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){const xt=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),xt){const St=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,xt.removeEventListener("dispose",St)};xt.addEventListener("dispose",St),L.__depthDisposeCallback=St}L.__boundDepthTexture=xt}if(H.depthTexture&&!L.__autoAllocateDepthBuffer){if(ct)throw new Error("target.depthTexture not supported in Cube render targets");const xt=H.texture.mipmaps;xt&&xt.length>0?wt(L.__webglFramebuffer[0],H):wt(L.__webglFramebuffer,H)}else if(ct){L.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(n.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[xt]),L.__webglDepthbuffer[xt]===void 0)L.__webglDepthbuffer[xt]=s.createRenderbuffer(),Rt(L.__webglDepthbuffer[xt],H,!1);else{const St=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer[xt];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,dt)}}else{const xt=H.texture.mipmaps;if(xt&&xt.length>0?n.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=s.createRenderbuffer(),Rt(L.__webglDepthbuffer,H,!1);else{const St=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=L.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,dt)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(H,L,ct){const xt=a.get(H);L!==void 0&&vt(xt.__webglFramebuffer,H,H.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ct!==void 0&&Xt(H)}function Y(H){const L=H.texture,ct=a.get(H),xt=a.get(L);H.addEventListener("dispose",N);const St=H.textures,dt=H.isWebGLCubeRenderTarget===!0,Bt=St.length>1;if(Bt||(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=L.version,u.memory.textures++),dt){ct.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(L.mipmaps&&L.mipmaps.length>0){ct.__webglFramebuffer[Ot]=[];for(let $t=0;$t<L.mipmaps.length;$t++)ct.__webglFramebuffer[Ot][$t]=s.createFramebuffer()}else ct.__webglFramebuffer[Ot]=s.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ct.__webglFramebuffer=[];for(let Ot=0;Ot<L.mipmaps.length;Ot++)ct.__webglFramebuffer[Ot]=s.createFramebuffer()}else ct.__webglFramebuffer=s.createFramebuffer();if(Bt)for(let Ot=0,$t=St.length;Ot<$t;Ot++){const ne=a.get(St[Ot]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),u.memory.textures++)}if(H.samples>0&&Yt(H)===!1){ct.__webglMultisampledFramebuffer=s.createFramebuffer(),ct.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let Ot=0;Ot<St.length;Ot++){const $t=St[Ot];ct.__webglColorRenderbuffer[Ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ct.__webglColorRenderbuffer[Ot]);const ne=c.convert($t.format,$t.colorSpace),Ct=c.convert($t.type),Ht=R($t.internalFormat,ne,Ct,$t.colorSpace,H.isXRRenderTarget===!0),se=De(H);s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Ht,H.width,H.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ot,s.RENDERBUFFER,ct.__webglColorRenderbuffer[Ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),H.depthBuffer&&(ct.__webglDepthRenderbuffer=s.createRenderbuffer(),Rt(ct.__webglDepthRenderbuffer,H,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){n.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),nt(s.TEXTURE_CUBE_MAP,L);for(let Ot=0;Ot<6;Ot++)if(L.mipmaps&&L.mipmaps.length>0)for(let $t=0;$t<L.mipmaps.length;$t++)vt(ct.__webglFramebuffer[Ot][$t],H,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,$t);else vt(ct.__webglFramebuffer[Ot],H,L,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);S(L)&&y(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Bt){for(let Ot=0,$t=St.length;Ot<$t;Ot++){const ne=St[Ot],Ct=a.get(ne);let Ht=s.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ht=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ht,Ct.__webglTexture),nt(Ht,ne),vt(ct.__webglFramebuffer,H,ne,s.COLOR_ATTACHMENT0+Ot,Ht,0),S(ne)&&y(Ht)}n.unbindTexture()}else{let Ot=s.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ot=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ot,xt.__webglTexture),nt(Ot,L),L.mipmaps&&L.mipmaps.length>0)for(let $t=0;$t<L.mipmaps.length;$t++)vt(ct.__webglFramebuffer[$t],H,L,s.COLOR_ATTACHMENT0,Ot,$t);else vt(ct.__webglFramebuffer,H,L,s.COLOR_ATTACHMENT0,Ot,0);S(L)&&y(Ot),n.unbindTexture()}H.depthBuffer&&Xt(H)}function he(H){const L=H.textures;for(let ct=0,xt=L.length;ct<xt;ct++){const St=L[ct];if(S(St)){const dt=U(H),Bt=a.get(St).__webglTexture;n.bindTexture(dt,Bt),y(dt),n.unbindTexture()}}}const ee=[],Wt=[];function Pt(H){if(H.samples>0){if(Yt(H)===!1){const L=H.textures,ct=H.width,xt=H.height;let St=s.COLOR_BUFFER_BIT;const dt=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=a.get(H),Ot=L.length>1;if(Ot)for(let ne=0;ne<L.length;ne++)n.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);const $t=H.texture.mipmaps;$t&&$t.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ne=0;ne<L.length;ne++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(St|=s.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(St|=s.STENCIL_BUFFER_BIT)),Ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[ne]);const Ct=a.get(L[ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,ct,xt,0,0,ct,xt,St,s.NEAREST),p===!0&&(ee.length=0,Wt.length=0,ee.push(s.COLOR_ATTACHMENT0+ne),H.depthBuffer&&H.resolveDepthBuffer===!1&&(ee.push(dt),Wt.push(dt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Wt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ee))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ot)for(let ne=0;ne<L.length;ne++){n.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[ne]);const Ct=a.get(L[ne]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,Ct,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&p){const L=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[L])}}}function De(H){return Math.min(o.maxSamples,H.samples)}function Yt(H){const L=a.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function At(H){const L=u.render.frame;g.get(H)!==L&&(g.set(H,L),H.update())}function lt(H,L){const ct=H.colorSpace,xt=H.format,St=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ct!==go&&ct!==hs&&(Pe.getTransfer(ct)===qe?(xt!==Hi||St!==ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ct)),L}function Lt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(d.width=H.naturalWidth||H.width,d.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(d.width=H.displayWidth,d.height=H.displayHeight):(d.width=H.width,d.height=H.height),d}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=Z,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=Re,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Yt}function Ww(s,t){function n(a,o=hs){let c;const u=Pe.getTransfer(o);if(a===ra)return s.UNSIGNED_BYTE;if(a===lm)return s.UNSIGNED_SHORT_4_4_4_4;if(a===cm)return s.UNSIGNED_SHORT_5_5_5_1;if(a===H1)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===G1)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===I1)return s.BYTE;if(a===F1)return s.SHORT;if(a===Bl)return s.UNSIGNED_SHORT;if(a===om)return s.INT;if(a===nr)return s.UNSIGNED_INT;if(a===ia)return s.FLOAT;if(a===Wl)return s.HALF_FLOAT;if(a===V1)return s.ALPHA;if(a===k1)return s.RGB;if(a===Hi)return s.RGBA;if(a===Fl)return s.DEPTH_COMPONENT;if(a===Hl)return s.DEPTH_STENCIL;if(a===um)return s.RED;if(a===fm)return s.RED_INTEGER;if(a===X1)return s.RG;if(a===hm)return s.RG_INTEGER;if(a===dm)return s.RGBA_INTEGER;if(a===Cu||a===Du||a===Uu||a===Nu)if(u===qe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Cu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Du)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Uu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Nu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Cu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Du)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Uu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Nu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Mp||a===bp||a===Ep||a===Tp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Mp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===bp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Ep)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Tp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Ap||a===wp||a===Rp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Ap||a===wp)return u===qe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===Rp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Cp||a===Dp||a===Up||a===Np||a===Lp||a===Op||a===Pp||a===zp||a===Bp||a===Ip||a===Fp||a===Hp||a===Gp||a===Vp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===Cp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Dp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Up)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Np)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Lp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Op)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Pp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===zp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Bp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Ip)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Fp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Hp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Gp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Vp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===kp||a===Xp||a===Wp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===kp)return u===qe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Xp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Wp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===qp||a===Yp||a===jp||a===Zp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===qp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Yp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===jp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Zp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Il?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:n}}const qw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yw=`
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

}`;class jw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new ox(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new Ua({vertexShader:qw,fragmentShader:Yw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ve(new La(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zw extends xo{constructor(t,n){super();const a=this;let o=null,c=1,u=null,h="local-floor",p=1,d=null,g=null,v=null,x=null,_=null,M=null;const w=typeof XRWebGLBinding<"u",S=new jw,y={},U=n.getContextAttributes();let R=null,b=null;const A=[],D=[],N=new ie;let P=null;const T=new Bi;T.viewport=new ln;const C=new Bi;C.viewport=new ln;const F=[T,C],V=new gE;let W=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=A[Q];return rt===void 0&&(rt=new Nd,A[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=A[Q];return rt===void 0&&(rt=new Nd,A[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=A[Q];return rt===void 0&&(rt=new Nd,A[Q]=rt),rt.getHandSpace()};function Z(Q){const rt=D.indexOf(Q.inputSource);if(rt===-1)return;const vt=A[rt];vt!==void 0&&(vt.update(Q.inputSource,Q.frame,d||u),vt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){o.removeEventListener("select",Z),o.removeEventListener("selectstart",Z),o.removeEventListener("selectend",Z),o.removeEventListener("squeeze",Z),o.removeEventListener("squeezestart",Z),o.removeEventListener("squeezeend",Z),o.removeEventListener("end",B),o.removeEventListener("inputsourceschange",G);for(let Q=0;Q<A.length;Q++){const rt=D[Q];rt!==null&&(D[Q]=null,A[Q].disconnect(rt))}W=null,K=null,S.reset();for(const Q in y)delete y[Q];t.setRenderTarget(R),_=null,x=null,v=null,o=null,b=null,yt.stop(),a.isPresenting=!1,t.setPixelRatio(P),t.setSize(N.width,N.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){c=Q,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return v===null&&w&&(v=new XRWebGLBinding(o,n)),v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(Q){if(o=Q,o!==null){if(R=t.getRenderTarget(),o.addEventListener("select",Z),o.addEventListener("selectstart",Z),o.addEventListener("selectend",Z),o.addEventListener("squeeze",Z),o.addEventListener("squeezestart",Z),o.addEventListener("squeezeend",Z),o.addEventListener("end",B),o.addEventListener("inputsourceschange",G),U.xrCompatible!==!0&&await n.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(N),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Rt=null,wt=null;U.depth&&(wt=U.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,vt=U.stencil?Hl:Fl,Rt=U.stencil?Il:nr);const Xt={colorFormat:n.RGBA8,depthFormat:wt,scaleFactor:c};v=this.getBinding(),x=v.createProjectionLayer(Xt),o.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),b=new ar(x.textureWidth,x.textureHeight,{format:Hi,type:ra,depthTexture:new rx(x.textureWidth,x.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const vt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};_=new XRWebGLLayer(o,n,vt),o.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),b=new ar(_.framebufferWidth,_.framebufferHeight,{format:Hi,type:ra,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(p),d=null,u=await o.requestReferenceSpace(h),yt.setContext(o),yt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function G(Q){for(let rt=0;rt<Q.removed.length;rt++){const vt=Q.removed[rt],Rt=D.indexOf(vt);Rt>=0&&(D[Rt]=null,A[Rt].disconnect(vt))}for(let rt=0;rt<Q.added.length;rt++){const vt=Q.added[rt];let Rt=D.indexOf(vt);if(Rt===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=D.length){D.push(vt),Rt=Xt;break}else if(D[Xt]===null){D[Xt]=vt,Rt=Xt;break}if(Rt===-1)break}const wt=A[Rt];wt&&wt.connect(vt)}}const X=new J,tt=new J;function O(Q,rt,vt){X.setFromMatrixPosition(rt.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);const Rt=X.distanceTo(tt),wt=rt.projectionMatrix.elements,Xt=vt.projectionMatrix.elements,Re=wt[14]/(wt[10]-1),Y=wt[14]/(wt[10]+1),he=(wt[9]+1)/wt[5],ee=(wt[9]-1)/wt[5],Wt=(wt[8]-1)/wt[0],Pt=(Xt[8]+1)/Xt[0],De=Re*Wt,Yt=Re*Pt,At=Rt/(-Wt+Pt),lt=At*-Wt;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(lt),Q.translateZ(At),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),wt[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Lt=Re+At,H=Y+At,L=De-lt,ct=Yt+(Rt-lt),xt=he*Y/H*Lt,St=ee*Y/H*Lt;Q.projectionMatrix.makePerspective(L,ct,xt,St,Lt,H),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function q(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(o===null)return;let rt=Q.near,vt=Q.far;S.texture!==null&&(S.depthNear>0&&(rt=S.depthNear),S.depthFar>0&&(vt=S.depthFar)),V.near=C.near=T.near=rt,V.far=C.far=T.far=vt,(W!==V.near||K!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,K=V.far),V.layers.mask=Q.layers.mask|6,T.layers.mask=V.layers.mask&3,C.layers.mask=V.layers.mask&5;const Rt=Q.parent,wt=V.cameras;q(V,Rt);for(let Xt=0;Xt<wt.length;Xt++)q(wt[Xt],Rt);wt.length===2?O(V,T,C):V.projectionMatrix.copy(T.projectionMatrix),nt(Q,V,Rt)};function nt(Q,rt,vt){vt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(vt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Gl*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(x===null&&_===null))return p},this.setFoveation=function(Q){p=Q,x!==null&&(x.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(V)},this.getCameraTexture=function(Q){return y[Q]};let at=null;function _t(Q,rt){if(g=rt.getViewerPose(d||u),M=rt,g!==null){const vt=g.views;_!==null&&(t.setRenderTargetFramebuffer(b,_.framebuffer),t.setRenderTarget(b));let Rt=!1;vt.length!==V.cameras.length&&(V.cameras.length=0,Rt=!0);for(let Y=0;Y<vt.length;Y++){const he=vt[Y];let ee=null;if(_!==null)ee=_.getViewport(he);else{const Pt=v.getViewSubImage(x,he);ee=Pt.viewport,Y===0&&(t.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(b))}let Wt=F[Y];Wt===void 0&&(Wt=new Bi,Wt.layers.enable(Y),Wt.viewport=new ln,F[Y]=Wt),Wt.matrix.fromArray(he.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(he.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ee.x,ee.y,ee.width,ee.height),Y===0&&(V.matrix.copy(Wt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Rt===!0&&V.cameras.push(Wt)}const wt=o.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){v=a.getBinding();const Y=v.getDepthInformation(vt[0]);Y&&Y.isValid&&Y.texture&&S.init(Y,o.renderState)}if(wt&&wt.includes("camera-access")&&w){t.state.unbindTexture(),v=a.getBinding();for(let Y=0;Y<vt.length;Y++){const he=vt[Y].camera;if(he){let ee=y[he];ee||(ee=new ox,y[he]=ee);const Wt=v.getCameraImage(he);ee.sourceTexture=Wt}}}}for(let vt=0;vt<A.length;vt++){const Rt=D[vt],wt=A[vt];Rt!==null&&wt!==void 0&&wt.update(Rt,rt,d||u)}at&&at(Q,rt),rt.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:rt}),M=null}const yt=new fx;yt.setAnimationLoop(_t),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}}const Gs=new Vi,Kw=new Ye;function Qw(s,t){function n(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function a(S,y){y.color.getRGB(S.fogColor.value,tx(s)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,U,R,b){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(S,y):y.isMeshToonMaterial?(c(S,y),v(S,y)):y.isMeshPhongMaterial?(c(S,y),g(S,y)):y.isMeshStandardMaterial?(c(S,y),x(S,y),y.isMeshPhysicalMaterial&&_(S,y,b)):y.isMeshMatcapMaterial?(c(S,y),M(S,y)):y.isMeshDepthMaterial?c(S,y):y.isMeshDistanceMaterial?(c(S,y),w(S,y)):y.isMeshNormalMaterial?c(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,U,R):y.isSpriteMaterial?d(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,n(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ii&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,n(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ii&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,n(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,n(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const U=t.get(y),R=U.envMap,b=U.envMapRotation;R&&(S.envMap.value=R,Gs.copy(b),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),S.envMapRotation.value.setFromMatrix4(Kw.makeRotationFromEuler(Gs)),S.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,U,R){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*U,S.scale.value=R*.5,y.map&&(S.map.value=y.map,n(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function _(S,y,U){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ii&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function w(S,y){const U=t.get(y).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function Jw(s,t,n,a){let o={},c={},u=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,R){const b=R.program;a.uniformBlockBinding(U,b)}function d(U,R){let b=o[U.id];b===void 0&&(M(U),b=g(U),o[U.id]=b,U.addEventListener("dispose",S));const A=R.program;a.updateUBOMapping(U,A);const D=t.render.frame;c[U.id]!==D&&(x(U),c[U.id]=D)}function g(U){const R=v();U.__bindingPointIndex=R;const b=s.createBuffer(),A=U.__size,D=U.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,R,b),b}function v(){for(let U=0;U<h;U++)if(u.indexOf(U)===-1)return u.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const R=o[U.id],b=U.uniforms,A=U.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let D=0,N=b.length;D<N;D++){const P=Array.isArray(b[D])?b[D]:[b[D]];for(let T=0,C=P.length;T<C;T++){const F=P[T];if(_(F,D,T,A)===!0){const V=F.__offset,W=Array.isArray(F.value)?F.value:[F.value];let K=0;for(let Z=0;Z<W.length;Z++){const B=W[Z],G=w(B);typeof B=="number"||typeof B=="boolean"?(F.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,V+K,F.__data)):B.isMatrix3?(F.__data[0]=B.elements[0],F.__data[1]=B.elements[1],F.__data[2]=B.elements[2],F.__data[3]=0,F.__data[4]=B.elements[3],F.__data[5]=B.elements[4],F.__data[6]=B.elements[5],F.__data[7]=0,F.__data[8]=B.elements[6],F.__data[9]=B.elements[7],F.__data[10]=B.elements[8],F.__data[11]=0):(B.toArray(F.__data,K),K+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function _(U,R,b,A){const D=U.value,N=R+"_"+b;if(A[N]===void 0)return typeof D=="number"||typeof D=="boolean"?A[N]=D:A[N]=D.clone(),!0;{const P=A[N];if(typeof D=="number"||typeof D=="boolean"){if(P!==D)return A[N]=D,!0}else if(P.equals(D)===!1)return P.copy(D),!0}return!1}function M(U){const R=U.uniforms;let b=0;const A=16;for(let N=0,P=R.length;N<P;N++){const T=Array.isArray(R[N])?R[N]:[R[N]];for(let C=0,F=T.length;C<F;C++){const V=T[C],W=Array.isArray(V.value)?V.value:[V.value];for(let K=0,Z=W.length;K<Z;K++){const B=W[K],G=w(B),X=b%A,tt=X%G.boundary,O=X+tt;b+=tt,O!==0&&A-O<G.storage&&(b+=A-O),V.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=G.storage}}}const D=b%A;return D>0&&(b+=A-D),U.__size=b,U.__cache={},this}function w(U){const R={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(R.boundary=4,R.storage=4):U.isVector2?(R.boundary=8,R.storage=8):U.isVector3||U.isColor?(R.boundary=16,R.storage=12):U.isVector4?(R.boundary=16,R.storage=16):U.isMatrix3?(R.boundary=48,R.storage=48):U.isMatrix4?(R.boundary=64,R.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),R}function S(U){const R=U.target;R.removeEventListener("dispose",S);const b=u.indexOf(R.__bindingPointIndex);u.splice(b,1),s.deleteBuffer(o[R.id]),delete o[R.id],delete c[R.id]}function y(){for(const U in o)s.deleteBuffer(o[U]);u=[],o={},c={}}return{bind:p,update:d,dispose:y}}class $w{constructor(t={}){const{canvas:n=yb(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:d=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let _;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=a.getContextAttributes().alpha}else _=u;const M=new Uint32Array(4),w=new Int32Array(4);let S=null,y=null;const U=[],R=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let A=!1;this._outputColorSpace=Ti;let D=0,N=0,P=null,T=-1,C=null;const F=new ln,V=new ln;let W=null;const K=new kt(0);let Z=0,B=n.width,G=n.height,X=1,tt=null,O=null;const q=new ln(0,0,B,G),nt=new ln(0,0,B,G);let at=!1;const _t=new vm;let yt=!1,Q=!1;const rt=new Ye,vt=new J,Rt=new ln,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function Re(){return P===null?X:1}let Y=a;function he(I,it){return n.getContext(I,it)}try{const I={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:d,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${sm}`),n.addEventListener("webglcontextlost",zt,!1),n.addEventListener("webglcontextrestored",qt,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),Y===null){const it="webgl2";if(Y=he(it,I),Y===null)throw he(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ee,Wt,Pt,De,Yt,At,lt,Lt,H,L,ct,xt,St,dt,Bt,Ot,$t,ne,Ct,Ht,se,Jt,It,pe;function et(){ee=new c2(Y),ee.init(),Jt=new Ww(Y,ee),Wt=new n2(Y,ee,t,Jt),Pt=new kw(Y,ee),Wt.reversedDepthBuffer&&x&&Pt.buffers.depth.setReversed(!0),De=new h2(Y),Yt=new Dw,At=new Xw(Y,ee,Pt,Yt,Wt,Jt,De),lt=new a2(b),Lt=new l2(b),H=new _E(Y),It=new t2(Y,H),L=new u2(Y,H,De,It),ct=new p2(Y,L,H,De),Ct=new d2(Y,Wt,At),Ot=new i2(Yt),xt=new Cw(b,lt,Lt,ee,Wt,It,Ot),St=new Qw(b,Yt),dt=new Nw,Bt=new Iw(ee),ne=new $A(b,lt,Lt,Pt,ct,_,p),$t=new Gw(b,ct,Wt),pe=new Jw(Y,De,Wt,Pt),Ht=new e2(Y,ee,De),se=new f2(Y,ee,De),De.programs=xt.programs,b.capabilities=Wt,b.extensions=ee,b.properties=Yt,b.renderLists=dt,b.shadowMap=$t,b.state=Pt,b.info=De}et();const Nt=new Zw(b,Y);this.xr=Nt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const I=ee.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=ee.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(B,G,!1))},this.getSize=function(I){return I.set(B,G)},this.setSize=function(I,it,mt=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,G=it,n.width=Math.floor(I*X),n.height=Math.floor(it*X),mt===!0&&(n.style.width=I+"px",n.style.height=it+"px"),this.setViewport(0,0,I,it)},this.getDrawingBufferSize=function(I){return I.set(B*X,G*X).floor()},this.setDrawingBufferSize=function(I,it,mt){B=I,G=it,X=mt,n.width=Math.floor(I*mt),n.height=Math.floor(it*mt),this.setViewport(0,0,I,it)},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(q)},this.setViewport=function(I,it,mt,gt){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,it,mt,gt),Pt.viewport(F.copy(q).multiplyScalar(X).round())},this.getScissor=function(I){return I.copy(nt)},this.setScissor=function(I,it,mt,gt){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,it,mt,gt),Pt.scissor(V.copy(nt).multiplyScalar(X).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(I){Pt.setScissorTest(at=I)},this.setOpaqueSort=function(I){tt=I},this.setTransparentSort=function(I){O=I},this.getClearColor=function(I){return I.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(I=!0,it=!0,mt=!0){let gt=0;if(I){let ot=!1;if(P!==null){const Ut=P.texture.format;ot=Ut===dm||Ut===hm||Ut===fm}if(ot){const Ut=P.texture.type,Ft=Ut===ra||Ut===nr||Ut===Bl||Ut===Il||Ut===lm||Ut===cm,jt=ne.getClearColor(),Vt=ne.getClearAlpha(),oe=jt.r,ce=jt.g,te=jt.b;Ft?(M[0]=oe,M[1]=ce,M[2]=te,M[3]=Vt,Y.clearBufferuiv(Y.COLOR,0,M)):(w[0]=oe,w[1]=ce,w[2]=te,w[3]=Vt,Y.clearBufferiv(Y.COLOR,0,w))}else gt|=Y.COLOR_BUFFER_BIT}it&&(gt|=Y.DEPTH_BUFFER_BIT),mt&&(gt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",zt,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),ne.dispose(),dt.dispose(),Bt.dispose(),Yt.dispose(),lt.dispose(),Lt.dispose(),ct.dispose(),It.dispose(),pe.dispose(),xt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",gn),Nt.removeEventListener("sessionend",vn),an.stop()};function zt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=De.autoReset,it=$t.enabled,mt=$t.autoUpdate,gt=$t.needsUpdate,ot=$t.type;et(),De.autoReset=I,$t.enabled=it,$t.autoUpdate=mt,$t.needsUpdate=gt,$t.type=ot}function Dt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){const it=I.target;it.removeEventListener("dispose",Tt),Qt(it)}function Qt(I){de(I),Yt.remove(I)}function de(I){const it=Yt.get(I).programs;it!==void 0&&(it.forEach(function(mt){xt.releaseProgram(mt)}),I.isShaderMaterial&&xt.releaseShaderCache(I))}this.renderBufferDirect=function(I,it,mt,gt,ot,Ut){it===null&&(it=wt);const Ft=ot.isMesh&&ot.matrixWorld.determinant()<0,jt=Oa(I,it,mt,gt,ot);Pt.setMaterial(gt,Ft);let Vt=mt.index,oe=1;if(gt.wireframe===!0){if(Vt=L.getWireframeAttribute(mt),Vt===void 0)return;oe=2}const ce=mt.drawRange,te=mt.attributes.position;let _e=ce.start*oe,Le=(ce.start+ce.count)*oe;Ut!==null&&(_e=Math.max(_e,Ut.start*oe),Le=Math.min(Le,(Ut.start+Ut.count)*oe)),Vt!==null?(_e=Math.max(_e,0),Le=Math.min(Le,Vt.count)):te!=null&&(_e=Math.max(_e,0),Le=Math.min(Le,te.count));const $e=Le-_e;if($e<0||$e===1/0)return;It.setup(ot,gt,jt,mt,Vt);let Ve,xe=Ht;if(Vt!==null&&(Ve=H.get(Vt),xe=se,xe.setIndex(Ve)),ot.isMesh)gt.wireframe===!0?(Pt.setLineWidth(gt.wireframeLinewidth*Re()),xe.setMode(Y.LINES)):xe.setMode(Y.TRIANGLES);else if(ot.isLine){let re=gt.linewidth;re===void 0&&(re=1),Pt.setLineWidth(re*Re()),ot.isLineSegments?xe.setMode(Y.LINES):ot.isLineLoop?xe.setMode(Y.LINE_LOOP):xe.setMode(Y.LINE_STRIP)}else ot.isPoints?xe.setMode(Y.POINTS):ot.isSprite&&xe.setMode(Y.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)Vl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const re=ot._multiDrawStarts,Je=ot._multiDrawCounts,Te=ot._multiDrawCount,zn=Vt?H.get(Vt).bytesPerElement:1,Ci=Yt.get(gt).currentProgram.getUniforms();for(let Xn=0;Xn<Te;Xn++)Ci.setValue(Y,"_gl_DrawID",Xn),xe.render(re[Xn]/zn,Je[Xn])}else if(ot.isInstancedMesh)xe.renderInstances(_e,$e,ot.count);else if(mt.isInstancedBufferGeometry){const re=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Je=Math.min(mt.instanceCount,re);xe.renderInstances(_e,$e,Je)}else xe.render(_e,$e)};function Fe(I,it,mt){I.transparent===!0&&I.side===Dn&&I.forceSinglePass===!1?(I.side=ii,I.needsUpdate=!0,Xi(I,it,mt),I.side=gs,I.needsUpdate=!0,Xi(I,it,mt),I.side=Dn):Xi(I,it,mt)}this.compile=function(I,it,mt=null){mt===null&&(mt=I),y=Bt.get(mt),y.init(it),R.push(y),mt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(it.layers)&&(y.pushLight(ot),ot.castShadow&&y.pushShadow(ot))}),I!==mt&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(it.layers)&&(y.pushLight(ot),ot.castShadow&&y.pushShadow(ot))}),y.setupLights();const gt=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Ut=ot.material;if(Ut)if(Array.isArray(Ut))for(let Ft=0;Ft<Ut.length;Ft++){const jt=Ut[Ft];Fe(jt,mt,ot),gt.add(jt)}else Fe(Ut,mt,ot),gt.add(Ut)}),y=R.pop(),gt},this.compileAsync=function(I,it,mt=null){const gt=this.compile(I,it,mt);return new Promise(ot=>{function Ut(){if(gt.forEach(function(Ft){Yt.get(Ft).currentProgram.isReady()&&gt.delete(Ft)}),gt.size===0){ot(I);return}setTimeout(Ut,10)}ee.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Ne=null;function Ri(I){Ne&&Ne(I)}function gn(){an.stop()}function vn(){an.start()}const an=new fx;an.setAnimationLoop(Ri),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(I){Ne=I,Nt.setAnimationLoop(I),I===null?an.stop():an.start()},Nt.addEventListener("sessionstart",gn),Nt.addEventListener("sessionend",vn),this.render=function(I,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(it),it=Nt.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,it,P),y=Bt.get(I,R.length),y.init(it),R.push(y),rt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),_t.setFromProjectionMatrix(rt,aa,it.reversedDepth),Q=this.localClippingEnabled,yt=Ot.init(this.clippingPlanes,Q),S=dt.get(I,U.length),S.init(),U.push(S),Nt.enabled===!0&&Nt.isPresenting===!0){const Ut=b.xr.getDepthSensingMesh();Ut!==null&&ki(Ut,it,-1/0,b.sortObjects)}ki(I,it,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(tt,O),Xt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Xt&&ne.addToRenderList(S,I),this.info.render.frame++,yt===!0&&Ot.beginShadows();const mt=y.state.shadowsArray;$t.render(mt,I,it),yt===!0&&Ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=S.opaque,ot=S.transmissive;if(y.setupLights(),it.isArrayCamera){const Ut=it.cameras;if(ot.length>0)for(let Ft=0,jt=Ut.length;Ft<jt;Ft++){const Vt=Ut[Ft];Yl(gt,ot,I,Vt)}Xt&&ne.render(I);for(let Ft=0,jt=Ut.length;Ft<jt;Ft++){const Vt=Ut[Ft];or(S,I,Vt,Vt.viewport)}}else ot.length>0&&Yl(gt,ot,I,it),Xt&&ne.render(I),or(S,I,it);P!==null&&N===0&&(At.updateMultisampleRenderTarget(P),At.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(b,I,it),It.resetDefaultState(),T=-1,C=null,R.pop(),R.length>0?(y=R[R.length-1],yt===!0&&Ot.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?S=U[U.length-1]:S=null};function ki(I,it,mt,gt){if(I.visible===!1)return;if(I.layers.test(it.layers)){if(I.isGroup)mt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(it);else if(I.isLight)y.pushLight(I),I.castShadow&&y.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||_t.intersectsSprite(I)){gt&&Rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(rt);const Ft=ct.update(I),jt=I.material;jt.visible&&S.push(I,Ft,jt,mt,Rt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||_t.intersectsObject(I))){const Ft=ct.update(I),jt=I.material;if(gt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Rt.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Rt.copy(Ft.boundingSphere.center)),Rt.applyMatrix4(I.matrixWorld).applyMatrix4(rt)),Array.isArray(jt)){const Vt=Ft.groups;for(let oe=0,ce=Vt.length;oe<ce;oe++){const te=Vt[oe],_e=jt[te.materialIndex];_e&&_e.visible&&S.push(I,Ft,_e,mt,Rt.z,te)}}else jt.visible&&S.push(I,Ft,jt,mt,Rt.z,null)}}const Ut=I.children;for(let Ft=0,jt=Ut.length;Ft<jt;Ft++)ki(Ut[Ft],it,mt,gt)}function or(I,it,mt,gt){const ot=I.opaque,Ut=I.transmissive,Ft=I.transparent;y.setupLightsView(mt),yt===!0&&Ot.setGlobalState(b.clippingPlanes,mt),gt&&Pt.viewport(F.copy(gt)),ot.length>0&&lr(ot,it,mt),Ut.length>0&&lr(Ut,it,mt),Ft.length>0&&lr(Ft,it,mt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Yl(I,it,mt,gt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[gt.id]===void 0&&(y.state.transmissionRenderTarget[gt.id]=new ar(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Wl:ra,minFilter:Qs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const Ut=y.state.transmissionRenderTarget[gt.id],Ft=gt.viewport||F;Ut.setSize(Ft.z*b.transmissionResolutionScale,Ft.w*b.transmissionResolutionScale);const jt=b.getRenderTarget(),Vt=b.getActiveCubeFace(),oe=b.getActiveMipmapLevel();b.setRenderTarget(Ut),b.getClearColor(K),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),Xt&&ne.render(mt);const ce=b.toneMapping;b.toneMapping=ps;const te=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),y.setupLightsView(gt),yt===!0&&Ot.setGlobalState(b.clippingPlanes,gt),lr(I,mt,gt),At.updateMultisampleRenderTarget(Ut),At.updateRenderTargetMipmap(Ut),ee.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Le=0,$e=it.length;Le<$e;Le++){const Ve=it[Le],xe=Ve.object,re=Ve.geometry,Je=Ve.material,Te=Ve.group;if(Je.side===Dn&&xe.layers.test(gt.layers)){const zn=Je.side;Je.side=ii,Je.needsUpdate=!0,bo(xe,mt,gt,re,Je,Te),Je.side=zn,Je.needsUpdate=!0,_e=!0}}_e===!0&&(At.updateMultisampleRenderTarget(Ut),At.updateRenderTargetMipmap(Ut))}b.setRenderTarget(jt,Vt,oe),b.setClearColor(K,Z),te!==void 0&&(gt.viewport=te),b.toneMapping=ce}function lr(I,it,mt){const gt=it.isScene===!0?it.overrideMaterial:null;for(let ot=0,Ut=I.length;ot<Ut;ot++){const Ft=I[ot],jt=Ft.object,Vt=Ft.geometry,oe=Ft.group;let ce=Ft.material;ce.allowOverride===!0&&gt!==null&&(ce=gt),jt.layers.test(mt.layers)&&bo(jt,it,mt,Vt,ce,oe)}}function bo(I,it,mt,gt,ot,Ut){I.onBeforeRender(b,it,mt,gt,ot,Ut),I.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(b,it,mt,gt,I,Ut),ot.transparent===!0&&ot.side===Dn&&ot.forceSinglePass===!1?(ot.side=ii,ot.needsUpdate=!0,b.renderBufferDirect(mt,it,gt,ot,I,Ut),ot.side=gs,ot.needsUpdate=!0,b.renderBufferDirect(mt,it,gt,ot,I,Ut),ot.side=Dn):b.renderBufferDirect(mt,it,gt,ot,I,Ut),I.onAfterRender(b,it,mt,gt,ot,Ut)}function Xi(I,it,mt){it.isScene!==!0&&(it=wt);const gt=Yt.get(I),ot=y.state.lights,Ut=y.state.shadowsArray,Ft=ot.state.version,jt=xt.getParameters(I,ot.state,Ut,it,mt),Vt=xt.getProgramCacheKey(jt);let oe=gt.programs;gt.environment=I.isMeshStandardMaterial?it.environment:null,gt.fog=it.fog,gt.envMap=(I.isMeshStandardMaterial?Lt:lt).get(I.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&I.envMap===null?it.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",Tt),oe=new Map,gt.programs=oe);let ce=oe.get(Vt);if(ce!==void 0){if(gt.currentProgram===ce&&gt.lightsStateVersion===Ft)return oa(I,jt),ce}else jt.uniforms=xt.getUniforms(I),I.onBeforeCompile(jt,b),ce=xt.acquireProgram(jt,Vt),oe.set(Vt,ce),gt.uniforms=jt.uniforms;const te=gt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(te.clippingPlanes=Ot.uniform),oa(I,jt),gt.needsLights=Pa(I),gt.lightsStateVersion=Ft,gt.needsLights&&(te.ambientLightColor.value=ot.state.ambient,te.lightProbe.value=ot.state.probe,te.directionalLights.value=ot.state.directional,te.directionalLightShadows.value=ot.state.directionalShadow,te.spotLights.value=ot.state.spot,te.spotLightShadows.value=ot.state.spotShadow,te.rectAreaLights.value=ot.state.rectArea,te.ltc_1.value=ot.state.rectAreaLTC1,te.ltc_2.value=ot.state.rectAreaLTC2,te.pointLights.value=ot.state.point,te.pointLightShadows.value=ot.state.pointShadow,te.hemisphereLights.value=ot.state.hemi,te.directionalShadowMap.value=ot.state.directionalShadowMap,te.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,te.spotShadowMap.value=ot.state.spotShadowMap,te.spotLightMatrix.value=ot.state.spotLightMatrix,te.spotLightMap.value=ot.state.spotLightMap,te.pointShadowMap.value=ot.state.pointShadowMap,te.pointShadowMatrix.value=ot.state.pointShadowMatrix),gt.currentProgram=ce,gt.uniformsList=null,ce}function cr(I){if(I.uniformsList===null){const it=I.currentProgram.getUniforms();I.uniformsList=Lu.seqWithValue(it.seq,I.uniforms)}return I.uniformsList}function oa(I,it){const mt=Yt.get(I);mt.outputColorSpace=it.outputColorSpace,mt.batching=it.batching,mt.batchingColor=it.batchingColor,mt.instancing=it.instancing,mt.instancingColor=it.instancingColor,mt.instancingMorph=it.instancingMorph,mt.skinning=it.skinning,mt.morphTargets=it.morphTargets,mt.morphNormals=it.morphNormals,mt.morphColors=it.morphColors,mt.morphTargetsCount=it.morphTargetsCount,mt.numClippingPlanes=it.numClippingPlanes,mt.numIntersection=it.numClipIntersection,mt.vertexAlphas=it.vertexAlphas,mt.vertexTangents=it.vertexTangents,mt.toneMapping=it.toneMapping}function Oa(I,it,mt,gt,ot){it.isScene!==!0&&(it=wt),At.resetTextureUnits();const Ut=it.fog,Ft=gt.isMeshStandardMaterial?it.environment:null,jt=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:go,Vt=(gt.isMeshStandardMaterial?Lt:lt).get(gt.envMap||Ft),oe=gt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ce=!!mt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),te=!!mt.morphAttributes.position,_e=!!mt.morphAttributes.normal,Le=!!mt.morphAttributes.color;let $e=ps;gt.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($e=b.toneMapping);const Ve=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,xe=Ve!==void 0?Ve.length:0,re=Yt.get(gt),Je=y.state.lights;if(yt===!0&&(Q===!0||I!==C)){const sn=I===C&&gt.id===T;Ot.setState(gt,I,sn)}let Te=!1;gt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Je.state.version||re.outputColorSpace!==jt||ot.isBatchedMesh&&re.batching===!1||!ot.isBatchedMesh&&re.batching===!0||ot.isBatchedMesh&&re.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&re.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&re.instancing===!1||!ot.isInstancedMesh&&re.instancing===!0||ot.isSkinnedMesh&&re.skinning===!1||!ot.isSkinnedMesh&&re.skinning===!0||ot.isInstancedMesh&&re.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&re.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&re.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&re.instancingMorph===!1&&ot.morphTexture!==null||re.envMap!==Vt||gt.fog===!0&&re.fog!==Ut||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Ot.numPlanes||re.numIntersection!==Ot.numIntersection)||re.vertexAlphas!==oe||re.vertexTangents!==ce||re.morphTargets!==te||re.morphNormals!==_e||re.morphColors!==Le||re.toneMapping!==$e||re.morphTargetsCount!==xe)&&(Te=!0):(Te=!0,re.__version=gt.version);let zn=re.currentProgram;Te===!0&&(zn=Xi(gt,it,ot));let Ci=!1,Xn=!1,bn=!1;const je=zn.getUniforms(),Wn=re.uniforms;if(Pt.useProgram(zn.program)&&(Ci=!0,Xn=!0,bn=!0),gt.id!==T&&(T=gt.id,Xn=!0),Ci||C!==I){Pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),je.setValue(Y,"projectionMatrix",I.projectionMatrix),je.setValue(Y,"viewMatrix",I.matrixWorldInverse);const Un=je.map.cameraPosition;Un!==void 0&&Un.setValue(Y,vt.setFromMatrixPosition(I.matrixWorld)),Wt.logarithmicDepthBuffer&&je.setValue(Y,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&je.setValue(Y,"isOrthographic",I.isOrthographicCamera===!0),C!==I&&(C=I,Xn=!0,bn=!0)}if(ot.isSkinnedMesh){je.setOptional(Y,ot,"bindMatrix"),je.setOptional(Y,ot,"bindMatrixInverse");const sn=ot.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),je.setValue(Y,"boneTexture",sn.boneTexture,At))}ot.isBatchedMesh&&(je.setOptional(Y,ot,"batchingTexture"),je.setValue(Y,"batchingTexture",ot._matricesTexture,At),je.setOptional(Y,ot,"batchingIdTexture"),je.setValue(Y,"batchingIdTexture",ot._indirectTexture,At),je.setOptional(Y,ot,"batchingColorTexture"),ot._colorsTexture!==null&&je.setValue(Y,"batchingColorTexture",ot._colorsTexture,At));const Bn=mt.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Ct.update(ot,mt,zn),(Xn||re.receiveShadow!==ot.receiveShadow)&&(re.receiveShadow=ot.receiveShadow,je.setValue(Y,"receiveShadow",ot.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(Wn.envMap.value=Vt,Wn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&it.environment!==null&&(Wn.envMapIntensity.value=it.environmentIntensity),Xn&&(je.setValue(Y,"toneMappingExposure",b.toneMappingExposure),re.needsLights&&xs(Wn,bn),Ut&&gt.fog===!0&&St.refreshFogUniforms(Wn,Ut),St.refreshMaterialUniforms(Wn,gt,X,G,y.state.transmissionRenderTarget[I.id]),Lu.upload(Y,cr(re),Wn,At)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(Lu.upload(Y,cr(re),Wn,At),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&je.setValue(Y,"center",ot.center),je.setValue(Y,"modelViewMatrix",ot.modelViewMatrix),je.setValue(Y,"normalMatrix",ot.normalMatrix),je.setValue(Y,"modelMatrix",ot.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const sn=gt.uniformsGroups;for(let Un=0,ur=sn.length;Un<ur;Un++){const Qn=sn[Un];pe.update(Qn,zn),pe.bind(Qn,zn)}}return zn}function xs(I,it){I.ambientLightColor.needsUpdate=it,I.lightProbe.needsUpdate=it,I.directionalLights.needsUpdate=it,I.directionalLightShadows.needsUpdate=it,I.pointLights.needsUpdate=it,I.pointLightShadows.needsUpdate=it,I.spotLights.needsUpdate=it,I.spotLightShadows.needsUpdate=it,I.rectAreaLights.needsUpdate=it,I.hemisphereLights.needsUpdate=it}function Pa(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,it,mt){const gt=Yt.get(I);gt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Yt.get(I.texture).__webglTexture=it,Yt.get(I.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:mt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,it){const mt=Yt.get(I);mt.__webglFramebuffer=it,mt.__useDefaultFramebuffer=it===void 0};const hn=Y.createFramebuffer();this.setRenderTarget=function(I,it=0,mt=0){P=I,D=it,N=mt;let gt=!0,ot=null,Ut=!1,Ft=!1;if(I){const Vt=Yt.get(I);if(Vt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(Y.FRAMEBUFFER,null),gt=!1;else if(Vt.__webglFramebuffer===void 0)At.setupRenderTarget(I);else if(Vt.__hasExternalTextures)At.rebindTextures(I,Yt.get(I.texture).__webglTexture,Yt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const te=I.depthTexture;if(Vt.__boundDepthTexture!==te){if(te!==null&&Yt.has(te)&&(I.width!==te.image.width||I.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(I)}}const oe=I.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ft=!0);const ce=Yt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[it])?ot=ce[it][mt]:ot=ce[it],Ut=!0):I.samples>0&&At.useMultisampledRTT(I)===!1?ot=Yt.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?ot=ce[mt]:ot=ce,F.copy(I.viewport),V.copy(I.scissor),W=I.scissorTest}else F.copy(q).multiplyScalar(X).floor(),V.copy(nt).multiplyScalar(X).floor(),W=at;if(mt!==0&&(ot=hn),Pt.bindFramebuffer(Y.FRAMEBUFFER,ot)&&gt&&Pt.drawBuffers(I,ot),Pt.viewport(F),Pt.scissor(V),Pt.setScissorTest(W),Ut){const Vt=Yt.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+it,Vt.__webglTexture,mt)}else if(Ft){const Vt=it;for(let oe=0;oe<I.textures.length;oe++){const ce=Yt.get(I.textures[oe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+oe,ce.__webglTexture,mt,Vt)}}else if(I!==null&&mt!==0){const Vt=Yt.get(I.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Vt.__webglTexture,mt)}T=-1},this.readRenderTargetPixels=function(I,it,mt,gt,ot,Ut,Ft,jt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt){Pt.bindFramebuffer(Y.FRAMEBUFFER,Vt);try{const oe=I.textures[jt],ce=oe.format,te=oe.type;if(!Wt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=I.width-gt&&mt>=0&&mt<=I.height-ot&&(I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+jt),Y.readPixels(it,mt,gt,ot,Jt.convert(ce),Jt.convert(te),Ut))}finally{const oe=P!==null?Yt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(I,it,mt,gt,ot,Ut,Ft,jt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Vt=Vt[Ft]),Vt)if(it>=0&&it<=I.width-gt&&mt>=0&&mt<=I.height-ot){Pt.bindFramebuffer(Y.FRAMEBUFFER,Vt);const oe=I.textures[jt],ce=oe.format,te=oe.type;if(!Wt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,_e),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ut.byteLength,Y.STREAM_READ),I.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+jt),Y.readPixels(it,mt,gt,ot,Jt.convert(ce),Jt.convert(te),0);const Le=P!==null?Yt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,Le);const $e=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Sb(Y,$e,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,_e),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ut),Y.deleteBuffer(_e),Y.deleteSync($e),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,it=null,mt=0){const gt=Math.pow(2,-mt),ot=Math.floor(I.image.width*gt),Ut=Math.floor(I.image.height*gt),Ft=it!==null?it.x:0,jt=it!==null?it.y:0;At.setTexture2D(I,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,mt,0,0,Ft,jt,ot,Ut),Pt.unbindTexture()};const jl=Y.createFramebuffer(),Zl=Y.createFramebuffer();this.copyTextureToTexture=function(I,it,mt=null,gt=null,ot=0,Ut=null){Ut===null&&(ot!==0?(Vl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ut=ot,ot=0):Ut=0);let Ft,jt,Vt,oe,ce,te,_e,Le,$e;const Ve=I.isCompressedTexture?I.mipmaps[Ut]:I.image;if(mt!==null)Ft=mt.max.x-mt.min.x,jt=mt.max.y-mt.min.y,Vt=mt.isBox3?mt.max.z-mt.min.z:1,oe=mt.min.x,ce=mt.min.y,te=mt.isBox3?mt.min.z:0;else{const Bn=Math.pow(2,-ot);Ft=Math.floor(Ve.width*Bn),jt=Math.floor(Ve.height*Bn),I.isDataArrayTexture?Vt=Ve.depth:I.isData3DTexture?Vt=Math.floor(Ve.depth*Bn):Vt=1,oe=0,ce=0,te=0}gt!==null?(_e=gt.x,Le=gt.y,$e=gt.z):(_e=0,Le=0,$e=0);const xe=Jt.convert(it.format),re=Jt.convert(it.type);let Je;it.isData3DTexture?(At.setTexture3D(it,0),Je=Y.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(At.setTexture2DArray(it,0),Je=Y.TEXTURE_2D_ARRAY):(At.setTexture2D(it,0),Je=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,it.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,it.unpackAlignment);const Te=Y.getParameter(Y.UNPACK_ROW_LENGTH),zn=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ci=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Xn=Y.getParameter(Y.UNPACK_SKIP_ROWS),bn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ve.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ve.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,oe),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,ce),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,te);const je=I.isDataArrayTexture||I.isData3DTexture,Wn=it.isDataArrayTexture||it.isData3DTexture;if(I.isDepthTexture){const Bn=Yt.get(I),sn=Yt.get(it),Un=Yt.get(Bn.__renderTarget),ur=Yt.get(sn.__renderTarget);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,Un.__webglFramebuffer),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ur.__webglFramebuffer);for(let Qn=0;Qn<Vt;Qn++)je&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Yt.get(I).__webglTexture,ot,te+Qn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Yt.get(it).__webglTexture,Ut,$e+Qn)),Y.blitFramebuffer(oe,ce,Ft,jt,_e,Le,Ft,jt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||Yt.has(I)){const Bn=Yt.get(I),sn=Yt.get(it);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,jl),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Zl);for(let Un=0;Un<Vt;Un++)je?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Bn.__webglTexture,ot,te+Un):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Bn.__webglTexture,ot),Wn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,sn.__webglTexture,Ut,$e+Un):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,sn.__webglTexture,Ut),ot!==0?Y.blitFramebuffer(oe,ce,Ft,jt,_e,Le,Ft,jt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Wn?Y.copyTexSubImage3D(Je,Ut,_e,Le,$e+Un,oe,ce,Ft,jt):Y.copyTexSubImage2D(Je,Ut,_e,Le,oe,ce,Ft,jt);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Wn?I.isDataTexture||I.isData3DTexture?Y.texSubImage3D(Je,Ut,_e,Le,$e,Ft,jt,Vt,xe,re,Ve.data):it.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,Ut,_e,Le,$e,Ft,jt,Vt,xe,Ve.data):Y.texSubImage3D(Je,Ut,_e,Le,$e,Ft,jt,Vt,xe,re,Ve):I.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ut,_e,Le,Ft,jt,xe,re,Ve.data):I.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ut,_e,Le,Ve.width,Ve.height,xe,Ve.data):Y.texSubImage2D(Y.TEXTURE_2D,Ut,_e,Le,Ft,jt,xe,re,Ve);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Te),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,zn),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ci),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Xn),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,bn),Ut===0&&it.generateMipmaps&&Y.generateMipmap(Je),Pt.unbindTexture()},this.initRenderTarget=function(I){Yt.get(I).__webglFramebuffer===void 0&&At.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?At.setTextureCube(I,0):I.isData3DTexture?At.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?At.setTexture2DArray(I,0):At.setTexture2D(I,0),Pt.unbindTexture()},this.resetState=function(){D=0,N=0,P=null,Pt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),n.unpackColorSpace=Pe._getUnpackColorSpace()}}const x1=J,{sin:Tl,PI:t3}=Math,e3=t3*2;function Vu(s,...t){for(const n of["position","normal"])s.morphAttributes[n]=t.map(a=>a.getAttribute(n));return s}function Js(s,t,n,a=[],o=1,c=a.length?188:44){const u=a.length?24:12,h=new rr(s,c,t,u),{position:p,normal:d,uv:g}=h.attributes,v=new x1,x=new x1;for(let _=0;_<p.count;_++){const M=g.getX(_),w=g.getY(_)*e3+M*1.8,S=a.reduce((b,A)=>b+.21*Math.exp(-(((M-A)/.012)**2)),0),y=.09*Tl(6*w+Tl(15*M))+.043*Tl(11*w-32*M)+.065*Tl(M*c*1.8+2*w)+.047*Tl(M*c*.83),U=o<1?1-Ie.smoothstep(M,o,1):1,R=(1-M*.54+S+n*y*.7)*U;v.fromBufferAttribute(p,_).addScaledVector(x.fromBufferAttribute(d,_),t*(R-1)),p.setXYZ(_,v.x,v.y,v.z)}h.computeVertexNormals();for(let _=0;_<p.count;_+=u+1)x.fromBufferAttribute(d,_).add(v.fromBufferAttribute(d,_+u)).normalize(),d.setXYZ(_,x.x,x.y,x.z),d.setXYZ(_+u,x.x,x.y,x.z);return h}function Ii(s,t=32,n=38){const a=new La(2,1,t,n),{position:o,uv:c}=a.attributes;for(let u=0;u<o.count;u++){const h=s(c.getY(u),c.getX(u)*2-1);o.setXYZ(u,h.x,h.y,h.z)}return a.computeVertexNormals(),a}const Jp={Moonveil:[[0,"Sprout"],[10,"Leaves"],[19,"Stem"],[29,"Bud"],[43,"Bloom"],[58,"Wilt"],[72,"Capsule"]],Silverfrond:[[0,"Crown"],[10,"Curl"],[23,"Fronds"],[42,"Unfurl"],[53,"Canopy"],[72,"Bronze"]]},uo=72;function n3(s,t){let n=Jp[s][0][1];for(const[a,o]of Jp[s])a<=t&&(n=o);return n}function Cn(s,t,n){const a=Math.max(0,Math.min(1,(s-t)/(n-t)));return a*a*(3-2*a)}function y1(s,t){const n=Math.max(0,Math.min(1,s/t));return .8*n+.2*Cn(n,0,1)}function gx(s){const t=Math.ceil(s.leaves/2);return Array.from({length:t+1},(n,a)=>{const o=(a-1)/(t-1);return{pair:a,node:a===0?.065:.106+.124*o,born:a===0?-4:a===1?4:11+6*(a-2)/Math.max(1,t-2),length:a===0?.44:a===1?.94:1.48+.24*o,stalk:a===0?.1:a===1?.17:.21+.1*o}})}function i3(s,t,n=0){const a=Math.max(0,Math.min(t,uo)),o=gx(s);let c=o[0].node;for(let p=1;p<o.length;p++){const d=o[p-1];c+=(o[p].node-d.node)*Cn(a,Math.max(1,d.born),o[p].born)}c+=(1-o[o.length-1].node)*Cn(a,17,32);const u=Array.from({length:s.leaves+2},(p,d)=>{const{pair:g,born:v}=o[Math.floor(d/2)],x=Cn(a,v,v+8)*(g?1:1-Cn(a,17,24)),_=g/(o.length-1),M=g?Cn(a,48+14*_,67+11*_):Cn(a,13,22);return{size:x,dry:M,droop:.88*M+.64*n*(1-M)}}),h=Array.from({length:s.blooms},(p,d)=>{const g=a-d*4*(1-Cn(a,60,uo)),v=Cn(g,51,63);return{branch:Cn(g,21,32),bud:Cn(g,23,35),open:Cn(g,30,40+s.layers),dry:v,droop:v*.72+n*(1-v)*.53,shed:Cn(g,57,67),fruit:Cn(g,57,71)}});return{height:c,leaves:u,blooms:h,stemDry:Cn(a,58,76)}}function a3(s,t,n=0){const a=Math.max(0,Math.min(t,uo));return{fronds:Array.from({length:s.fronds},(c,u)=>{const p=11+23*Math.min(2*u,2*(s.fronds-1-u)+1)/(s.fronds-1),d=Cn(a-p,45,61);return{size:Cn(a-p,0,2),open:y1(a-p-2,16),dry:d,droop:.32*d+.24*n*(1-d)}}),thirst:n,crown:.47+.53*Cn(a,0,20),opening:y1(a,48)}}function s3(s,t=!1){const n=s[0].index!==null,a=new Set(Object.keys(s[0].attributes)),o=new Set(Object.keys(s[0].morphAttributes)),c={},u={},h=s[0].morphTargetsRelative,p=new Mn;let d=0;for(let g=0;g<s.length;++g){const v=s[g];let x=0;if(n!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in v.attributes){if(!a.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;c[_]===void 0&&(c[_]=[]),c[_].push(v.attributes[_]),x++}if(x!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(h!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in v.morphAttributes){if(!o.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;u[_]===void 0&&(u[_]=[]),u[_].push(v.morphAttributes[_])}if(t){let _;if(n)_=v.index.count;else if(v.attributes.position!==void 0)_=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;p.addGroup(d,_,g),d+=_}}if(n){let g=0;const v=[];for(let x=0;x<s.length;++x){const _=s[x].index;for(let M=0;M<_.count;++M)v.push(_.getX(M)+g);g+=s[x].attributes.position.count}p.setIndex(v)}for(const g in c){const v=S1(c[g]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;p.setAttribute(g,v)}for(const g in u){const v=u[g][0].length;if(v===0)break;p.morphAttributes=p.morphAttributes||{},p.morphAttributes[g]=[];for(let x=0;x<v;++x){const _=[];for(let w=0;w<u[g].length;++w)_.push(u[g][w][x]);const M=S1(_);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;p.morphAttributes[g].push(M)}}return p}function S1(s){let t,n,a,o=-1,c=0;for(let d=0;d<s.length;++d){const g=s[d];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=g.itemSize),n!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=g.normalized),a!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=g.gpuType),o!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=g.count*n}const u=new t(c),h=new mi(u,n,a);let p=0;for(let d=0;d<s.length;++d){const g=s[d];if(g.isInterleavedBufferAttribute){const v=p/n;for(let x=0,_=g.count;x<_;x++)for(let M=0;M<n;M++){const w=g.getComponent(x,M);h.setComponent(x+v,M,w)}}else u.set(g.array,p);p+=g.count*n}return o!==void 0&&(h.gpuType=o),h}const di=J,Xd=new di(0,0,1);function r3(s){const n=o=>17*(Math.sqrt(1.025)-Math.sqrt(1.025-o)),a=[new di];for(let o=0;o<512;o++){const c=n((o+.5)/512);a.push(a[o].clone().addScaledVector(new di(Math.sin(c),Math.cos(c),0),s/512))}return(o,c,u,h)=>{const p=o*512,d=Math.min(511,Math.max(0,Math.floor(p))),g=n(Ie.clamp(o,0,1));return h.lerpVectors(a[d],a[d+1],p-d),h.x+=u*Math.cos(g),h.y-=u*Math.sin(g),h.z=c,h}}function M1(s,t,n){const a=s.getLengths(),o=s.getLength(),c=r3(o),u=[],h=new Ye,p=new di,d=new di,g=new di,v=new di,x=new di,_=new di,M=new di,w=R=>1.07*(1-Ie.smoothstep(R,.94,1)),S=.24;function y(R,b){const{position:A}=R.attributes,D=A.clone(),N=A.clone(),P=new Float32Array(A.count),T=A.clone(),C=A.clone(),F=A.clone();for(const{first:V,count:W,t:K,twist:Z=0}of b){const B=K*(a.length-1),G=Math.min(a.length-2,Math.floor(B)),X=Ie.lerp(a[G],a[G+1],B-G)/o,tt=s.getPoint(K),O=s.getTangent(K),q=new di().crossVectors(Xd,O).normalize().applyAxisAngle(O,Z),nt=new di().crossVectors(O,q);for(let at=V;at<V+W;at++){_.fromBufferAttribute(D,at).sub(tt);const _t=X+_.dot(O)/o,yt=_.dot(q),Q=_.dot(nt);P[at]=_t,c(_t,t*yt,t*Q,M),N.setXYZ(at,M.x,M.y,M.z);const rt=Ie.clamp(_t,0,1);s.getPointAt(rt,p),s.getTangentAt(rt,d),p.addScaledVector(d,(_t-rt)*o),g.crossVectors(Xd,d).normalize(),v.crossVectors(d,g),_.copy(g).multiplyScalar(yt).addScaledVector(v,Q),T.setXYZ(at,_.x,_.y,_.z),M.crossVectors(d,_),C.setXYZ(at,M.x,M.y,M.z),M.fromBufferAttribute(D,at).sub(p).sub(_),F.setXYZ(at,M.x,M.y,M.z)}}u.push(V=>{for(let W=0;W<A.count;W++){const K=P[W];if(V===1||K<=V-S)M.fromBufferAttribute(D,W);else if(K>=V)M.fromBufferAttribute(N,W).applyMatrix4(h);else{const Z=1-Ie.smoothstep(V-K,0,Math.min(S,1-K)),B=w(K)*Z;M.fromBufferAttribute(D,W).addScaledVector(_.fromBufferAttribute(T,W),Math.cos(B)-1).addScaledVector(_.fromBufferAttribute(C,W),Math.sin(B)).addScaledVector(_.fromBufferAttribute(F,W),-Z)}A.setXYZ(W,M.x,M.y,M.z)}A.needsUpdate=!0,R.computeVertexNormals(),R.boundingSphere=null,R.boundingBox=null})}let U=-1;return{bind:y,shaft(R){const{tubularSegments:b,radialSegments:A}=R.parameters,D=A+1;y(R,Array.from({length:b+1},(N,P)=>({first:P*D,count:D,t:s.getUtoTmapping(P/b,0)})))},open(R){const b=n+(1-n)*R;if(R===U)return b;U=R,c(b,0,0,x);const A=c(b,0,1,new di).sub(x);s.getTangentAt(b,d),g.crossVectors(Xd,d).normalize().applyAxisAngle(d,w(b)).multiplyScalar(t),v.crossVectors(d,g);const D=v.clone().multiplyScalar(A.x).addScaledVector(d,-A.y),N=v.clone().multiplyScalar(A.y).addScaledVector(d,A.x);return h.makeBasis(D,N,g),h.setPosition(s.getPointAt(b,p).sub(x.applyMatrix4(h))),u.forEach(P=>P(b)),b}}}function ku(s){const t=s.clone();return t.uniforms.veins=s.uniforms.veins,t.uniforms.light=s.uniforms.light,t}function o3(){const s=cn(4),t=document.createElement("canvas");t.width=t.height=1024;const n=t.getContext("2d");n.strokeStyle="white",n.lineCap="round";function a(o,c,u,h,p){if(n.globalAlpha=[.34,.53,.74][p],n.lineWidth=[.9,1.6,2.8][p],n.beginPath(),n.moveTo(o,c),n.quadraticCurveTo(o+u*.25,c+h*.8,o+u,c+h),n.stroke(),!!p)for(let d=0;d<(p===2?8:3);d++){const g=.04+s()*.84;a(o+u*(.5*g+.5*g*g),c+h*(1.6*g-.6*g*g),u*(.08+s()*.36),h*(.25+s()*.36),p-1)}}for(const o of[-1,1])for(let c=0;c<15;c++)a(512,1080-(c+s()*.4)*70,o*(445+s()*80),-240+s()*120,2);n.fillStyle="white";for(let o=0;o<6500;o++)n.globalAlpha=s()*.65,n.beginPath(),n.arc(s()*1024,s()*1024,s()**3*2.8,0,Math.PI*2),n.fill();return new sx(t)}function fo(s,t,n,a){const o=(d,g,v)=>new kt().setHSL((c+d)/360,g,v),{hue:c,silk:u,glow:h}=s.family==="Moonveil"?s:{hue:0,silk:0,glow:0},p=t==="petal"&&u>75;return new Ua({lights:!0,uniforms:{...ex.clone(Gt.lights),fernTone:{value:s.family==="Silverfrond"?new J(s.silver/100,s.bronze/100,1):new J},veins:{value:n},stem:{value:t==="stem"},petal:{value:t==="petal"},light:a,base:{value:o(-12,.53,.31)},middle:{value:o(13,.43,.7)},tip:{value:o(76,.52,.79)},glow:{value:h*.01},silk:{value:u*.01},decay:{value:0}},side:Dn,transparent:p,depthWrite:!p,forceSinglePass:!0,vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      #include <morphtarget_pars_vertex>
      varying vec2 coord;
      varying vec3 n, view;
      void main() {
        coord = uv;
        vec3 objectNormal = normal;
        vec3 transformed = position;
        #include <morphnormal_vertex>
        #include <morphtarget_vertex>
        n = normalMatrix * objectNormal;
        vec3 transformedNormal = normalize(n);
        vec4 worldPosition = modelMatrix * vec4(transformed,1.);
        #include <shadowmap_vertex>
        view = (modelViewMatrix * vec4(transformed,1.)).xyz;
        gl_Position = projectionMatrix * vec4(view,1.);
      }
    `,fragmentShader:`
      #include <common>
      #include <packing>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      varying vec2 coord;
      varying vec3 n, view;
      uniform sampler2D veins;
      uniform bool stem, petal;
      uniform vec3 base, middle, tip, fernTone;
      uniform float glow, silk, light, decay;

      // A height field in model units keeps fine veins visible from raking angles.
      vec3 bump(vec3 normal, float h) {
        vec3 dx = dFdx(view), dy = dFdy(view);
        vec3 a = cross(dy,normal), b = cross(normal,dx);
        float det = dot(dx,a);
        vec3 grad = (dFdx(h)*a + dFdy(h)*b) / max(abs(det),.0000001);
        return normalize(normal - sign(det) * grad / (1. + length(grad)*2.));
      }
      void main() {
        vec3 N = normalize(n);
        if (N.z < 0.) N = -N;
        float t = coord.y;
        float x = 2. * coord.x - 1.;
        float ax = abs(x);
        float pattern = texture2D(veins,coord).a;
        float edge = 1. - smoothstep(.0,.046, min(1. - ax, (1. - t)*3.));
        float rib = exp(-ax * (36. + 55.*t));
        float fiber = sin(x*151.+sin(12.*t+x*28.)+x*12.*t);
        float fork = t - .13*ax - .04*x*x;
        float lateral = pow(.5+.5*cos(59.69*fork+.48*sin(27.*t)),13.) * (1.-.6*ax);
        float fine = sin(t*233.+sin(x*42.)*3.+x*65.)*cos(x*94.+sin(t*84.)*4.);
        float ribs = sin(6.28318*(t*13.+1.2*coord.x)+.72*sin(30.*coord.x));
        float relief = stem ? .0012*ribs : petal ? .00031*fiber + .0013*pattern :
          (.006*lateral + .005*pattern + .009*rib + .00032*fine)*sin(3.14159*t);
        // Fade fine ridges as a fern leaflet shrinks to just a few pixels.
        bool fern = fernTone.z > 0.;
        float detail = 1. - smoothstep(.04,.45,fwidth(x));
        N = bump(N, relief * (fern ? mix(.06,.32,detail) : 1.));
        vec3 L = directionalLights[0].direction;
        float visibility = getShadowMask();
        float incidence = dot(N,L);
        float sun = max(0.,incidence) * visibility;
        float back = max(0.,-incidence) * visibility;
        float spec = pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),25.) * visibility;
        float rim = pow(max(0.,1.-abs(N.z)), 3.);
        // Cool indirect light reaches the underside even in the shadow of a petal.
        vec3 sky = mix(vec3(.87,.93,1.),vec3(1.,.99,.96),visibility);
        vec3 illumination = light * mix(vec3(.74,.87,1.12),vec3(1.),smoothstep(.5,1.,light));
        vec3 col;
        float opacity = 1.;
        if (!petal) {
          // The same olive pigment runs through the stem, petiole and central rib.
          float mid = stem ? 1. : max(1.-smoothstep(.0,.25,t),rib);
          vec3 green = mix(vec3(.067,.234,.139),vec3(.29,.418,.166),mid);
          green *= fern ? .69 + .51*sun + .15*back + .08*N.y
                        : .61 + .71*sun + .2*back + .1*N.y;
          if(stem) {
            green *= .91 + .09*ribs + .035*fine;
          } else {
            float veinContrast = fern ? mix(.32,.8,detail) : 1.;
            green += vec3(.14,.125,.031) * (.58*lateral + .85*pattern + .3*edge) * veinContrast;
            green += vec3(.12,.17,.028) * (.55*ax + back*.8) * (1.-mid);
            green *= .96 + .045*sin(10.*t+4.*x) + .017*fine;
          }
          if (fern) {
            // Matte fronds and fiddleheads keep their colour as the camera turns.
            spec = 0.;
            rim = 0.;
            if (fernTone.z > 1.) {
              green = mix(green, vec3(.48,.6,.23)*(.76+.32*sun), (fernTone.z-1.)*smoothstep(.1,.8,coord.x));
            }
            if (!stem) {
              // Blend silver into the pigment, preserving the underlying leaf relief.
              float stripe = (1.-smoothstep(.0,.92,ax+.05*sin(fork*59.69))) * fernTone.x;
              green *= vec3(.88,1.04,1.11);
              green = mix(green,vec3(.39,.55,.42)*(.68+.3*sun),stripe*.56);
              float bronze = fernTone.y * smoothstep(.47,1.,t);
              green = mix(green,vec3(.55,.32,.14)*(.53+.59*sun),bronze);
            }
          }
          col = (green + vec3(.13,.135,.09)*spec + vec3(.07,.1,.06)*rim)*illumination*sky;
          // Warm sun on thin blades, with deeper, cooler folds under the canopy.
          float daylight = smoothstep(1.14, 1.28, light);
          float exposure = (.25 + .42*sun + .18*back + .15*visibility) * (stem ? .48 : 1.);
          col += daylight * exposure * (fern ? vec3(.25,.32,.073) : vec3(.12,.17,.036));
        } else {
          float tint = t + .056*ax + .035*sin(x*8.+t*4.);
          col = mix(base,middle,smoothstep(.02,.71,tint));
          col = mix(col,tip,smoothstep(.46,1.,tint));
          float thinness = smoothstep(.0,.65,t) * (.52 + .48*ax);
          float through = silk * thinness * (.12*visibility + .36*back + .08*rim);
          float textureLight = .016*fiber + .023*sin(32.*x+3.*t) + .011*fine;
          float fold = 1. - .18*smoothstep(.15,.83,-x)*sin(3.14159*t);
          float diffuse = .61 + .5*sun + .06*N.y + through + textureLight;
          col *= sky * illumination * diffuse * (.58+.42*smoothstep(0.,.74,t))*fold;
          col += illumination * vec3(1.,.98,.93)*(.13*spec+.026*pattern+.023*rib+.05*edge*visibility);
          vec3 veinColor = mix(middle,vec3(1.),.54);
          col += veinColor * (pattern*.38 + rib*.14 + .12*rim + edge*.16)*glow*glow;
          col += vec3(.52,.28,.08)*exp(-t*8.)*illumination;
          // Retain the folds in pale petals in full daylight.
          vec3 high = max(col - .8, vec3(0.));
          col -= smoothstep(1.14, 1.28, light) * high * high / (.2 + high);
          // Most petals transmit light without revealing the geometry behind them.
          opacity = 1. - smoothstep(.75,1.,silk)*(.31-.13*ax-.10*rim)*(1.-edge);
        }
        if (decay > 0.) {
          // Colour breaks at the edge and tip before reaching the central rib.
          float dry = decay * 1.64 + (stem ? coord.x : t*.45 + ax*.24 - rib*.12)
                    + .08*fine + .05*sin(17.*t+7.*x);
          vec3 straw = petal ? vec3(.63,.39,.27) : vec3(.49,.31,.08);
          vec3 rust = mix(straw,vec3(.17,.067,.028),smoothstep(1.35,2.2,dry));
          col = mix(col, rust * (.48+.52*sun+.08*fine+.15*pattern)*illumination*sky,
            smoothstep(.83,1.56,dry));
        }
        gl_FragColor = vec4(col,opacity);
      }
    `})}const ea=J,{sin:Vn,cos:Vs,PI:Xl,abs:Xu}=Math,Ou=new ea(0,0,1),b1=Xl*2;class Wd{constructor(){gl(this,"attachments",[]);gl(this,"positions",[]);gl(this,"uv",[]);gl(this,"indices",[])}strip(t,n,a,o,c,u,h){const p=n.clone().sub(t).normalize(),d=new ea().crossVectors(Ou,p).normalize().applyAxisAngle(p,c),g=new ea().crossVectors(p,d),v=new ea,x=this.positions.length/3,_=h>10?5:3;for(let M=0;M<=h;M++){const w=M/h,S=a*(.012+Vn(Xl*(.16+.84*w))**.76),y=o*w*(1-w);for(let U=0;U<_;U++){const R=2*U/(_-1)-1,b=M%2?u:0;if(v.lerpVectors(t,n,w).addScaledVector(d,y+S*R*(1-b)).addScaledVector(g,S*(.24*(1-Xu(R))+.14*Vn(7*w)*R)+y*.4).addScaledVector(p,S*Xu(R)*(.32-b)),this.positions.push(v.x,v.y,v.z),this.uv.push((R+1)/2,w),M&&U){const A=x+_*M+U;this.indices.push(A-_-1,A-1,A,A-_-1,A,A-_)}}}}geometry(){const t=new Mn;return t.setIndex(this.indices),t.setAttribute("position",new Ce(this.positions,3)),t.setAttribute("uv",new Ce(this.uv,2)),t.computeVertexNormals(),t}}function l3(){const s=Array.from({length:49},(t,n)=>{const a=n/48;return new ea(.06-.37*Vn(Xl*a*.7),-1.68+3.24*a,.11+.94*a)});return new ms(s)}function c3(s,t,n,a){const o=new nn,c=new nn;c.name="Outer fronds",o.add(c);const u=cn(s.seed),h=[],p=[],d=new Wd,g=fo(s,"leaf",t,n),v=fo(s,"stem",t,n),x=Math.min(7,Math.floor(1600/(s.fronds*s.pairs*4)));function _(W,K,Z,B,G,X,tt,O=!1,q=!0){for(let nt=0;nt<G;nt++)for(const at of[-1,1]){const _t=tt+(1-tt)*(nt+(at>0?.48:.23))/G,yt=(_t-tt)/(1-tt),Q=(.36+.64*Vn(Xl*yt**.68))*(1-yt**4),rt=W.positions.length/3,vt=B*(.065+Q)*(.91+.14*u()),Rt=K.getPoint(_t),wt=K.getTangent(_t),Xt=new ea().crossVectors(Ou,wt).normalize().multiplyScalar(at),Re=s.sweep*.012+.44*yt**3,Y=Vn(_t*7+at)*s.twist*.007;Xt.applyAxisAngle(wt,Y);const he=Rt.clone().addScaledVector(Xt,Vs(Re)*vt).addScaledVector(wt,Vn(Re)*vt),ee=X*(.27+.73*Q);if(Z>1){W.strip(Rt,he,.009,0,Y,0,5);const Wt=O?3:x;_(W,new cx(Rt,he),Z-1,ee*1.52,Wt,vt*.47/Wt,.055,!1,!1)}else W.strip(Rt,he,ee,at*vt*.41,Y,s.teeth*.003,Z===s.division?18:6);q&&(a||O)&&W.attachments.push({first:rt,count:W.positions.length/3-rt,t:_t,twist:Y})}if(q){const nt=W.positions.length/3;if(W.strip(K.getPoint(.94),K.getPoint(1),.032,.018,0,s.teeth*.002,18),a||O)for(let at=0;at<=18;at++)W.attachments.push({first:nt+at*5,count:5,t:.94+.06*at/18})}}function M(W,K,Z,B){return Ii((G,X)=>{const tt=B+(1-B)*G,O=W.getTangent(tt),q=new ea().crossVectors(Ou,O).normalize().applyAxisAngle(O,s.twist*.009*Vn(5*G+Z)),nt=K*(.25+.006*s.breadth)*Vn(Xl*G**.76)**.76,at=1-s.teeth*.0037*(.5+.5*Vs(s.pairs*b1*G+X))**2;return W.getPoint(tt).addScaledVector(q,nt*X*at).addScaledVector(Ou,nt*(.19*Xu(X)+.1*X*Vn(G*26)+.055*Vs(G*56)))},12,96)}function w(W,K,Z,B,G=0){if(K instanceof La){const X=K.parameters.widthSegments+1;W.bind(K,Array.from({length:K.parameters.heightSegments+1},(tt,O)=>{const q=K.attributes.uv.getY(O*X);return{first:O*X,count:X,t:B+(1-B)*q,twist:s.twist*.009*Vn(5*q+G)}}))}else W.bind(K,Z.attachments)}for(let W=0;W<s.fronds;W++){const K=2*W/(s.fronds-1)-1+(u()-.5)*.17,Z=K<0?-1:1,B=Xu(K),G=s.spread/100,X=s.arch/100,tt=(3.89-B*(1.38+.36*(1-G)))*(.86+.18*u()),O=.038+B*(.13+G*.62),q=.04+B*(.56+1.55*X)*(.84+u()*.34),nt=u()*b1,at=(W%2?-1:1)*(.37+.88*u()),_t=Array.from({length:19},(he,ee)=>{const Wt=ee/18;return new ea(.06*K+Z*tt*(Vs(O)-Vs(O+Wt*q))/q+.12*Vn(6*Wt+nt)*Wt,-1.71+tt*(Vn(O+Wt*q)-Vn(O))/q,at*Wt+s.twist*.0022*Vn(Wt*5+nt)*Wt)}),yt=new ms(_t),Q=tt*s.reach*.00175,rt=Js(yt,.024,.36,[],.92,a?128:44),vt=a?new Wd:d,Rt=s.division===0?M(yt,Q,nt,.18):void 0;if(Rt||_(vt,yt,s.division,Q,s.pairs,tt*(.16+s.breadth*.0048)/s.pairs,.17),!a){p.push(rt),Rt&&o.add(new ve(Rt,g));continue}const wt=ku(g),Xt=Rt??vt.geometry(),Re=M1(yt,-Z,.15);Re.shaft(rt),w(Re,Xt,vt,.18,nt);const Y=E1(c,[new ve(rt,v),new ve(Xt,wt)]);h.push(({fronds:he})=>{const{size:ee,open:Wt,dry:Pt,droop:De}=he[W];Re.open(Wt),Y(ee,-Z*De),wt.uniforms.decay.value=Pt})}for(let W=0;W<17;W++){const K=W*2.4,Z=new ea(.035*Vn(K),-1.82,.035*Vs(K)),B=new ea(.17*Vn(K),-1.5+.19*u(),.17*Vs(K));d.strip(Z,B,.064,.03,K,.15,8)}const S=fo(s,"stem",t,n);S.uniforms.fernTone.value.z=2;const y=l3(),U=new Wd;s.division&&_(U,y,s.division,.315,19,.07,.29,!0);const R=s.division?U.geometry():M(y,.315,0,.29);R.name="Fiddlehead blade";const b=Js(y,.044,.29,[.52],.9),A=M1(y,1,.26);A.shaft(b),w(A,R,U,.29);const D=new ve(b,S),N=new Ke;N.name="Unrolling edge",D.add(N);const P=E1(o,[D,new ve(R,g)]),T=new ve(d.geometry(),g);o.add(T);function C(W){y.getPointAt(A.open(W),N.position),S.uniforms.fernTone.value.z=2-W}a?a.seek=(W,K)=>{const Z=a3(s,W,K);h.forEach(B=>B(Z)),C(Z.opening),P(1,K*.37),T.scale.setScalar(Z.crown),T.position.y=-1.72*(1-Z.crown)}:o.add(new ve(s3(p),v));const F=new vs().setFromObject(o),V=Math.max(F.max.x,-F.min.x);return o.scale.setScalar(Math.min(1,1.81/V,2.02/F.max.y)),a?o.position.y=-1.72*(1-o.scale.y):C(s.unfold/100),o}function E1(s,t){const n=new nn;n.position.y=-1.72;for(const a of t)a.position.y=1.72,n.add(a);return s.add(n),(a,o)=>{n.visible=a>0,n.scale.setScalar(a),n.rotation.z=o}}const Rn=J,{sin:fs,cos:$p,PI:Ys,abs:vx}=Math,u3=Ys*2;function f3(s,t,n,a,o,c){const u=new La(2,1,24,108),{position:h,uv:p}=u.attributes,d=new Rn,g=new Rn,v=new Rn;for(let x=0;x<=108;x++){const _=p.getY(x*25),M=o+_*(1-o),w=t.getPoint(M),S=t.getTangent(M);g.set(-S.y,S.x,0).normalize(),g.applyAxisAngle(S,s.twist*.013*fs(a+3.4*_)+.17),v.crossVectors(S,g);const y=c?Math.sqrt(Math.max(0,fs(Ys*_**1.24))):Math.max(0,fs(Ys*_**.82))**(.72+s.lobes*.004),U=n*y+.002;for(let R=x*25;R<x*25+25;R++){const b=p.getX(R)*2-1,A=vx(b),D=Math.sign(b),N=(x+(D+1)+Math.floor(a))%6,P=s.teeth*.002*(N===0?1:(N-1)*.12),T=s.lobes*.0076*(.5+.5*$p(_*11*Ys+.4*D))**1.6,C=c?1:1+A**2*(P-T+.04*fs(_*41+a)),F=.081*Math.exp(-A*20)*(1-.74*_),V=.031*$p(Ys*19*(_-.13*A-.04*b*b))*fs(Ys*A),W=F+V-.35*A+.28*b*b+.08*b*b*fs(_*23+a);d.copy(w).addScaledVector(g,b*U*C).addScaledVector(v,U*W).addScaledVector(S,U*A**3*(c?0:P-T)*.36),h.setXYZ(R,d.x,d.y,d.z)}}return u.computeVertexNormals(),u}function h3(s,t,...n){const a=-.52-s.y;let o=0;for(const c of n){const{position:u}=c.attributes;for(let h=0;h<u.count;h++){const p=u.getY(h)-s.y;if(p<=a)continue;const d=t*(u.getX(h)-s.x);o=Math.min(o,Math.asin(a/Math.hypot(d,p))-Math.atan2(p,d))}}return o}function d3(s,t,n,a,o,c){const u=cn(s.seed^23769),h=s.blooms>1,p=new Rn(-.15,h?1.39:1.04,0),d=new Rn(0,-1.72,0),g=new ms([d,new Rn(.034,-1.42,-.02),new Rn(s.bend*.0026,-.96,-.15),new Rn(-s.bend*.002,-.08,-.19),new Rn(-.33,p.y-.27,-.24),p]),v=gx(s),x=s.ridges*.01,_=(U,R)=>Math.min(R,(U.y+.42)/o),M=[{base:p.clone(),size:_(p,h?.61:.94),yaw:.33}],w=Array.from({length:s.blooms-1},(U,R)=>.59-R*.065),S=Js(g,.058,x,[...v.map(U=>U.node),...w]),y=new ve(S,n);if(t.add(y),c){const{tubularSegments:U,radialSegments:R}=S.parameters,b=new ve(new _s(.038,10,8),n);t.add(b);const A=S.clone(),{position:D}=A.attributes,N=new Rn;for(let P=0;P<=U;P++){const T=g.getPointAt(P/U);for(let C=0;C<=R;C++){const F=P*(R+1)+C;N.fromBufferAttribute(D,F).lerp(T,.58),D.setXYZ(F,N.x,N.y,N.z)}}Vu(S,A),y.updateMorphTargets(),c.push(({height:P,stemDry:T})=>{const C=Math.ceil(P*U);S.setDrawRange(0,C*R*6),y.morphTargetInfluences[0]=1-Ie.smoothstep(P,.06,.67),b.position.copy(g.getPointAt(C/U)),M[0].base.copy(g.getPointAt(P)),n.uniforms.decay.value=T})}else{const U=new ms([new Rn(-.19,-4.7,-.5),new Rn(-.09,-2.35,-.05),d]);t.add(new ve(Js(U,.12,x),n))}for(let U=1;U<s.blooms;U++){const R=U%2?1:-1,b=w[U-1],A=g.getPointAt(b),D=new Rn(R*(U===3?.43:1.04),.85-.21*U,U===3?.83:.08),N=new kl(A,A.clone().add(new Rn(R*.44,.36,0)),D.clone().add(new Rn(-R*.09,-.25,-.24)),D),P=new ve(Js(N,.038,x),n);if(t.add(P),c){P.geometry.translate(-A.x,-A.y,-A.z),P.position.copy(A);const T=D.clone().sub(A);c.push(({blooms:C,height:F})=>{const V=C[U].branch*Ie.smoothstep(F,b,b+.14);P.scale.setScalar(V),P.visible=V>0,D.copy(T).multiplyScalar(V).add(A)})}M.push({base:D,size:_(D,.51-U*.046),yaw:R*(.23+u()*.35)})}for(let U=0;U<s.leaves+2;U++){const{pair:R,node:b,length:A,stalk:D}=v[Math.floor(U/2)],N=R===0,P=g.getPointAt(b),T=U%2?1:-1,C=A*(.93+.1*u()),F=(N?.27:s.rise*.009+(R===1?-.16:R%2?.01:-.24))+u()*.13,V=[.2,-.58,.19,-.82,.87,-.17][R]+u()*.09,W=T*C*$p(V)*(1-vx(F)*.21),K=T*C*fs(V),Z=u()*u3;if(N&&!c)continue;const B=new kl(P,P.clone().add(new Rn(W*.25,C*(.18+F*.28),K*.24)),P.clone().add(new Rn(W*.69,C*(.29+F),K*.92)),P.clone().add(new Rn(W,F*C,K))),G=new ms(Array.from({length:10},(yt,Q)=>B.getPoint(Q*(D+.1)/9))),X=c?ku(a):a,tt=new nn;tt.name="Leaf";const O=Js(G,N?.016:.027,x*.5,[],.59),q=C*(N?.23:s.bladeWidth*.0022),nt=f3(s,B,q,Z,D,N),at=h3(P,T,O,nt);if(tt.add(new ve(O,n)),c){const yt=nt.clone(),{position:Q,uv:rt}=yt.attributes;for(let vt=0;vt<Q.count;vt++){const Rt=rt.getY(vt),wt=rt.getX(vt)*2-1,Xt=Math.max(0,Rt-.2)**2;Q.setXYZ(vt,Q.getX(vt)-T*C*Xt*.42,Q.getY(vt)-C*Xt*.37,Q.getZ(vt)+q*wt*wt*fs(Rt*Ys)*.58)}yt.computeVertexNormals(),Vu(nt,yt)}const _t=new ve(nt,X);tt.add(_t),t.add(tt);for(const yt of tt.children)yt.position.copy(P).negate();tt.position.copy(P),tt.rotation.z=T*at,c&&c.push(({leaves:yt})=>{const{size:Q,dry:rt,droop:vt}=yt[U];tt.visible=Q>0,tt.scale.setScalar(Q),_t.morphTargetInfluences[0]=vt*.82,tt.rotation.z=T*(at+.73*(1-Q)-vt*(.12+b*1.85)),X.uniforms.decay.value=rt})}return M}const Qi=J,{sin:Be,cos:zi,PI:ni,pow:T1}=Math,Rl=ni*2;function js(s,t,n,a){if(s.family==="Silverfrond")return c3(s,t,n,a);const o=cn(s.seed),c=new nn,u=fo(s,"petal",t,n),h=fo(s,"leaf",t,n),p=fo(s,"stem",t,n),d=new _o({color:15119219,roughness:.68}),g=new _o({color:15905865,roughness:.94}),v=[];let x=0;const _=new nn;_.name="Flower";const M=new _s(1,12,8);for(let A=0;A<6;A++){const D=Ii((N,P)=>{const T=A*Rl/6+.24*N,C=.036*(1-N)+.145*Be(ni*Math.sqrt(N)),F=.048+N*(.65+.12*Be(A*3.8));return new Qi(zi(T)*F-Be(T)*P*C,Be(T)*F+zi(T)*P*C,-.11+.17*Be(N*ni)-.13*N*N+C*P*P*.31)});a&&Vu(D,Ii((N,P)=>{const T=A*Rl/6+.24*N+P*.62,C=.08+.42*Be(ni*N)**.8;return new Qi(zi(T)*C,Be(T)*C,-.11+1.46*N)})),_.add(new ve(D,h))}for(let A=0;A<s.layers;A++)for(let D=0;D<s.petals;D++){const N=Rl/s.petals*(D+.37*A+.21+o()*.09),P=o()*Rl,T=(1.54-A*.33)*(.94+o()*.12),C=s.width*.01*Math.min(.75,4.1/s.petals),F=o()*.104-.052,W=1-.39*Ie.smoothstep(s.cup,51,125),K=Ii((G,X)=>{const tt=T1(Be(ni*T1(G,1.08+.006*s.roundness)),1.15-s.roundness*.009),O=s.ripple*.01*Be(17*G+P+X*3)*X*X,q=Math.min(4.95/s.petals,C*tt/(.27+G*.65)),nt=N+.23*G+.05*Be(G*ni+P)+X*q*(1+.09*O),at=T*G*(1-.09*tt*X*X+O*.053)/1.54,_t=.035+1.54*at*W,yt=Be(G*ni)**.7,Q=s.cup*.011*Be(at*1.65)-s.curl*.012*at**4+A*(.044+.38*Be(G*1.59))+F*G+yt*(.13*X*X+.16*X+O*.105+.028*zi(10*X+G*3));return new Qi(zi(nt)*_t,Be(nt)*_t,Q)}),Z=K.attributes.position;for(let G=0;G<Z.count;G++)x=Math.max(x,Z.getX(G)**2+Z.getY(G)**2+Z.getZ(G)**2);if(a){const G=Ii((O,q)=>{const nt=N+.35*O+q*4/s.petals,at=.035+(.39-A*.075)*Be(ni*O)**.72;return new Qi(zi(nt)*at,Be(nt)*at,O*(1.23-.06*A+F))}),X=Ii((O,q)=>{const nt=N+.32*O+q*C*Be(ni*O)**.6,at=.035+T*(.34*Be(ni*O)+.22*O),_t=T*(.73*O+.034*Be(P+12*q)*Be(ni*O));return new Qi(zi(nt)*at,Be(nt)*at-.38*O**2,_t)}),tt=Ii((O,q)=>{const nt=Be(ni*O)**.7;return new Qi(O*.49,.06*(q*q-.6)*nt+.022*Be(P+O*7),q*nt*C*.38)});Vu(K,G,X,tt)}const B=new ve(K,u);B.renderOrder=A+1,_.add(B)}const w=new ve(M,p);w.scale.set(.14,.14,.19),w.position.z=-.062,_.add(w);const S=new ve(M,d);S.scale.set(.104,.104,.14),S.position.z=.16;const y=new nn;_.add(y),y.add(S);const U=new Gi(M,g,s.stamens+53);y.add(U);for(let A=0;A<s.stamens;A++){const D=A*2.4,N=new Qi(zi(D),Be(D),0),P=.49+s.cup*.004+o()*.58,T=N.clone().multiplyScalar(.08);T.z=.19;const C=N.clone().multiplyScalar(.13+o()*.34);C.z=P,C.y-=.27*P**2,x=Math.max(x,(C.length()+.06)**2);const F=N.clone().multiplyScalar(.08+.21*Be(D*3));F.z=.82*P,F.y+=.085;const V=new Sm(T,F,C);y.add(new ve(new rr(V,18,.004+o()*.003,5),d));const W=new Ke;W.position.copy(C),W.scale.set(.023,.023,.05).multiplyScalar(.68+o()*.52),W.quaternion.setFromUnitVectors(new Qi(0,0,1),V.getTangent(1)),W.updateMatrix(),U.setMatrixAt(A,W.matrix)}for(let A=0;A<53;A++){const D=new Ke,N=Math.sqrt(o())*.17;D.position.set(N*zi(A*2.4),N*Be(A*2.4),.31-N*.53+o()*.048),D.scale.setScalar(.01+o()*.012),D.updateMatrix(),U.setMatrixAt(A+s.stamens,D.matrix)}const R=d3(s,c,p,h,Math.max(1.47,Math.sqrt(x)),a&&v),b=R.map((A,D)=>D?_.clone():_);for(const[A,{base:D,size:N,yaw:P}]of R.entries()){const T=b[A];T.position.copy(D);const C=s.nod*ni/180+(N<.6?.18*Be(P*6):0);if(T.rotation.set(C,P,P*.36,"YXZ"),T.scale.setScalar(N),c.add(T),a){const F=T.children.filter(O=>O instanceof ve&&O.renderOrder>0),V=T.children.slice(0,6),W=T.children[T.children.length-1],K=A?ku(u):u,Z=A?ku(h):h;F.forEach(O=>{O.material=K}),V.forEach(O=>{O.material=Z});const B=p3(Z);T.add(B);const G=new Qi,X=new ir,tt=new ir;v.push(({blooms:O})=>{const{open:q,bud:nt,dry:at,droop:_t,shed:yt,fruit:Q}=O[A];T.position.copy(D),T.visible=nt>0,T.scale.setScalar(N*nt*(.49+.51*q)),T.rotation.x=Ie.lerp(Ie.lerp(-1.22,C,q)+_t,-1.08,Q),K.uniforms.decay.value=at*.84,Z.uniforms.decay.value=at*.84,W.scale.setScalar(.06+.94*q*(1-at)),B.visible=Q>0,B.scale.setScalar(Q);for(const rt of V)rt.morphTargetInfluences[0]=1-Ie.smoothstep(q,0,.65),rt.scale.setScalar(1-Q*.45);X.copy(T.quaternion).invert(),F.forEach((rt,vt)=>{const Rt=(rt.renderOrder-1)*.1+.07*(1+Be(vt*13));rt.morphTargetInfluences[0]=1-Ie.smoothstep(q,Rt,1);const wt=vt*.618%1*.76,Xt=Ie.smoothstep(yt,wt,wt+.24);rt.morphTargetInfluences[1]=at*(1-Xt),rt.morphTargetInfluences[2]=Xt;const Re=vt<5;rt.visible=Re||Xt<1,rt.scale.setScalar(Re?1:1-Xt**3);const Y=vt*2.4+A;rt.rotation.set(0,-Y*Xt,-.24*Xt),rt.quaternion.premultiply(tt.identity().slerp(X,Xt)),rt.position.copy(G.set((zi(Y)*.45-D.x)*Xt,-(D.y+1.67)*Xt**2,(Be(Y)*.36-D.z)*Xt).applyQuaternion(X).divideScalar(N))})})}}return a&&(a.seek=(A,D)=>{const N=i3(s,A,D);for(const P of v)P(N)}),c}function p3(s){const t=new nn;for(let n=0;n<5;n++){const a=Ii((o,c)=>{const u=(n+.5*c)*Rl/5+o*.34,h=(.066+.225*Be(o*ni)**.72)*(1-.19*c*c);return new Qi(zi(u)*h,Be(u)*h,o*.72)},10,20);t.add(new ve(a,s))}return t}function m3(){const s=new nn,t=cn(831),n=new Hu(1,16),{position:a}=n.attributes,o=[];for(let h=0;h<a.count;h++){const p=a.getX(h),d=a.getY(h),g=a.getZ(h),v=.024*Math.sin(24*p+17*g)*Math.cos(31*g-11*d);a.setXYZ(h,p*1.22,-2.05+d*.35+v,g*.88);const x=new kt(3745052).lerp(new kt(6844987),Ie.smoothstep(d,.3,.96));x.multiplyScalar(.42+t()*.75),o.push(x.r,x.g,x.b)}n.setAttribute("color",new Ce(o,3)),n.computeVertexNormals(),s.add(new ve(n,new _o({vertexColors:!0,roughness:1})));const c=new Gi(new Hu(1,0),new _o({roughness:1}),1350),u=new Ke;for(let h=0;h<c.count;h++){const p=h*2.4,d=Math.sqrt(t()),g=d*Math.cos(p),v=d*Math.sin(p),x=Math.sin(12*g+3*v)+Math.cos(17*v),_=x>-.5,M=.013+t()**3*(_?.043:.075);u.position.set(1.22*g,-2.05+.35*Math.sqrt(1-d*d),.88*v),u.scale.set(M,M*(_?1.2+x*.4:.61),M*.84),u.rotation.set(v*.6,p,-g*.6),u.updateMatrix(),c.setMatrixAt(h,u.matrix),c.setColorAt(h,new kt(_?6715700:7558717).multiplyScalar(.29+t()*1.22))}return s.add(c),s}const g3=1/3,Ki=1/6,qd=s=>Math.floor(s)|0,Yd=new Float64Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);function v3(s=Math.random){const t=_3(s),n=new Float64Array(t).map(c=>Yd[c%12*3]),a=new Float64Array(t).map(c=>Yd[c%12*3+1]),o=new Float64Array(t).map(c=>Yd[c%12*3+2]);return function(u,h,p){let d,g,v,x;const _=(u+h+p)*g3,M=qd(u+_),w=qd(h+_),S=qd(p+_),y=(M+w+S)*Ki,U=M-y,R=w-y,b=S-y,A=u-U,D=h-R,N=p-b;let P,T,C,F,V,W;A>=D?D>=N?(P=1,T=0,C=0,F=1,V=1,W=0):A>=N?(P=1,T=0,C=0,F=1,V=0,W=1):(P=0,T=0,C=1,F=1,V=0,W=1):D<N?(P=0,T=0,C=1,F=0,V=1,W=1):A<N?(P=0,T=1,C=0,F=0,V=1,W=1):(P=0,T=1,C=0,F=1,V=1,W=0);const K=A-P+Ki,Z=D-T+Ki,B=N-C+Ki,G=A-F+2*Ki,X=D-V+2*Ki,tt=N-W+2*Ki,O=A-1+3*Ki,q=D-1+3*Ki,nt=N-1+3*Ki,at=M&255,_t=w&255,yt=S&255;let Q=.6-A*A-D*D-N*N;if(Q<0)d=0;else{const wt=at+t[_t+t[yt]];Q*=Q,d=Q*Q*(n[wt]*A+a[wt]*D+o[wt]*N)}let rt=.6-K*K-Z*Z-B*B;if(rt<0)g=0;else{const wt=at+P+t[_t+T+t[yt+C]];rt*=rt,g=rt*rt*(n[wt]*K+a[wt]*Z+o[wt]*B)}let vt=.6-G*G-X*X-tt*tt;if(vt<0)v=0;else{const wt=at+F+t[_t+V+t[yt+W]];vt*=vt,v=vt*vt*(n[wt]*G+a[wt]*X+o[wt]*tt)}let Rt=.6-O*O-q*q-nt*nt;if(Rt<0)x=0;else{const wt=at+1+t[_t+1+t[yt+1]];Rt*=Rt,x=Rt*Rt*(n[wt]*O+a[wt]*q+o[wt]*nt)}return 32*(d+g+v+x)}}function _3(s){const n=new Uint8Array(512);for(let a=0;a<512/2;a++)n[a]=a;for(let a=0;a<512/2-1;a++){const o=a+~~(s()*(256-a)),c=n[a];n[a]=n[o],n[o]=c}for(let a=256;a<512;a++)n[a]=n[a-256];return n}const zl=v3(cn(1901)),{sin:Ra,cos:A1,abs:bm,max:Wu,pow:_x}=Math,{smoothstep:Ei}=Ie,er=J,x3=new er(0,1,0),y3=["Carpet","Cushions","Tufts"],qu="Tufts";function Pn(s,t){return-1.11-t*.075+.16*zl(s*.54,t*.61,1)+.08*zl(s*1.6,t*1.5,6)+.027*zl(s*5,t*5,7)+.27*Math.exp(-4.3*((s-.74)**2+(t-1.29)**2))+.19*Math.exp(-6*((s+1.48)**2+(t-1.31)**2))+.3*Ei(bm(s),1.18,3.2)-.85*Wu(0,t-2.3)-.71*Wu(0,-t-2.8)}const S3=new kt(3549729),M3=new kt(6447452),b3=new kt(6309685),E3=new kt(1188887),T3=new kt(6787125),$i=(s,t)=>zl(s.x*t,s.y*t,s.z*t);function w1(s){const t=new wi({vertexColors:!0,side:Dn});return t.customProgramCacheKey=()=>s?"bark":"mineral",t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 location3; varying vec2 grainUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
location3=position;grainUV=uv;`),n.fragmentShader=`
      varying vec3 location3;
      varying vec2 grainUV;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx)*.1031);
        q += dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float grain(vec2 p) {
        vec2 i=floor(p), s=fract(p);
        s=s*s*(3.-2.*s);
        return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),
          mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);
      }
    `+n.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 uv0=vec2(location3.x+location3.z*.4,location3.y-location3.z*.79);
        float dust=grain(uv0*157.);
        float grit=grain(uv0*66.+dust*.9);
        float coarse=grain(uv0*18.+grit*1.1);
        float flecks=smoothstep(.74,.97,dust*.64+grit*.36);
        float v=.21+.61*grit+.4*coarse+.35*dust;
        ${s?`
          vec2 b=vec2(grainUV.x*14.,grainUV.y*63.);
          b.y+=1.67*grain(b*.26)+.5*coarse;
          float split=grain(b*vec2(.73,1.8))*.52+grain(b*vec2(1.7,4.2))*.48;
          v*=.18+1.23*smoothstep(.22,.74,split);
        `:`
          v*=.48+.85*grain(uv0*33.+coarse*2.);
        `}
        diffuseColor.rgb *= max(.04,v*v);
        diffuseColor.rgb += flecks*vec3(.027,.024,.016)*smoothstep(.0,.08,diffuseColor.g);
      `)},t}function R1(s,t,n,a,o,c,u){const h=new _s(1,u,u/2),{position:p}=h.attributes,d=new er;for(let g=0;g<p.count;g++){d.fromBufferAttribute(p,g);const v=1+.14*zl(d.x*1.1+s,d.y,d.z+n)+.045*$i(d,3)+.015*$i(d,9),x=Math.sign(d.y)*_x(bm(d.y),.76);p.setXYZ(g,s+a*d.x*v,t+o*(x*v-d.x*.16),n+c*d.z*v)}return h}function jd(s,t){const n=new ms(s.map(([g,v,x])=>new er(g,v,x))),a=new rr(n,168,t,52),{position:o,normal:c,uv:u}=a.attributes,h=new er,p=new er,d=[];for(let g=0;g<o.count;g++){const v=u.getX(g),x=u.getY(g)*2*Math.PI,_=x+v*1.4+.06*Ra(21*v+3*x),M=Ra(9*_+Ra(3*x))+.44*Ra(21*_+4*v),w=_x(1-v,.72)*(1+.086*M+.16*Ra(13*v)+.09*Ra(x*3+v*7));h.fromBufferAttribute(o,g).addScaledVector(p.fromBufferAttribute(c,g),t*(w-1)),o.setXYZ(g,h.x,h.y,h.z);const S=b3.clone().multiplyScalar(.7+.25*M+.22*$i(h,9));d.push(S.r,S.g,S.b)}return a.setAttribute("color",new Ce(d,3)),a}function A3(){const s=cn(504),t=[],n=[];for(let o=0;o<7;o++){const c=o*2.4,u=.28+.56*s(),h=1.48-u+.36*s(),p=.21*s();for(const[d,g,v,x]of[[p,-.28,0,.27],[u*.64,h*.68,-.16,.82],[u,h,0,1.3],[p,-.28,0,.27],[u,h,0,1.3],[u*.64,h*.68,.16,.75]])t.push(d*A1(c)-v*Ra(c),g,d*Ra(c)+v*A1(c)),n.push(x,x,x*.9)}const a=new Mn;return a.setAttribute("position",new Ce(t,3)),a.setAttribute("color",new Ce(n,3)),a.computeVertexNormals(),a}function w3(){const s=new nn,t=new wi({vertexColors:!0,side:Dn}),n=w1(!0),a=w1(!1),o=[],c=new Gi(A3(),t,7800);c.name="Velvetmoss";const u=new Ke;let h=0;function p(_,M,w){const{position:S}=_.attributes;_.computeVertexNormals();const y=_.attributes.normal.clone(),U=new er,R=new er,b=S.clone(),A=new Ce(new Float32Array(S.count*3),3),D=new Float32Array(S.count),N=new Float32Array(S.count),P=_.attributes.color;for(let F=0;F<S.count;F++){U.fromBufferAttribute(b,F),R.fromBufferAttribute(y,F);const V=$i(U,29),W=$i(U,6),K=M==="root"?new kt().fromBufferAttribute(P,F):(M==="soil"?S3:M3).clone(),Z=.66+.26*W+.21*V+.21*$i(U,2.6);if(M==="rock"){K.lerp(new kt(9869696),Ei(W+.58*V,.31,1));const tt=bm(Ra(10*U.y+U.x*3+$i(U,2.8)*1.3));K.multiplyScalar(.57+.43*Ei(tt,0,.17))}const B=Math.hypot(U.x*.72,U.z-.66),G=(1-.95*Ei(B,1.47,3.64))*(1-.89*Ei(U.y,0,3));K.multiplyScalar(Wu(.09,Z)*G*(.54+.46*Wu(0,R.y))),A.setXYZ(F,K.r,K.g,K.b);const X=.49*$i(U,1.73)+.18*W+.09*V;D[F]=X+R.y*.48+(M==="soil"?-.46:M==="root"?-.31:-.03)-.72*Ei(B,1.5,3.5)-.8*Ei(U.y,-.2,1.5),N[F]=$i(U,3.6)*.69+$i(U,12)*.25+.1*V}_.setAttribute("color",A.clone());const T=new ve(_,M==="root"?n:a);T.name=M,s.add(T);const C=o.length*671+115;o.push(F=>{const V=cn(C),W=_.attributes.color,K=new kt,Z=new kt;for(let B=0;B<S.count;B++){const G=N[B],X=F==="Carpet"?Ei(D[B],-.08,.19):F==="Cushions"?Ei(D[B]+G*.58,.035,.65):Ei(D[B]+G*.88,.45,.88),tt=X*(F==="Cushions"?.093:F==="Tufts"?.037:.016)*(M==="rock"?1:.39);R.fromBufferAttribute(y,B),U.fromBufferAttribute(b,B).addScaledVector(R,tt),S.setXYZ(B,U.x,U.y,U.z);const O=Math.hypot(U.x*.72,U.z-.66),q=(.69+.23*G+.33*V())*(1-.92*Ei(O,1.74,4));Z.copy(E3).lerp(T3,.12+.35*X+.18*G).multiplyScalar(q),K.fromBufferAttribute(A,B).lerp(Z,Ei(X,0,.82)),W.setXYZ(B,K.r,K.g,K.b);const nt=V(),at=V(),_t=V();if(nt>w*X||O>2.65||h>=c.instanceMatrix.count)continue;const yt=(.028+_t*.033)*(F==="Carpet"?.72:F==="Tufts"?1.43:1);u.position.copy(U),u.quaternion.setFromUnitVectors(x3,R),u.rotateY(at*6.28),u.scale.setScalar(yt),u.updateMatrix(),c.setMatrixAt(h,u.matrix),c.setColorAt(h++,Z.multiplyScalar(1.5+_t*.78))}S.needsUpdate=W.needsUpdate=!0,_.computeVertexNormals(),_.boundingSphere=null})}p(R1(-.49,-1.04,1,.97,.61,.68,128),"rock",.78),p(jd([[2.32,6,-2.1],[2.4,2.5,-1.51],[2.02,.27,-.8],[1.52,-.85,.86],[1.06,-1.1,1.77],[.19,-1.15,1.98],[-1.46,-1.17,2.48],[-2.21,-2.29,3.13]],.58),"root",.55),p(jd([[1.58,-.81,.62],[1.38,-1.01,1.69],[1.26,-1.14,2.38],[.44,-1.61,2.58]],.21),"root",.34),p(jd([[-5.4,5.2,-2.3],[-3.88,1.33,-1.9],[-2.2,-.53,-.2],[-1.6,-.94,1.04],[-1.1,-1.12,1.77],[.2,-1.19,2.35]],.49),"root",.4);const d=cn(971);for(let _=0;_<23;_++){const M=(d()-.5)*7,w=(d()-.5)*5.2,S=.09+.35*d()**2;Math.hypot(M-.74,w-1.29)>S+.43&&p(R1(M,Pn(M,w)-.03,w,S,S*.71,S*.91,16),"rock",.25)}const g=new La(18,11,176,120);g.rotateX(-Math.PI/2);const{position:v}=g.attributes;for(let _=0;_<v.count;_++)v.setY(_,Pn(v.getX(_),v.getZ(_)));p(g,"soil",.86),s.add(c);function x(_){h=0,o.forEach(M=>M(_)),c.count=h,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.boundingSphere=null}return x(qu),{group:s,setMoss:x}}const Ai=J,{sin:Zn,cos:Ca,pow:R3,PI:Cl}=Math,Yu=Cl*2;function C3(){const s=cn(430),t=new nn;t.name="Whispergrass";const n=new wi({side:Dn,vertexColors:!0}),a=new kt(9545801),o=new kt(1058329),c=new kt(11898952);function u(v,x,_,M){const w=[],S=[],y=[],U=s()*Yu,R=1-.85*Ie.smoothstep(Math.hypot(v*.71,x-.45),1.2,3);for(let D=0;D<M;D++){const N=D*2.4+s()*.3,P=Math.sqrt(s()),T=P*.92+.12,C=_*(.53+s()*.61),F=(.008+.016*s())*(1.34-P*.6),V=(s()-.5)*2.07,W=(P>.82&&s()<.29?c:a).clone().multiplyScalar(R*(.32+s()*.46));for(let K=0;K<=9;K++){const Z=K/9,B=.11*P+C*T*R3(Z,1.65),G=C*Z*(1-.76*T*Z*Z),X=F*(1.04-Z**1.72),tt=o.clone().lerp(W,Z**.86);for(const O of[-1,0,1]){const q=N+Z*V;w.push(Ca(N)*B-Zn(q)*X*O+Z*Z*_*.12,G+Math.abs(O)*X*.48,Zn(N)*B+Ca(q)*X*O);const nt=O===0?1.27:O===-1?.7:.91;S.push(tt.r*nt,tt.g*nt,tt.b*nt);const at=w.length/3-1;K&&O!==-1&&y.push(at-4,at-1,at,at-4,at,at-3)}}}const b=new Mn;b.setIndex(y),b.setAttribute("position",new Ce(w,3)),b.setAttribute("color",new Ce(S,3)),b.computeVertexNormals();const A=new ve(b,n);A.position.set(v,Pn(v,x)-.06,x),A.userData.phase=U,t.add(A)}u(1.28,.43,1.54,57),u(.88,.57,.69,32),u(-1.36,.78,.86,34),u(.07,.53,.72,23),u(-1.31,1.82,.65,24),u(1.53,2.14,.8,41);for(let v=0;v<53;v++){const x=(s()-.5)*9,_=(s()-.5)*5.2;Math.abs(x)<1.65&&_>-1.3&&_<2.22||u(x,_,(_>2.1?.25:.44)+s()*(_>2.1?.42:1.14),19)}const h=new wi({color:9605972}),p=new wi({color:14201195});function d(v,x,_,M){const w=new nn;w.position.set(v,Pn(v,x)-.05,x),w.userData.phase=s()*Yu;const S=new kl(new Ai,new Ai(-M*.2,_*.55,.08),new Ai(M*.35,_*1.02,.16),new Ai(M,_,.15));w.add(new ve(new rr(S,25,.0045,5),h));const y=new Gi(new _s(1,6,4),p,26),U=new Ke,R=new Ai(0,1,0);for(let b=0;b<y.count;b++){const A=.77+.23*b/(y.count-1),D=b*2.4,N=S.getTangent(A).add(new Ai(Ca(D),.22,Zn(D)).multiplyScalar(.65)).normalize(),P=.021*(.62+s()*.51);U.position.copy(S.getPoint(A)).addScaledVector(N,P),U.quaternion.setFromUnitVectors(R,N),U.scale.set(.006,P,.006),U.updateMatrix(),y.setMatrixAt(b,U.matrix)}w.add(y),t.add(w)}d(1.34,.47,1.46,.35),d(1.25,.53,1.16,-.29),d(-1.38,.89,1.1,-.44);for(let v=0;v<25;v++)u(s()*8-4,-2.54+s()*.45,.31+s()*.67,13);function g(v){for(const x of t.children){const _=x.userData.phase;x.rotation.z=.04*Zn(v*1.55+_)+.026*Zn(v*.74-x.position.x)}}return{grass:t,breeze:g}}function Em(s){const t=new nn;t.name="Dewcap";const n=cn(850),a=new _o({vertexColors:!0,roughness:.94}),o=new _o({vertexColors:!0,roughness:.86,side:Dn}),c=new kt(16768682);function u(h,p,d,g,v,x){const _=new Ai(h,Pn(h,p)-.065,p),M=new Ai(h+x,_.y+d,p+n()*.094),w=new kl(_,_.clone().add(new Ai(x,d*.46,0)),M.clone().add(new Ai(-.06,-d*.32,0)),M),S=new rr(w,24,g*.102,12),{position:y,normal:U,uv:R}=S.attributes,b=[];for(let Z=0;Z<y.count;Z++){const B=R.getX(Z),G=.78*(1-B)**4+.44*B**6+.047*Zn(R.getY(Z)*65),X=new Ai().fromBufferAttribute(y,Z).addScaledVector(new Ai().fromBufferAttribute(U,Z),G*g*.13);y.setXYZ(Z,X.x,X.y,X.z);const tt=.36+.45*Zn(B*Cl)+.09*Ca(R.getY(Z)*31+1.5*B);b.push(tt*.59,tt*.245,tt*.152)}S.setAttribute("color",new Ce(b,3));const A=new ve(S,a);t.add(A);const D=new nn;D.position.copy(M),D.rotation.set(-.38-n()*.19,n()*.48,-x*1.5),t.add(D);const N=D.rotation.x;s==null||s.push(({height:Z,width:B,fade:G})=>{A.visible=D.visible=Z>0,A.scale.setScalar(Z),A.position.copy(_).multiplyScalar(1-Z),D.position.lerpVectors(_,M,Z),D.scale.set(B,Z*(1.25-.25*B),B),D.rotation.x=N+.32*(1-B)+G*.88});const P=n()*Yu,T=new kt(7550776).lerp(new kt(13987894),n()*.77),C=36,F=C*4,V=new La(1,1,F,28),W=V.attributes.position,K=[];for(let Z=0;Z<=28;Z++){const B=Z>17,G=B?(Z-17)/11:Z/17,X=G*Cl*.53;for(let tt=0;tt<=F;tt++){const O=tt/F*Yu,q=.064*Zn(O*3+P)+.025*Ca(7*O+P)+.012*Zn(13*O),nt=(.5+.5*Ca(C*O))**2,at=(B?Zn(Cl*.53)*(1-.89*G):Zn(X))*(1+q*.54),_t=B?-.094*v+G*.28-(.048+nt*.14)*Zn(G*Cl):v*(Ca(X)-.28*Zn(X)**2*Ca(X));W.setXYZ(Z*(F+1)+tt,Ca(O)*g*at,g*(_t+at*at*q),Zn(O)*g*at);const yt=B?new kt(16766111).multiplyScalar((.89+nt*1.23)*(1-.84*G)):T.clone().lerp(c,G**8).multiplyScalar(.54+.39*nt*G+.24*n()+.059*Zn(13*O));K.push(yt.r,yt.g,yt.b)}}V.setAttribute("color",new Ce(K,3)),V.computeVertexNormals(),D.add(new ve(V,o))}return u(.68,1.15,.83,.217,1.08,-.018),u(.94,1.29,.61,.173,1.16,.058),u(.64,1.47,.51,.132,.91,-.14),u(.83,1.53,.29,.101,1.21,.005),u(-1.39,1.38,.47,.137,.98,-.03),u(-1.61,1.22,.28,.093,1.05,.025),t}const{sin:us,cos:xx,PI:Pu}=Math,Zd=new J(0,1,0),tm=Pu*2;function Kd(s){const t=[],n=[],a=[];for(const[c,u,h,p,d]of s)for(const g of[-1,0,1]){t.push(g*h,c+Math.abs(g)*p,u);const v=d*(g===-1?.81:g?1:.93);n.push(v,v,v);const x=t.length/3-1;x>=3&&g!==-1&&a.push(x-4,x-1,x,x-4,x,x-3)}const o=new Mn;return o.setIndex(a),o.setAttribute("position",new Ce(t,3)),o.setAttribute("color",new Ce(n,3)),o.computeVertexNormals(),o}function D3(){const s=[],t=[];for(let a=0;a<6;a++){const o=a*tm/6;for(const[c,u,h,p]of[[o,.02,.27,.12],[o-.42,.045,.88,.58],[o+.42,.045,.88,.44],[o-.48,.046,.87,.69],[o,.14,1,1.65],[o+.48,.046,.87,.58],[o-.48,.046,.87,.69],[o+.48,.046,.87,.58],[o,0,.845,.24]])s.push(xx(c)*u,h,us(c)*u),t.push(p,p,p)}const n=new Mn;return n.setAttribute("position",new Ce(s,3)),n.setAttribute("color",new Ce(t,3)),n.computeVertexNormals(),n}function Tm(s){const t=cn(2199),n=new nn;n.name="Meadow";const a=new wi({side:Dn,vertexColors:!0}),o=new wi,c=new Ke;function u(A,D,N=a){const P=new Gi(A,N,D);P.count=0,n.add(P);function T(C,F,V,W,K,Z,B){c.position.copy(C),c.quaternion.setFromUnitVectors(Zd,F),c.rotateY(V),c.scale.set(W,K,Z),c.updateMatrix(),P.setMatrixAt(P.count,c.matrix),P.setColorAt(P.count++,B)}return Object.assign(T,{mesh:P})}const h=u(new _m(.78,1,1,6,1,!0),256,o),p=u(Kd([[0,0,.02,0,.14],[.44,.12,.08,.03,.44],[.83,.41,.086,.04,.78],[1,.79,.051,.019,.94],[.86,1,0,0,.72]]),1152),d=u(Kd(Array.from({length:10},(A,D)=>{const N=D/9;return[us(N*2.08),N**1.48,.083*us(Pu*N)**.86,.021*us(Pu*N),.2+.76*N+.16*us(N*Pu)]})),880),g=u(Kd([[0,.08,.03,0,.48],[.02,.44,.133,.054,.57],[.1,.76,.178,.086,.91],[.26,.95,.097,.04,1.23],[.29,1,0,0,1.04]]),3e3),v=u(new _s(1,10,6),256,o),x=u(D3(),2200),_=[-1,8.44,1.8,4.65,6,10.1,2.4,8.1];let M=0;function w(A,D,N){if(!s)return;const P=M-1,T=A.count,C=A.instanceMatrix.array.slice(D*16,T*16),F=A.instanceColor.array.slice(D*3,T*3),V=new Ye,W=new kt,K=new kt(7836483),Z=new J;s.push((B,G)=>{const X=G?G[P]:B-N;for(let tt=D;tt<T;tt++){const O=(1-(tt-D)/(T-D))*.62,q=Ie.smoothstep(X-O,0,1.12)*(G?1-Ie.smoothstep(X,6,8):1),nt=.22+.78*q;V.fromArray(C,(tt-D)*16).scale(Z.setScalar(nt)),A.setMatrixAt(tt,V),W.fromArray(F,(tt-D)*3).lerp(K,(1-q)**2),A.setColorAt(tt,W)}A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,A.boundingSphere=null})}function S(A,D,N,P,T,C=!1){const F=new J(A,N,D),V=new J(A+(t()-.5)*.45,0,D+(t()-.5)*.18);V.y=Pn(V.x,V.z)-.07,F.y=Math.max(V.y+.28,F.y);const W=F.clone().sub(V).normalize(),K=C?.016:.0065;h(V.clone().lerp(F,.5),W,0,K,F.distanceTo(V),K,new kt(C?6521165:4813108));for(let B=0;B<5;B++){const G=Math.min(.73,F.distanceTo(V)*.51)*(.32+t()*.61),X=V.clone().lerp(F,B*(C?.023:.12)),tt=new kt(2381886).lerp(new kt(8758847),t()*.72);p(X,W,B*2.4+A*6,G,G,G*(.43+t()*.64),tt)}const Z=new kt(T).multiplyScalar(C?1.38:.69+.16*us(A*27+D*17));if(C){const B=x.mesh.count,G=Math.round(115+P*365);for(let tt=0;tt<G;tt++){const O=tt*2.39996,q=2*(tt+.5)/G-1,nt=Math.sqrt(1-q*q),at=new J(xx(O)*nt,q,us(O)*nt),_t=P*(.9+t()*.16),yt=Z.clone().lerp(new kt(16762862),t()**4*.36);x(F,at,t()*tm,_t,_t,_t,yt.multiplyScalar(.69+q*.24+t()*.4))}v(F,Zd,0,P*.48,P*.47,P*.48,Z.multiplyScalar(.28));const X=_[M++];w(x.mesh,B,X),w(v.mesh,v.mesh.count-1,X)}else{const B=new J(t()-.5,.3+t()*.73,.18+t()*.92).normalize(),G=9+Math.floor(6*t());for(let X=0;X<G;X++){const tt=P*(.87+t()*.23);g(F,B,(X+t()*.29)*tm/G,tt*1.12,tt*(t()*1.36+.32),tt,Z)}v(F,B,0,P*.31,P*.23,P*.31,new kt(15701025))}}for(const[A,D,N,P,T]of[[-1.23,1.82,-1.02,.37,11808899],[-.42,2.02,-1.43,.29,11355804],[-1.57,1.28,-.77,.214,9905260],[1.42,1.93,-1.42,.248,12732047],[3.13,1.5,-1.49,.36,10368904],[3.84,1.12,-1.28,.29,12600705],[-2.65,1.04,-1.64,.21,9910156],[-4.02,1.55,-1.47,.28,10303369]])S(A,N,D,P,T,!0);const y=16773580,U=7636940,R=16164662,b=14242667;for(const[A,D,N,P,T,C,F]of[[-1.36,-1.23,.66,.67,.13,10,R],[-.53,-1.69,.78,.86,.078,13,y],[.03,-1.46,.48,.62,.1,12,U],[1.52,-.83,.51,.39,.12,9,b],[1.24,-.14,.17,.54,.079,8,y],[-1.5,.49,-.17,.5,.085,7,U],[-1.26,2.88,-1.29,.8,.118,10,y],[-.84,3.24,-1.62,.6,.098,8,R],[1.31,2.98,-1.19,.65,.094,12,U],[.63,3.44,-1.84,.66,.11,7,b],[-2.55,-.22,.48,.76,.15,13,b],[2.94,-.85,.59,.61,.13,14,R],[3.04,.17,.26,.91,.125,14,y],[3.74,.1,.41,1.06,.11,12,b],[-3.52,-.15,.2,.9,.135,10,y],[-3.98,.84,.19,.9,.13,12,R],[2.55,1.29,-.22,.92,.12,12,b],[-2.42,1.07,-.28,1.06,.118,13,R]])for(let V=0;V<C;V++){const W=(t()-.5)*P,K=(t()-.5)*.43;S(A+W,D+K,N+(t()-.43)*.56,T*(.59+t()*.55),F)}for(let A=0;A<75;A++){const D=(t()-.5)*6.7,N=2.54+t()*1.12,P=new J(D,Pn(D,N)-.04,N);for(let T=0;T<11;T++){const C=(.13+t()*.38)*(Math.abs(D)<.52?.58:1),F=new kt(2379064).lerp(new kt(9481794),t()*.84);d(P,Zd,T*2.4+D,C*(1.08+.38*us(D*12)),C,C*(.52+t()),F)}}return n}function yx(){const s=cn(331),t=new nn;t.name="Sapling",t.position.set(.13,Pn(.13,-2.15)-.06,-2.15);const n=J,a=new wi({color:6768430}),o=[],c=Ii((b,A)=>{const D=Math.sin(b*Math.PI)**.86*(.32+.012*Math.cos(b*62));return new n(b,Math.sin(b*3)*.15-b*b*.22+Math.abs(A)*D*.39,A*D)},4,14),u=[],h=c.attributes.uv;for(let b=0;b<h.count;b++){const A=h.getX(b),N=.53+.61*h.getY(b)+(A===.5?.31:A*.18);u.push(N,N,N*.95)}c.setAttribute("color",new Ce(u,3));const p=new Gi(c,new wi({vertexColors:!0,side:Dn}),256);t.add(p);const d=new Ke;let g=0;const v=cn(235),x=Ii((b,A)=>new n(b,b*b*.35+A*A*.14,A*Math.sin(Math.PI*b)**.55*(.29+.53*b)),4,6),_=new Gi(x,new wi({side:Dn}),400),M=new Gi(new _s(.25,7,5),new wi({color:16756543}),80);t.add(_,M);let w=0,S=0;function y(b,A){const D=w++,N=v()*Math.PI*2,P=.46+v()*1.34,T=.061+v()*.06,C=new kt(16750504).lerp(new kt(16772567),v());o.push(()=>{const F=S,V=Ie.smoothstep(F,A,A+.05)*(1-Ie.smoothstep(F,1.1,1.25)),W=Ie.smoothstep(F,A+.02,A+.095);d.position.copy(b),d.scale.setScalar(T*V*(.46+.54*W)),d.rotation.set(P,N,0,"XYZ"),d.updateMatrix(),M.setMatrixAt(D,d.matrix);for(let K=0;K<5;K++)d.rotation.set(P,N+K*2*Math.PI/5,(1-W)*1.24,"XYZ"),d.updateMatrix(),_.setMatrixAt(D*5+K,d.matrix),_.setColorAt(D*5+K,new kt(14959222).lerp(C,W))})}function U(b,A,D,N,P,T){const C=A.clone().sub(b),F=new ms([new n,C.clone().multiplyScalar(.43).add(new n(-.15,-.07,.08).multiplyScalar(C.length()*.43)),C.clone().multiplyScalar(.74).add(new n(.04,.04,-.035)),C]),V=new ve(Js(F,D,.72,[],.8,T?9:32),a);V.position.copy(b),t.add(V);const W=V.geometry.attributes.position,K=W.clone(),Z=V.geometry.parameters.tubularSegments,B=V.geometry.parameters.radialSegments+1,G=new n,X=new n,tt=Array.from({length:Z+1},(q,nt)=>F.getPointAt(nt/Z));if(V.geometry.computeBoundingSphere(),o.push(q=>{const nt=Ie.clamp((q-N)/P,0,1);if(V.visible=nt>0,!V.visible)return;const at=nt*Z,_t=Math.floor(at);for(let yt=0;yt<W.count;yt++){const Q=Math.min(yt,_t*B+yt%B);if(G.fromBufferAttribute(K,Q),yt!==Q)G.lerpVectors(tt[_t],tt[_t+1],at-_t);else{const rt=Math.floor(yt/B);X.copy(tt[rt]),G.lerp(X,1-Ie.smoothstep(at-rt,0,T?3:7))}W.setXYZ(yt,G.x,G.y,G.z)}W.needsUpdate=!0}),T<2){const q=T?3:7;for(let nt=0;nt<q;nt++){const at=(T?.32:.46)+nt*(T?.24:.081),_t=F.getPointAt(at).add(b),yt=nt*2.4+(T?Math.atan2(C.z,C.x)+1.4:.35),Q=T?.21+s()*.15:1.16-.104*nt,rt=T?.16+s()*.2:.69+s()*.36-.057*nt,vt=_t.clone().add(new n(Math.cos(yt)*Q,rt,Math.sin(yt)*Q*.64));U(_t,vt,D*.5,N+at*P,T?.14:.26,T+1)}}if(T===2)for(const q of[.42,.73,1]){const nt=Math.max(N+P*q,.835+.105*v());y(F.getPointAt(q).add(b),nt)}const O=T===2?8:6;for(let q=0;q<O;q++){const nt=.13+.86*q/(O-1),at=N+P*nt,_t=F.getPointAt(nt).add(b),yt=q*2.4+s()*.49,Q=.17+.15*s(),rt=new kt(3765827).lerp(new kt(10139206),s()*.75),vt=g++;o.push(Rt=>{const wt=Ie.smoothstep(Rt,at,at+.09);d.position.copy(_t),d.rotation.set(.5+.54*Math.sin(yt),yt,1.34-wt*1.1,"YZX"),d.scale.setScalar(Q*wt),d.updateMatrix(),p.setMatrixAt(vt,d.matrix),p.setColorAt(vt,new kt(14055992).lerp(rt,wt))})}}U(new n,new n(.29,3.26,.1),.052,-.04,.73,0),p.count=g,M.count=w,_.count=w*5;function R(b,A=b){S=A,o.forEach(D=>D(b));for(const D of[p,M,_])D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),D.boundingSphere=null}return{tree:t,seek:R}}function U3(s,t){const n=new nn;function a(v,x,_,M){const w={seek:()=>{}},S=js(v,s,t,w);return S.scale.multiplyScalar(M),S.position.set(x,Pn(x,_)+1.72*S.scale.y-.04,_),n.add(S),{body:S,clock:w}}const o=a(sa,.64,-.94,.75),c=a(ep,.38,-.26,.64),u=a($s,-.89,0,.86),h=[],p=yx(),d=[];n.add(p.tree,Em(h),Tm(d));function g(v){const x=XS(v);o.body.visible=x.standing,o.clock.seek(x.first,0),c.body.visible=x.second>0,c.clock.seek(x.second,0),u.clock.seek(x.fern,0),p.seek(x.tree),h.forEach((_,M)=>_(x.caps[M])),d.forEach(_=>_(x.morning))}return{group:n,seek:g}}function Sx(s){const t=new Set,n=new Set;s.traverse(a=>{a instanceof Gi&&a.dispose(),a instanceof ve&&(t.add(a.material),n.add(a.geometry))}),t.forEach(a=>a.dispose()),n.forEach(a=>a.dispose())}function N3(){const s=cn(409),t=Ii((h,p)=>new J((h-.5)*2,.16*p*p+.08*Math.sin(5*h),p*.49*Math.sin(Math.PI*h)),4,7),n=new Gi(t,new wi({side:Dn}),Kn.length*12),a=new Ke,o=Array.from({length:n.count},(h,p)=>{const d=p%Kn.length,g=Kn[d].x+s()*.8-.4,v=2.67+s()*.52;a.position.set(g,Pn(g,v)+.028,v);const x=new J(Pn(g-.03,v)-Pn(g+.03,v),.06,Pn(g,v-.03)-Pn(g,v+.03)).normalize();return a.quaternion.setFromUnitVectors(new J(0,1,0),x),a.rotateY(s()*Math.PI*2),a.scale.setScalar(.06+s()*.095),a.updateMatrix(),n.setColorAt(p,new kt(7684132).lerp(new kt(14983242),s())),{bed:d,base:a.matrix.clone(),threshold:s()*.38}}),c=new J;function u(h){o.forEach(({bed:p,base:d,threshold:g},v)=>{const x=Ie.smoothstep(h.beds[p].litter,g,g+.16);n.setMatrixAt(v,a.matrix.copy(d).scale(c.setScalar(x)))}),n.instanceMatrix.needsUpdate=!0,n.boundingSphere=null}return{mesh:n,seek:u}}function L3(s,t){const n=new nn,a=yx(),o=N3(),c=[],u=[],h=Tm(u);n.add(a.tree,Em(c),h,o.mesh);const p=new Map;function d(g){a.seek(g.tree,g.blossom),o.seek(g),c.forEach((v,x)=>v(N1(g.caps[x]))),u.forEach(v=>v(g.day,g.globes)),g.beds.forEach(({plant:v},x)=>{let _=p.get(x);if(_&&(v==null?void 0:v.id)!==_.id&&(n.remove(_.body),Sx(_.body),p.delete(x),_=void 0),!!v){if(!_){const M={seek:()=>{}},w=js(v.genome,s,t,M),{x:S,z:y,scale:U}=Kn[x];w.scale.multiplyScalar(U),w.position.set(S,Pn(S,y)+1.72*w.scale.y-.04,y),w.traverse(R=>{R instanceof ve&&(R.castShadow=R.receiveShadow=!0)}),n.add(w),_={id:v.id,body:w,clock:M},p.set(x,_)}_.clock.seek(WS(v),v.stress)}})}return{group:n,seek:d}}const O3=["Daylight","Forest","Night","Studio"];function C1(s,t,n){const a=cn(223),o=Math.round(Math.min(1200,2048/n)),c=Math.round(o*n);s.width=c,s.height=o;const u=s.getContext("2d");if(t==="Daylight")return P3(u,c,o);const h=t==="Night",p=t==="Studio";u.fillStyle=p?"#292834":h?"#03081c":"#031614",u.fillRect(0,0,c,o);function d(v,x,_,M){const w=u.createRadialGradient(v,x,0,v,x,_);w.addColorStop(0,M),w.addColorStop(1,"transparent"),u.fillStyle=w,u.fillRect(v-_,x-_,_*2,_*2)}if(p){d(c*.45,o*.32,o*.86,"#a3999b");return}d(c*.35,o*.05,o*.91,h?"#203664":"#43897a"),d(c*.25,0,o*.48,h?"#404375":"#b4c595"),d(c*.85,o*.68,o*.56,h?"#251942":"#0b6059"),u.filter="blur(16px)";for(let v=0;v<80;v++){const x=a()*c;u.strokeStyle=v%3?"#00111255":"#01142333",u.lineWidth=o*a()*.08,u.beginPath(),u.moveTo(x,o*1.1),u.quadraticCurveTo(x+o*.14,o*.4,x+(x-c*.34)*.65,-o*.15),u.stroke()}u.filter="none",u.globalCompositeOperation="lighter";for(let v=0;v<18;v++){const x=(.17+a()*.24)*c,_=o*(.01+a()*.1),M=u.createLinearGradient(x,0,x+_,-_*.39);M.addColorStop(0,"transparent"),M.addColorStop(.5,h?"#666dff05":"#dbffcf09"),M.addColorStop(1,"transparent"),u.fillStyle=M,u.fillRect(0,0,c,o)}for(let v=0;v<235;v++){const x=a()*c,_=Math.pow(a(),1.5)*o,M=o*(.003+a()**3*.06),w=u.createRadialGradient(x,_,0,x,_,M),S=h?"#9a99ff":a()<.3?"#ffdb81":"#8df9c1",y=.025+a()**3*.21;u.globalAlpha=y,w.addColorStop(0,S),w.addColorStop(a()*.84,S+"c0"),w.addColorStop(1,"transparent"),u.fillStyle=w,u.fillRect(x-M,_-M,M*2,M*2)}u.globalAlpha=1,u.globalCompositeOperation="source-over";for(let v=0;v<31;v++){const x=v<7,_=v%2?1:-1,M=o*(.18+a()*.53);u.save(),u.translate(v<18?_>0?0:c:a()*c,x?-.07*o:(v<18?.5+a()*.6:1.07)*o),u.scale(_*M,(x?-1:1)*M),u.rotate(a()-.65);const w=v<13?"#011715a0":v<23?"#062421ca":"#011513";u.fillStyle=u.strokeStyle=h?"#020818cf":w,u.filter="blur("+(v<13?9:3)+"px)",u.lineWidth=.009,u.beginPath(),u.moveTo(0,0),u.quadraticCurveTo(.25,-.7,.86,-.7),u.stroke();for(let S=0;S<19;S++){const y=S/19,U=.5*y+.36*y*y,R=-1.4*y+.7*y*y;for(const b of[-1,1]){u.save(),u.translate(U,R),u.rotate((y-1)*1.2+b*.97);const A=(1-y**2)*(.17+a()*.11);u.scale(A,A),u.beginPath(),u.moveTo(0,0),u.bezierCurveTo(.3,-.27,.7,-.12,1,.2),u.quadraticCurveTo(.38,.04,0,0),u.fill(),u.restore()}}u.restore()}const g=u.createRadialGradient(c/2,o*.43,0,c/2,o*.43,Math.hypot(c,o)*.55);g.addColorStop(.25,"transparent"),g.addColorStop(1,"#00060ab0"),u.fillStyle=g,u.fillRect(0,0,c,o)}function P3(s,t,n){const a=cn(312),o=s.createLinearGradient(0,0,0,n);for(const[_,M]of[[0,"#bedfe7"],[.2,"#fff3ce"],[.41,"#b7c779"],[.62,"#375e42"],[1,"#132d24"]])o.addColorStop(_,M);s.fillStyle=o,s.fillRect(0,0,t,n);const c=document.createElement("canvas");c.width=t,c.height=n;const u=c.getContext("2d");function h(_){s.filter="blur("+Math.round(_*n)+"px)",s.drawImage(c,-.04*t,-.04*n,1.08*t,1.08*n),s.filter="none",u.clearRect(0,0,t,n)}function p(_,M,w,S){u.fillStyle=S,u.beginPath(),u.arc(_,M,w,0,2*Math.PI),u.fill()}const d=["#173d31","#28533b","#528044","#83a44e","#abc267"],g=_=>Math.exp(-(((_/t-.39)*3.9)**2));for(let _=0;_<420;_++){const M=a()*t,w=(.12+g(M)*.18+a()*.48)*n;p(M,w,(.02+a()*.086)*n,d[Math.floor(a()*5)])}h(.017);for(let _=0;_<640;_++){const M=a()*t,w=a()*n*.49,S=g(M)+.32-w/n;if(a()<S*.61)continue;const y=a()<S?"#ffffd681":d[Math.floor(a()*5)]+"94";p(M,w,(.003+a()**2*.04)*n,y)}h(.0045);const v=["#f6b34c","#fffadc","#be5181","#a8acfa","#f6958e","#ebd077"];for(let _=0;_<2;_++){for(let M=0;M<78;M++){const w=a()*t,S=n*(.195+_*.12+g(w)*.063+a()*.22),y=v[Math.floor(a()*v.length)];for(let U=0;U<6;U++){const R=w+(a()-.5)*n*.12,b=S+(a()-.5)*n*.1;u.strokeStyle=d[Math.floor(a()*5)],u.lineWidth=n*(.002+.009*a()),u.beginPath(),u.moveTo(R,b),u.lineTo(R+(a()-.5)*n*.15,b+n*.28),u.stroke(),M%3===0&&p(R,b,n*(.004+a()*.014),y)}}h(_?.004:.007)}for(let _=0;_<96;_++){const M=a()*t,w=a()*n*.42;p(M,w,n*(.003+a()**2*.022),a()<.5?"#fff7b73d":"#f1ffe85d")}h(.002);const x=s.createRadialGradient(t*.33,n*.13,0,t*.33,n*.13,n*.54);x.addColorStop(0,"#fff7cf72"),x.addColorStop(1,"#fff7cf00"),s.fillStyle=x,s.fillRect(0,0,t,n)}function z3(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"#fffac5"),n.addColorStop(.13,"#ffbd53b0"),n.addColorStop(.41,"#ff97192a"),n.addColorStop(1,"#ffbe3b00"),t.fillStyle=n,t.fillRect(0,0,64,64),new sx(s)}function Mx(s,t){const n=new $w({canvas:s,antialias:!0,alpha:!0}),a=new Gu(-1,1,1,-1,.1,30),o=new Wb,c=new Y_(16773080,3.6);c.position.set(-4,6,5),n.shadowMap.enabled=!0,n.shadowMap.type=Ji,c.castShadow=!0;const u=c.shadow;u.autoUpdate=!1;const h=t?768:256;u.mapSize.set(h,h),u.camera=new Gu(-3,3,3,-3,2,15),u.bias=-.0012,u.radius=5,u.blurSamples=9,u.intensity=.74;const p=new Y_(14150143,1.35);p.position.set(1,4,-2);const d=new dE(16318463,9617067,1.15);o.add(c,p,d);const g=o3(),v=z3(),x=new Mn,_=cn(38),M=new Float32Array(170*3);for(let At=0;At<M.length;At++)M[At]=(_()-.5)*[14,11,6][At%3];x.setAttribute("position",new mi(M,3));const w=new Qb(x,new ax({transparent:!0,opacity:.48,map:v,depthWrite:!1,blending:lp}));w.renderOrder=6,o.add(w);const S={value:1};let y,U,R,b,A,D,N;const P=new J;let T="",C=qu,F=!0,V=0,W;const K=new J;let Z=!1,B="Forest",G=0,X=0,tt=1,O=5,q=1,nt=0,at=-100,_t=!0;const yt=window.matchMedia("(prefers-reduced-motion: reduce)"),Q=new Map,rt=new ie;function vt(){const{clientWidth:At,clientHeight:lt}=s;if(!At||!lt||!t)return;q=At/lt,O=Math.max(5.3,3.95/q),R&&(O=Math.max(D||N?6.85:5.85,3.46/q)),U&&(O=Math.max(4.93/Math.max(.46,1-247/lt),4.35/q),V=-O*Math.min(.1,49/lt));const Lt=Math.min(window.devicePixelRatio,2,Math.sqrt(2e6/(At*lt)));n.setPixelRatio(Lt),n.setSize(At,lt,!1),w.material.size=13*Lt,C1(t,B,q),_t=!0}const Rt=new ResizeObserver(vt);t?(Rt.observe(s),vt()):(w.visible=!1,n.setSize(240,240,!1));function wt(){return T==="Dewcap"?Math.max(1.59,1.48/q):T==="Whispergrass"?Math.max(2.09,1.65/q):T?Math.max(2.05,2.33/q):W?Math.max(1.55/q,2.45):O}function Xt(At){if(!y)return;const lt=yt.matches||D?0:At*.001,Lt=wt()/(2*tt);R?a.rotation.set(0,0,0):a.rotation.set(-.012*Math.sin(lt*.71),0,-.018*Math.sin(lt*.83)),a.top=Lt,a.bottom=-Lt,a.right=Lt*q,a.left=-a.right,a.updateProjectionMatrix(),(y.rotation.x!==X||y.rotation.y!==G)&&(y.rotation.set(X,G,0,"YXZ"),u.needsUpdate=!0),R?(K.copy(P).applyQuaternion(y.quaternion),a.position.set(K.x+rt.x,K.y+rt.y,10)):W?(W.getWorldPosition(K),a.position.set(K.x+rt.x+.09,K.y+rt.y-Lt*.04,10)):a.position.set(rt.x,rt.y+(U?V:q<.78?-O*.04:0),10),a.position.applyQuaternion(a.quaternion),w.position.y=Math.sin(lt*.16)*.48,w.rotation.z=Math.sin(lt*.21)*.09,b==null||b.breeze(lt),n.render(o,a)}function Re(At){nt=requestAnimationFrame(Re),!(document.hidden||!_t&&(D||yt.matches||At-at<32))&&(at=At,_t=!1,Xt(At))}t&&(nt=requestAnimationFrame(Re));function Y(At,lt,Lt=lt){const H=s.getBoundingClientRect(),L=Ie.clamp(At,1,4),ct=wt(),xt=(dt,Bt)=>new ie(dt.x-H.left-H.width*.5,H.top+H.height*.5-dt.y).multiplyScalar(ct/(Bt*H.height));rt.add(xt(Lt,tt)).sub(xt(lt,L)),tt=L;const St=ct*(1-1/tt)*.5;rt.x=Ie.clamp(rt.x,-St*q,St*q),rt.y=Ie.clamp(rt.y,-St,St),_t=!0}function he(){G=0,X=T==="Dewcap"?.05:T==="Velvetmoss"?.47:R?.26:0,tt=1,rt.set(0,0),_t=!0}function ee(At){At.preventDefault(),Y(tt*Math.exp(-At.deltaY*.0014),new ie(At.clientX,At.clientY))}function Wt(At){s.setPointerCapture(At.pointerId),Q.set(At.pointerId,new ie(At.clientX,At.clientY))}function Pt(At){Q.delete(At.pointerId)}function De(At){const lt=Q.get(At.pointerId);if(!lt)return;const Lt=new ie(At.clientX,At.clientY);if(Q.size===1)G+=(Lt.x-lt.x)*.009,R&&(G=Ie.clamp(G,-.51,.51)),X=Ie.clamp(X+(Lt.y-lt.y)*.008,R?-.12:-1.2,R?.79:1.2);else{const H=Array.from(Q.values()).find(L=>L!==lt);Y(tt*Lt.distanceTo(H)/Math.max(1,lt.distanceTo(H)),Lt.clone().lerp(H,.5),lt.clone().lerp(H,.5))}lt.copy(Lt),_t=!0}s.addEventListener("wheel",ee,{passive:!1}),s.addEventListener("pointerdown",Wt),s.addEventListener("pointermove",De),s.addEventListener("lostpointercapture",Pt),s.addEventListener("dblclick",he);function Yt(){y&&(o.remove(y),Sx(y))}return{reset:he,update(At,lt=!1,Lt=!1,H=!1,L=!1,ct=!1){Yt(),W=void 0;const xt=Lt!==!!U||H!==!!R||L!==!!D||ct!==!!N;R=H?w3():void 0,b=H?C3():void 0,T="",P.set(0,0,0),C=qu,F=!0,A=void 0,D=L?U3(g,S):void 0,N=ct?L3(g,S):void 0,U=Lt?{seek:()=>{}}:void 0,xt&&(he(),vt()),Z=At.family==="Silverfrond",y=new nn;const St=D??N;if(R&&b&&St)y.add(R.group,b.grass,St.group),P.y=.17;else if(R&&b){A={seek:()=>{}};const dt=js(sa,g,S,A),Bt=js($s,g,S);dt.scale.setScalar(.75),dt.position.set(.64,Pn(.64,-.94)+1.72*.75-.04,-.94),Bt.scale.multiplyScalar(.86),Bt.position.set(-.89,Pn(-.89,0)+1.72*Bt.scale.y-.05,0),A.seek(43,0),y.add(R.group,dt,Bt,b.grass,Em(),Tm())}else if(lt){const dt=js($s,g,S),Bt=js(sa,g,S);dt.scale.multiplyScalar(.73),dt.position.set(-.49,-.75,.21),Bt.scale.setScalar(.73),Bt.position.set(.54,.31,-.28),y.add(Bt,dt)}else y.add(js(At,g,S,U)),U&&(y.add(m3()),U.seek(0,0));y.traverse(dt=>{dt instanceof ve&&(dt.castShadow=dt.receiveShadow=!0)}),b==null||b.grass.traverse(dt=>{dt.castShadow=!1}),u.needsUpdate=!0,o.add(y),_t=!0},showWorld(At){N==null||N.seek(At);const lt=R==null?void 0:R.group.getObjectByName("Velvetmoss");if(lt instanceof Gi){const Lt=At.beds[1].water;lt.material.color.setRGB(1.16-.24*Lt,.57+.52*Lt,.55+.46*Lt)}u.needsUpdate=_t=!0},gardenView(At,lt,Lt,H=0){R&&(C!==lt&&R.setMoss(lt),C=lt,D&&D.seek(H),F!==Lt&&(A==null||A.seek(Lt?43:29,0)),F=Lt,T!==At&&(T=At,he(),At==="Velvetmoss"?P.set(-.49,-.86,1):At==="Whispergrass"?P.set(1.18,-.39,.43):At==="Dewcap"?P.set(.76,-.62,1.23):P.set(0,0,0)),u.needsUpdate=_t=!0)},followCurl(At){W=At?y==null?void 0:y.getObjectByName("Unrolling edge"):void 0;const lt=y==null?void 0:y.getObjectByName("Outer fronds");lt&&(lt.visible=!W),he(),u.needsUpdate=!0},seek(At,lt){U&&(U.seek(At,lt),u.needsUpdate=_t=!0)},setLight(At){if(At===B)return;B=At;const lt=B==="Daylight";S.value=lt?1.28:B==="Night"?.53:B==="Studio"?1.14:1,c.color.set(B==="Night"?12177405:16773080),c.intensity=lt?4.1:3.6*S.value**2,p.color.set(lt?16773566:14150143),p.intensity=lt?2.45:1.35*S.value,d.intensity=lt?2.55:1.15*S.value**2,w.material.opacity=lt?.19:.48,w.visible=B!=="Studio",t&&C1(t,B,q),_t=!0},thumbnail(){const At=document.createElement("canvas");At.width=At.height=t?144:240;const lt=At.getContext("2d"),Lt=[G,X,tt],H=rt.clone();G=X=0,rt.set(0,(Z?0:.14)+(q<.78?O*.04:0)),tt=O*Math.min(1,q)/(Z?4.2:4.56),Xt(0);const L=Math.min(s.width,s.height);return lt.fillStyle="#0c2524",lt.fillRect(0,0,At.width,At.height),lt.drawImage(s,(s.width-L)/2,(s.height-L)/2,L,L,0,0,At.width,At.height),[G,X,tt]=Lt,rt.copy(H),t&&Xt(at),At.toDataURL("image/webp",.82)},get triangles(){return n.info.render.triangles},dispose(){cancelAnimationFrame(nt),Rt.disconnect(),s.removeEventListener("wheel",ee),s.removeEventListener("pointerdown",Wt),s.removeEventListener("pointermove",De),s.removeEventListener("lostpointercapture",Pt),s.removeEventListener("dblclick",he),Yt(),g.dispose(),u.dispose(),v.dispose(),x.dispose(),w.material.dispose(),n.dispose(),t||n.forceContextLoss()}}}const io=new Map;function B3({family:s,batch:t,select:n}){const a=s+t,o=Kt.useMemo(()=>kS(s,t),[s,t]),[c,u]=Kt.useState(io.get(a)??[]),[h,p]=Kt.useState(!1);return Kt.useEffect(()=>{const d=io.get(a)??[];if(d.length===o.length)return;io.set(a,d),io.size>4&&io.delete(io.keys().next().value);let g,v=requestAnimationFrame(x);function x(){try{if(g??(g=Mx(document.createElement("canvas"))),g.update(o[d.length]),d.push(g.thumbnail()),u([...d]),d.length<o.length){v=requestAnimationFrame(x);return}}catch{p(!0)}g==null||g.dispose(),g=void 0}return()=>{cancelAnimationFrame(v),g==null||g.dispose()}},[a,o]),k.jsxs(k.Fragment,{children:[k.jsx("div",{className:"sheet","aria-busy":!h&&c.length<o.length,children:o.map((d,g)=>k.jsxs("button",{className:"study",onClick:()=>n(d),"aria-label":s+" "+(g+1),children:[c[g]&&k.jsx("img",{src:c[g],alt:""}),k.jsx("span",{children:String(g+1).padStart(2,"0")})]},d.seed))}),h&&k.jsx("p",{role:"status",children:"Some previews are unavailable. Choose a number to inspect it in 3D."})]})}function I3({current:s,select:t}){const[n,a]=Kt.useState(s.family),[o,c]=Kt.useState(s.batch??1);return k.jsxs(k.Fragment,{children:[k.jsxs("div",{className:"series",children:[k.jsx("div",{className:"switcher",children:nm.map(u=>k.jsx("button",{"aria-pressed":n===u,onClick:()=>{a(u),c(u===s.family?s.batch??1:1)},children:u},u))}),k.jsxs("div",{className:"paging",children:[k.jsx("button",{disabled:o===1,title:"Previous batch",onClick:()=>c(o-1),children:k.jsx(be,{name:"chevron"})}),k.jsxs("span",{children:["Batch ",o]}),k.jsx("button",{title:"Next batch",onClick:()=>c(o+1),children:k.jsx(be,{name:"chevron"})})]})]}),k.jsx(B3,{family:n,batch:o,select:t},n+o)]})}function F3({family:s,seek:t,close:n,hidden:a}){const[o,c]=Kt.useState(0),[u,h]=Kt.useState(!0),[p,d]=Kt.useState(!1),[g,v]=Kt.useState(0),x=o>=uo,_=n3(s,o),M=g!==Number(p);Kt.useEffect(()=>{if((!u||x)&&!M)return;let y=performance.now(),U;function R(b){if(U=requestAnimationFrame(R),b-y<32)return;const A=Math.min(b-y,180)/1e3;y=b,u&&!x&&c(D=>Math.min(uo,D+A*3)),M&&v(D=>p?Math.min(1,D+A):Math.max(0,D-A))}return U=requestAnimationFrame(R),()=>cancelAnimationFrame(U)},[u,x,M,p]),Kt.useEffect(()=>{t(o,g)},[o,g,t]);function w(y){h(!1),c(y)}const S=x?"Replay":u?"Pause":"Play";return k.jsxs("footer",{className:"timeline",hidden:a,"aria-label":"Growth study",children:[k.jsxs("div",{className:"time-actions",children:[k.jsx("button",{className:"mutate","aria-label":S,title:S,onClick:()=>{x&&c(0),h(x||!u)},children:k.jsx(be,{name:x?"reset":u?"pause":"play"})}),k.jsxs("div",{className:"time-title",children:[k.jsxs("small",{children:[s," · Day ",Math.floor(o)]}),k.jsx("h2",{children:_})]}),k.jsxs("button",{className:"glass drought",title:p?"Restore moisture":"Simulate drought",onClick:()=>d(!p),children:[k.jsx(be,{name:"drop"}),p?"Water":"Dry out"]}),k.jsx("button",{className:"glass","aria-label":"Close growth study",onClick:n,children:k.jsx(be,{name:"close"})})]}),k.jsx("input",{"aria-label":"Plant age",type:"range",min:"0",max:uo,step:"0.1",value:o,"aria-valuetext":`Day ${Math.floor(o)}, ${_}`,onChange:y=>w(Number(y.target.value))}),k.jsx("div",{className:"stages",children:Jp[s].map(([y,U])=>k.jsx("button",{"aria-current":U===_?"step":void 0,onClick:()=>w(y),children:U},y))})]})}const bx="tamaguchi:specimens:1",Am="tamaguchi:current:1";function H3(){try{return JSON.parse(localStorage.getItem(bx)??"[]").flatMap(t=>{var a;const n=U1(t.genome);return n&&((a=t.image)!=null&&a.startsWith("data:image/"))?[{...t,genome:n}]:[]})}catch{return[]}}function Qd(s=Am,t=sa){try{return U1(JSON.parse(localStorage.getItem(s)??"null"))??t}catch{}return t}const Jd=s=>Am+":"+s,Al=s=>String(s).padStart(2,"0"),$d={Daylight:"sun",Forest:"sprout",Studio:"studio",Night:"moon"},G3=["Look at the fern, the space above the rock and the bare patch beside the root.","The first Dewcaps have pushed up beside the mossy rock.","Moonveil’s lilac petals have parted above the little blue flowers.","Moonveil is wide open. Look for the golden stamens.","A tall fern frond has unrolled to the left of Moonveil.","The purple globe on the right is opening. Look for Dewcaps on the left.","Moonveil has bowed its head, revealing the first fork in a young tree.","A few dry petals still cling to the flower.","The flower has shed its petals and revealed a seed capsule.","Another purple globe has opened beside the tree.","The old stalk is gone. A new green bud stands above the rock.","A second Moonveil has opened. Compare its colour and petals with the first.","Look for the first pink blossoms among the leaves of the young tree.","The crown is in bloom. The tree has reached its full garden size."];function V3(){const s=Kt.useRef(null),t=Kt.useRef(null),n=Kt.useRef(null),[a,o]=Kt.useState(!1),[c,u]=Kt.useState(()=>Qd()),[h,p]=Kt.useState(!1),[d,g]=Kt.useState(()=>new URLSearchParams(location.search).has("simulate")),[v,x]=Kt.useState(()=>d||new URLSearchParams(location.search).has("living")),[_,M]=Kt.useState(()=>!v&&new URLSearchParams(location.search).has("mornings")?1:0),w=_>0,[S,y]=Kt.useState(()=>v||w||new URLSearchParams(location.search).has("garden")),U=Kt.useCallback(lt=>{var Lt;return(Lt=n.current)==null?void 0:Lt.showWorld(lt)},[]),[R,b]=Kt.useState(!1),[A,D]=Kt.useState(""),[N,P]=Kt.useState(qu),[T,C]=Kt.useState(!0),[F,V]=Kt.useState(!1),[W,K]=Kt.useState(!1),[Z,B]=Kt.useState(()=>({Moonveil:Qd(Jd("Moonveil"),Zs.Moonveil),Silverfrond:Qd(Jd("Silverfrond"),Zs.Silverfrond)})),[G,X]=Kt.useState([]),[tt,O]=Kt.useState(H3),[q,nt]=Kt.useState("Forest"),[at,_t]=Kt.useState("Daylight"),yt=S?at:q,[Q,rt]=Kt.useState(!1),[vt,Rt]=Kt.useState(),[wt,Xt]=Kt.useState(""),[Re,Y]=Kt.useState(),he=Kt.useRef(null),ee=tt.some(lt=>nu(lt.genome,c));Kt.useEffect(()=>{var Lt;if(!((Lt=s.current)!=null&&Lt.getContext("webgl2",{antialias:!0,alpha:!0}))){o(!0);return}const lt=Mx(s.current,t.current);return n.current=lt,()=>lt.dispose()},[]),Kt.useEffect(()=>{var lt;(lt=n.current)==null||lt.update(c,h,F,S,w,v)},[c,h,F,S,w,v]),Kt.useEffect(()=>{var lt;S&&!v&&((lt=n.current)==null||lt.gardenView(A,N,T,_))},[S,A,N,T,_,v]),Kt.useEffect(()=>{B(lt=>({...lt,[c.family]:c}));try{localStorage.setItem(Am,JSON.stringify(c)),localStorage.setItem(Jd(c.family),JSON.stringify(c))}catch{Xt("This browser can’t keep changes after you leave.")}},[c]),Kt.useEffect(()=>{var lt;(lt=n.current)==null||lt.setLight(yt)},[yt]),Kt.useEffect(()=>{var lt,Lt,H;vt?((lt=he.current)==null||lt.showModal(),(Lt=he.current)==null||Lt.scrollTo(0,0)):(H=he.current)==null||H.close(),Y(void 0)},[vt]),Kt.useEffect(()=>{const lt=Lt=>{if(w&&!Lt.altKey&&!Lt.ctrlKey&&!Lt.metaKey){const H=Lt.key==="ArrowRight"?1:Lt.key==="ArrowLeft"?-1:0;(H||Lt.key==="Home"||Lt.key==="End")&&(Lt.preventDefault(),b(!1),M(L=>H?Math.min(wa,Math.max(1,L+H)):Lt.key==="Home"?1:wa))}Lt.key==="Escape"&&(w&&!Q&&!R&&M(0),b(!1),rt(!1),V(!1),D(""))};return window.addEventListener("keydown",lt),()=>window.removeEventListener("keydown",lt)},[w,Q,R]),Kt.useEffect(()=>{if(!wt)return;const lt=setTimeout(()=>Xt(""),2800);return()=>clearTimeout(lt)},[wt]);function Wt(){X(lt=>lt.length&&nu(lt[lt.length-1],c)?lt:[...lt.slice(-49),c])}function Pt(lt){var Lt;y(!1),Xt(""),nu(c,lt)||Wt(),p(!1),u(lt),(Lt=n.current)==null||Lt.reset(),Rt(void 0)}function De(lt){Pt(ju(c,crypto.getRandomValues(new Uint32Array(1))[0],lt)),lt&&Xt("Crossed with the selected specimen")}function Yt(lt){try{return localStorage.setItem(bx,JSON.stringify(lt)),O(lt),Y(void 0),!0}catch{return Xt("Couldn’t update your collection. Check browser storage."),!1}}function At(){var Lt;if(ee)return Rt("Collection");const lt=(Lt=n.current)==null?void 0:Lt.thumbnail();lt&&Yt([...tt,{genome:c,image:lt}])&&Xt("Saved to collection")}return k.jsxs("main",{children:[k.jsx("canvas",{ref:t,"aria-hidden":"true"}),k.jsx("canvas",{ref:s,className:"specimen","aria-label":(S?"Forest floor":h?"Both founders":c.family)+". Drag to rotate, pinch or scroll to zoom, double-click to reset."}),k.jsx("div",{className:S?"shade canopy":"shade"}),a?k.jsx("p",{className:"error",children:"The garden needs WebGL 2. Try enabling hardware acceleration in your browser."}):v?k.jsx(gM,{onWorld:U,startInForecast:d,close:()=>{g(!1),x(!1)}}):k.jsxs(k.Fragment,{children:[k.jsxs("header",{className:F?"":S?"lab-header garden-header":"lab-header",children:[!Q&&k.jsxs(k.Fragment,{children:[k.jsxs("div",{className:"brand",children:[k.jsx(be,{name:"flower"}),"Tamaguchi Garden"]}),F&&c.family==="Silverfrond"&&k.jsx("button",{className:"glass grow",onClick:()=>{var lt;(lt=n.current)==null||lt.followCurl(!W),K(!W)},children:W?"Whole fern":"Follow curl"}),S&&!A&&k.jsx("button",{className:"glass garden-link morning-link",onClick:()=>{b(!1),M(w?0:1)},children:w?k.jsxs(k.Fragment,{children:[k.jsx(be,{name:"back"}),"Garden"]}):"14 mornings"}),w&&k.jsx("button",{className:"glass garden-link","aria-expanded":R,onClick:()=>b(!R),children:R?"Hide hint":_===1?"Where to look":"What changed?"}),!F&&!w&&k.jsx("button",{className:"glass garden-link",onClick:()=>{y(!S),D(""),p(!1)},children:S?"Laboratory":"Garden"}),S&&!w&&k.jsx("button",{className:"glass",onClick:()=>Rt("Lighting"),title:"Lighting",children:k.jsx(be,{name:$d[yt]})}),!F&&!S&&k.jsxs(k.Fragment,{children:[k.jsxs("button",{className:"glass collection",onClick:()=>Rt("Gallery"),"aria-label":"Gallery",children:[k.jsx(be,{name:"gallery"}),k.jsx("span",{children:"Gallery"})]}),k.jsxs("button",{className:"glass collection",onClick:()=>Rt("Collection"),"aria-label":"Collection",children:[k.jsx(be,{name:"collection"}),k.jsx("span",{children:"Collection"})]})]})]}),k.jsx("button",{className:Q?"restore":"glass",title:Q?"Show controls":"Hide controls",onClick:()=>rt(!Q),children:k.jsx(be,{name:Q?"show":"hide"})})]}),!Q&&h&&k.jsx("footer",{className:"paired",children:k.jsxs("button",{className:"glass",onClick:()=>Pt(c),children:["Back to ",c.family]})}),F&&k.jsx(F3,{family:c.family,hidden:Q,close:()=>V(!1),seek:(lt,Lt)=>{var H;return(H=n.current)==null?void 0:H.seek(lt,Lt)}}),!Q&&w&&k.jsxs("footer",{className:"clearing mornings",children:[R&&k.jsx("p",{className:"glass morning-note",role:"status",children:G3[_-1]}),k.jsxs("div",{className:"glass morning-bar",children:[k.jsx("button",{disabled:_===1,"aria-label":"Previous morning",onClick:()=>{b(!1),M(_-1)},children:k.jsx(be,{name:"chevron"})}),k.jsxs("div",{className:"morning-date",children:[k.jsxs("span",{"aria-live":"polite",children:["Morning ",_," ",k.jsxs("small",{children:["of ",wa]})]}),k.jsx("input",{"aria-label":"Morning",type:"range",min:"1",max:wa,value:_,onChange:lt=>{b(!1),M(lt.target.valueAsNumber)}})]}),k.jsx("button",{className:"advance","aria-label":_===wa?"Start again":"Next morning",onClick:()=>{b(!1),M(_===wa?1:_+1)},children:k.jsx(be,{name:_===wa?"reset":"chevron"})})]})]}),!Q&&S&&!w&&k.jsxs("footer",{className:"clearing",children:[!A&&k.jsxs("button",{className:"glass living-link",onClick:()=>x(!0),children:[k.jsx(be,{name:"sprout"}),"Living garden"]}),A==="Velvetmoss"&&k.jsx("div",{className:"switcher glass","aria-label":"Moss habit",children:y3.map(lt=>k.jsx("button",{onClick:()=>P(lt),"aria-pressed":lt===N,children:lt},lt))}),k.jsx("div",{className:"garden-bar glass",children:A?k.jsxs(k.Fragment,{children:[k.jsxs("button",{onClick:()=>D(""),children:[k.jsx(be,{name:"back"}),"Garden"]}),k.jsx("h2",{children:A})]}):k.jsxs(k.Fragment,{children:[["Velvetmoss","Whispergrass","Dewcap"].map(lt=>k.jsx("button",{onClick:()=>D(lt),children:lt},lt)),k.jsx("button",{className:"bud-switch",onClick:()=>C(!T),title:T?"Show bud":"Open flower",children:k.jsx(be,{name:T?"sprout":"flower"})})]})})]}),!Q&&!h&&!F&&!S&&k.jsxs("footer",{children:[k.jsxs("div",{className:"title",children:[k.jsx("div",{className:"eyebrow","aria-live":"polite",children:c.slot?"Batch "+c.batch+" · No. "+Al(c.slot):"Generation "+Al(c.generation)}),k.jsx("h1",{children:k.jsxs("button",{title:"Choose family",onClick:()=>Rt("Families"),children:[c.family,k.jsx(be,{name:"chevron"})]})})]}),k.jsxs("div",{className:"actions",children:[k.jsx("button",{className:"glass",disabled:!G.length,title:"Undo",onClick:()=>{u(G[G.length-1]),X(G.slice(0,-1))},children:k.jsx(be,{name:"back"})}),k.jsxs("button",{className:"mutate",onClick:()=>De(),children:[k.jsx(be,{name:"mutate"}),"Mutate"]}),k.jsx("button",{className:"glass"+(ee?" saved":""),onClick:At,title:ee?"Saved • View collection":"Save specimen",children:k.jsx(be,{name:ee?"check":"save"})})]}),k.jsxs("div",{className:"tools",children:[k.jsxs("button",{className:"glass grow",onClick:()=>{K(!1),V(!0)},children:[k.jsx(be,{name:"sprout"}),"Grow"]}),k.jsxs("button",{className:"glass lighting",onClick:()=>Rt("Lighting"),title:"Lighting",children:[k.jsx(be,{name:$d[yt]}),k.jsx("span",{children:yt}),k.jsx(be,{name:"chevron"})]}),k.jsx("button",{className:"glass",onClick:()=>Rt("Traits"),title:"Edit traits",children:k.jsx(be,{name:"tune"})})]})]}),!Q&&!vt&&!F&&!S&&k.jsxs("p",{className:"hint",children:["Drag to rotate ",k.jsx("i",{})," Scroll to zoom"]}),k.jsx("dialog",{className:vt==="Gallery"?"gallery-panel":"",ref:he,"aria-label":vt,onCancel:()=>Rt(void 0),onClick:lt=>{lt.target===lt.currentTarget&&Rt(void 0)},children:k.jsxs("section",{children:[k.jsxs("div",{className:"panel-title",children:[k.jsx("h2",{children:vt}),k.jsx("button",{title:"Close",onClick:()=>Rt(void 0),children:k.jsx(be,{name:"close"})})]}),vt==="Gallery"&&k.jsx(I3,{current:c,select:Pt}),vt==="Families"&&k.jsxs(k.Fragment,{children:[nm.map(lt=>k.jsxs("button",{className:"option",onClick:()=>Pt(Z[lt]),children:[k.jsx(be,{name:lt==="Moonveil"?"flower":"fern"}),lt,c.family===lt&&k.jsx(be,{name:"check"})]},lt)),k.jsx("button",{className:"text-button",onClick:()=>{var lt;p(!0),(lt=n.current)==null||lt.reset(),Rt(void 0)},children:"View founders together"})]}),vt==="Traits"&&k.jsxs(k.Fragment,{children:[im(c).sort((lt,Lt)=>+(Lt.key==="unfold")-+(lt.key==="unfold")).map(({key:lt,value:Lt,spec:[H,L,ct,xt]})=>k.jsxs("label",{children:[H,k.jsx("output",{children:lt==="division"?["Broad","Feathered","Lace"][Lt]:lt==="unfold"?Lt+"%":Lt}),k.jsx("input",{type:"range","aria-label":H,min:L,max:ct,step:xt,value:Lt,onPointerDown:Wt,onKeyDown:St=>{(St.key.startsWith("Arrow")||["Home","End","PageUp","PageDown"].includes(St.key))&&Wt()},onChange:St=>u({...c,batch:void 0,slot:void 0,[lt]:Number(St.target.value)})})]},lt)),k.jsxs("button",{className:"text-button",onClick:()=>Pt(Zs[c.family]),children:[k.jsx(be,{name:"reset"}),"Restore original"]})]}),vt==="Lighting"&&O3.map(lt=>k.jsxs("button",{className:"option",onClick:()=>{S?_t(lt):nt(lt),Rt(void 0)},children:[k.jsx(be,{name:$d[lt]}),lt,lt===yt&&k.jsx(be,{name:"check"})]},lt)),vt==="Collection"&&k.jsxs(k.Fragment,{children:[k.jsx("p",{children:tt.length?"Open any specimen. Only plants in the same family can cross.":"Bookmark a specimen to reopen it here or cross it within its family."}),tt.map(({genome:lt,image:Lt},H)=>k.jsxs("article",{children:[k.jsx("img",{src:Lt,alt:""}),k.jsxs("div",{children:[k.jsxs("h3",{children:[lt.family," ",Al(H+1)]}),k.jsx("small",{children:lt.slot?"Batch "+lt.batch+" · No. "+Al(lt.slot):"Generation "+Al(lt.generation)}),k.jsx("div",{className:"choices",children:Re===H?k.jsxs(k.Fragment,{children:[k.jsx("button",{onClick:()=>Yt(tt.filter((L,ct)=>ct!==H)),children:"Remove"}),k.jsx("button",{onClick:()=>Y(void 0),children:"Cancel"})]}):nu(lt,c)?k.jsx("small",{children:"Current specimen"}):k.jsxs(k.Fragment,{children:[k.jsx("button",{onClick:()=>Pt(lt),children:"Open"}),lt.family===c.family&&k.jsx("button",{onClick:()=>De(lt),children:"Cross"})]})})]}),k.jsx("button",{title:"Remove specimen",onClick:()=>Y(H),children:k.jsx(be,{name:"close"})})]},H)),k.jsxs("button",{className:"text-button",onClick:()=>Pt(Zs[c.family]),children:[k.jsx(be,{name:"reset"}),"Open original"]}),wt&&k.jsx("p",{role:"status",children:wt})]})]})}),!vt&&wt&&k.jsx("div",{role:"status",className:"toast",children:wt})]})]})}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/tamaguchigarden/sw.js",{scope:"/tamaguchigarden/"}).catch(s=>console.error("Service worker registration failed:",s))});IS.createRoot(document.getElementById("root")).render(k.jsx(Kt.StrictMode,{children:k.jsx(V3,{})}));
