var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},S=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=function(e,t){return C(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function fe(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!S.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)S.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&se(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,S=-1;function C(){return g?!0:!(e.unstable_now()-S<x)}function re(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&C());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(re)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=re,ie=function(){oe.postMessage(null)}}else ie=function(){_(re,0)};function se(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,se(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=C,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=m(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,ee=null;function te(e,t,n){return e===n||e===t&&(b=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(b=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function S(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,re=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:typeof(e=xe&&e[xe]||e[`@@iterator`])==`function`?e:null}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case me:return(t=e.displayName||null)===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},et=[],tt=-1;function nt(e){return{current:e}}function rt(e){0>tt||(e.current=et[tt],et[tt]=null,tt--)}function E(e,t){tt++,et[tt]=e.current,e.current=t}var it=nt(null),at=nt(null),ot=nt(null),st=nt(null);function ct(e,t){switch(E(ot,t),E(at,e),E(it,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}rt(it),E(it,e)}function lt(){rt(it),rt(at),rt(ot)}function ut(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,E(st,e)),t=it.current;var n=ab(t,e.type);t!==n&&(E(at,e),E(it,n))}function dt(e){at.current===e&&(rt(it),rt(at)),st.current===e&&(rt(st),_5._currentValue=Ee)}var ft,pt;function mt(e){if(ft===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ft=t&&t[1]||``,pt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ft+e+pt}var ht=!1;function gt(e,t){if(!e||ht)return``;ht=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ht=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?mt(n):``}function _t(e,t){switch(e.tag){case 26:case 27:case 5:return mt(e.type);case 16:return mt(`Lazy`);case 13:return e.child!==t&&t!==null?mt(`Suspense Fallback`):mt(`Suspense`);case 19:return mt(`SuspenseList`);case 0:case 15:return gt(e.type,!1);case 11:return gt(e.type.render,!1);case 1:return gt(e.type,!0);case 31:return mt(`Activity`);case 30:return mt(`ViewTransition`);default:return``}}function vt(e){try{var t=``,n=null;do t+=_t(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var yt=Object.prototype.hasOwnProperty,bt=t.unstable_scheduleCallback,xt=t.unstable_cancelCallback,St=t.unstable_shouldYield,Ct=t.unstable_requestPaint,wt=t.unstable_now,Tt=t.unstable_getCurrentPriorityLevel,Et=t.unstable_ImmediatePriority,en=t.unstable_UserBlockingPriority,tn=t.unstable_NormalPriority,nn=t.unstable_LowPriority,rn=t.unstable_IdlePriority,an=t.log,on=t.unstable_setDisableYieldValue,sn=null,cn=null;function ln(e){if(typeof an==`function`&&on(e),cn&&typeof cn.setStrictMode==`function`)try{cn.setStrictMode(sn,e)}catch{}}var un=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(dn(e)/fn|0)|0},dn=Math.log,fn=Math.LN2,pn=256,mn=262144,hn=4194304;function gn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function _n(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=gn(n)):i=gn(o):i=gn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=gn(n)):i=gn(o):i=gn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-un(n),i=1<<r;t|=e[r],n&=~i}return t}function bn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function xn(){var e=hn;return!((hn<<=1)&62914560)&&(hn=4194304),e}function Sn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-un(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-un(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function En(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-un(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function er(e,t){var n=t&-t;return((n=n&42?1:tr(n))&(e.suspendedLanes|t))===0?n:0}function tr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function nr(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function rr(){var e=T.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function ir(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var ar=Math.random().toString(36).slice(2),or=`__reactFiber$`+ar,sr=`__reactProps$`+ar,cr=`__reactContainer$`+ar,lr=`__reactEvents$`+ar,ur=`__reactListeners$`+ar,dr=`__reactHandles$`+ar,fr=`__reactResources$`+ar,pr=`__reactMarker$`+ar,mr=`__reactLoad$`+ar;function hr(e){delete e[or],delete e[sr],delete e[ur],delete e[dr]}function gr(e){var t;if(t=e[or])return t;for(var n=e.parentNode;n;){if(t=n[cr]||n[or]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[or])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function _r(e){if(e=e[or]||e[cr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function vr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function yr(e){var t=e[fr];return t||=e[fr]={hoistableStyles:new Map,hoistableScripts:new Map}}function br(e){e[pr]=!0}function xr(e){e[mr]=void 0}var Sr=new Set,Cr={};function wr(e,t){Tr(e,t),Tr(e+`Capture`,t)}function Tr(e,t){for(Cr[e]=t,e=0;e<t.length;e++)Sr.add(t[e])}var Er=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),ei={},ti={};function ni(e){return yt.call(ti,e)?!0:yt.call(ei,e)?!1:Er.test(e)?ti[e]=!0:(ei[e]=!0,!1)}var D=!1;function ri(){var e=D;return D=!1,e}function ii(e,t,n){if(ni(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ai(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function oi(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function si(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ci(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function li(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ui(e){if(!e._valueTracker){var t=ci(e)?`checked`:`value`;e._valueTracker=li(e,t,``+e[t])}}function di(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ci(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var fi=/[\n"\\]/g;function O(e){return e.replace(fi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function pi(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+si(t)):e.value!==``+si(t)&&(e.value=``+si(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):hi(e,si(n)):o===`number`&&e.value==t?hi(e,si(e.value)):hi(e,si(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+si(s):e.removeAttribute(`name`)}function mi(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ui(e);return}n=n==null?``:``+si(n),t=t==null?n:``+si(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ui(e)}function hi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function gi(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+si(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _i(e,t,n){t!=null&&((t=``+si(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+si(n)}function vi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=si(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ui(e)}function yi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Si(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,D=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(xi(e,a,r),D=!0)}else for(var o in t)t.hasOwnProperty(o)&&xi(e,o,t[o])}function Ci(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Ti=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ei(e){return Ti.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ea(){}var ta=null;function na(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ra=null,ia=null;function aa(e){var t=_r(e);if(t&&(e=t.stateNode)){var n=e[sr]||null;switch(e=t.stateNode,t.type){case`input`:if(pi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+O(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[sr]||null;if(!a)throw Error(i(90));pi(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&di(r)}break;case`textarea`:_i(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&gi(e,!!n.multiple,t,!1)}}}var oa=!1;function sa(e,t,n){if(oa)return e(t,n);oa=!0;try{return e(t)}finally{if(oa=!1,(ra!==null||ia!==null)&&(l4(),ra&&(t=ra,e=ia,ia=ra=null,aa(t),e)))for(t=0;t<e.length;t++)aa(e[t])}}function k(e,t){var n=e.stateNode;if(n===null)return null;var r=n[sr]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ca=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,la=!1;if(ca)try{var ua={};Object.defineProperty(ua,"passive",{get:function(){la=!0}}),window.addEventListener(`test`,ua,ua),window.removeEventListener(`test`,ua,ua)}catch{la=!1}var da=null,fa=null,pa=null;function ma(){if(pa)return pa;var e,t=fa,n=t.length,r,i=`value`in da?da.value:da.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return pa=i.slice(e,1<r?1-r:void 0)}function ha(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ga(){return!0}function _a(){return!1}function va(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ga:_a,this.isPropagationStopped=_a,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ga)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ga)},persist:function(){},isPersistent:ga}),t}var ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ba=va(ya),xa=C({},ya,{view:0,detail:0}),Sa=va(xa),Ca,wa,Ta,Ea=C({},xa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Ta&&(Ta&&e.type===`mousemove`?(Ca=e.screenX-Ta.screenX,wa=e.screenY-Ta.screenY):wa=Ca=0,Ta=e),Ca)},movementY:function(e){return`movementY`in e?e.movementY:wa}}),eo=va(Ea),to=va(C({},Ea,{dataTransfer:0})),no=va(C({},xa,{relatedTarget:0})),ro=va(C({},ya,{animationName:0,elapsedTime:0,pseudoElement:0})),io=va(C({},ya,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ao=va(C({},ya,{data:0})),oo={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},so={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},co={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function lo(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=co[e])?!!t[e]:!1}function uo(){return lo}var fo=va(C({},xa,{key:function(e){if(e.key){var t=oo[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ha(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?so[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uo,charCode:function(e){return e.type===`keypress`?ha(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ha(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),po=va(C({},Ea,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),mo=va(C({},ya,{submitter:0})),ho=va(C({},xa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uo})),go=va(C({},ya,{propertyName:0,elapsedTime:0,pseudoElement:0})),_o=va(C({},Ea,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),vo=va(C({},ya,{newState:0,oldState:0,source:0})),yo=[9,13,27,32],bo=ca&&`CompositionEvent`in window,xo=null;ca&&`documentMode`in document&&(xo=document.documentMode);var So=ca&&`TextEvent`in window&&!xo,Co=ca&&(!bo||xo&&8<xo&&11>=xo),wo=` `,To=!1;function Eo(e,t){switch(e){case`keyup`:return yo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function es(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var ts=!1;function ns(e,t){switch(e){case`compositionend`:return es(t);case`keypress`:return t.which===32?(To=!0,wo):null;case`textInput`:return(e=t.data)===wo&&To?null:e;default:return null}}function rs(e,t){if(ts)return e===`compositionend`||!bo&&Eo(e,t)?(e=ma(),pa=fa=da=null,ts=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Co&&t.locale!==`ko`?null:t.data;default:return null}}var is={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function as(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!is[e.type]:t===`textarea`}function os(e,t,n,r){ra?ia?ia.push(r):ia=[r]:ra=r,t=h6(t,`onChange`),0<t.length&&(n=new ba(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ss=null,cs=null;function ls(e){c6(e,0)}function A(e){if(di(vr(e)))return e}function us(e,t){if(e===`change`)return t}var ds=!1;if(ca){var fs;if(ca){var ps=`oninput`in document;if(!ps){var ms=document.createElement(`div`);ms.setAttribute(`oninput`,`return;`),ps=typeof ms.oninput==`function`}fs=ps}else fs=!1;ds=fs&&(!document.documentMode||9<document.documentMode)}function hs(){ss&&(ss.detachEvent(`onpropertychange`,gs),cs=ss=null)}function gs(e){if(e.propertyName===`value`&&A(cs)){var t=[];os(t,cs,e,na(e)),sa(ls,t)}}function _s(e,t,n){e===`focusin`?(hs(),ss=t,cs=n,ss.attachEvent(`onpropertychange`,gs)):e===`focusout`&&hs()}function vs(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return A(cs)}function ys(e,t){if(e===`click`)return A(t)}function bs(e,t){if(e===`input`||e===`change`)return A(t)}var j=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function xs(e,t){if(j(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!yt.call(t,i)||!j(e[i],t[i]))return!1}return!0}function Ss(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Cs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ws(e,t){var n=Cs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Cs(n)}}function Ts(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ts(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Es(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ss(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ss(e.document)}return t}function ec(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var tc=ca&&`documentMode`in document&&11>=document.documentMode,nc=null,rc=null,ic=null,ac=!1;function oc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ac||nc==null||nc!==Ss(r)||(r=nc,`selectionStart`in r&&ec(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ic&&xs(ic,r)||(ic=r,r=h6(rc,`onSelect`),0<r.length&&(t=new ba(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=nc)))}function sc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var cc={animationend:sc(`Animation`,`AnimationEnd`),animationiteration:sc(`Animation`,`AnimationIteration`),animationstart:sc(`Animation`,`AnimationStart`),transitionrun:sc(`Transition`,`TransitionRun`),transitionstart:sc(`Transition`,`TransitionStart`),transitioncancel:sc(`Transition`,`TransitionCancel`),transitionend:sc(`Transition`,`TransitionEnd`)},lc={},uc={};ca&&(uc=document.createElement(`div`).style,`AnimationEvent`in window||(delete cc.animationend.animation,delete cc.animationiteration.animation,delete cc.animationstart.animation),`TransitionEvent`in window||delete cc.transitionend.transition);function dc(e){if(lc[e])return lc[e];if(!cc[e])return e;var t=cc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in uc)return lc[e]=t[n];return e}var fc=dc(`animationend`),pc=dc(`animationiteration`),mc=dc(`animationstart`),hc=dc(`transitionrun`),gc=dc(`transitionstart`),_c=dc(`transitioncancel`),vc=dc(`transitionend`),yc=new Map,bc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);bc.push(`scrollEnd`);function xc(e,t){yc.set(e,t),wr(t,[e])}var Sc=0;function Cc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=Sc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function wc(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Tc(e,t){return e=wc(e),(t=wc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var Ec=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},el=[],tl=0,nl=0;function rl(){for(var e=tl,t=nl=tl=0;t<e;){var n=el[t];el[t++]=null;var r=el[t];el[t++]=null;var i=el[t];el[t++]=null;var a=el[t];if(el[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ol(n,i,a)}}function il(e,t,n,r){el[tl++]=e,el[tl++]=t,el[tl++]=n,el[tl++]=r,nl|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function M(e,t,n,r){return il(e,t,n,r),N(e)}function al(e,t){return il(e,null,null,t),N(e)}function ol(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-un(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function N(e){if(50<E2)throw E2=0,e4=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var P={};function sl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function F(e,t,n,r){return new sl(e,t,n,r)}function cl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function ll(e,t){var n=e.alternate;return n===null?(n=F(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ul(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function dl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)cl(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,it.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=F(31,n,t,a),e.elementType=ge,e.lanes=o,e;case oe:return fl(n.children,a,o,t);case se:s=8,a|=24;break;case ce:return e=F(12,n,t,a|2),e.elementType=ce,e.lanes=o,e;case fe:return e=F(13,n,t,a),e.elementType=fe,e.lanes=o,e;case pe:return e=F(19,n,t,a),e.elementType=pe,e.lanes=o,e;case _e:case ye:return e=a|32,e=F(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:s=10;break e;case le:s=9;break e;case de:s=11;break e;case me:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=F(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function fl(e,t,n,r){return e=F(7,e,r,t),e.lanes=n,e}function pl(e,t,n){return e=F(6,e,null,t),e.lanes=n,e}function ml(e){var t=F(18,null,null,0);return t.stateNode=e,t}function hl(e,t,n){return t=F(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var gl=new WeakMap;function _l(e,t){if(typeof e==`object`&&e){var n=gl.get(e);return n===void 0?(t={value:e,source:t,stack:vt(t)},gl.set(e,t),t):n}return{value:e,source:t,stack:vt(t)}}var vl=[],yl=0,bl=null,xl=0,Sl=[],Cl=0,wl=null,Tl=1,El=``;function eu(e,t){vl[yl++]=xl,vl[yl++]=bl,bl=e,xl=t}function tu(e,t,n){Sl[Cl++]=Tl,Sl[Cl++]=El,Sl[Cl++]=wl,wl=e;var r=Tl;e=El;var i=32-un(r)-1;r&=~(1<<i),n+=1;var a=32-un(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Tl=1<<32-un(t)+i|n<<i|r,El=a+e}else Tl=1<<a|n<<i|r,El=e}function nu(e){e.return!==null&&(eu(e,1),tu(e,1,0))}function ru(e){for(;e===bl;)bl=vl[--yl],vl[yl]=null,xl=vl[--yl],vl[yl]=null;for(;e===wl;)wl=Sl[--Cl],Sl[Cl]=null,El=Sl[--Cl],Sl[Cl]=null,Tl=Sl[--Cl],Sl[Cl]=null}function iu(e,t){Sl[Cl++]=Tl,Sl[Cl++]=El,Sl[Cl++]=wl,Tl=t.id,El=t.overflow,wl=e}var au=null,I=null,L=!1,ou=null,su=!1,cu=Error(i(519));function lu(e){throw hu(_l(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),cu}function uu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[or]=e,t[sr]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),mi(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ea),t=!0):t=!1,t||lu(e,!0)}function du(e){for(au=e.return;au;)switch(au.tag){case 5:case 31:case 13:su=!1;return;case 27:case 3:su=!0;return;default:au=au.return}}function fu(e){if(e!==au)return!1;if(!L)return du(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&I&&lu(e),du(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));I=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));I=ix(e)}else t===27?(t=I,hb(e.type)?(e=rx,rx=null,I=e):I=t):I=au?nx(e.stateNode.nextSibling):null;return!0}function pu(){I=au=null,L=!1}function mu(){var e=ou;return e!==null&&(l2===null?l2=e:l2.push.apply(l2,e),ou=null),e}function hu(e){ou===null?ou=[e]:ou.push(e)}var gu=nt(null),_u=null,vu=null;function yu(e,t,n){E(gu,t._currentValue),t._currentValue=n}function bu(e){e._currentValue=gu.current,rt(gu)}function xu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Su(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),xu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),xu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),xu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Cu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;j(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===st.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&Su(t,e,n,r),t.flags|=262144,e!==null}function wu(e){for(e=e.firstContext;e!==null;){if(!j(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Tu(e){_u=e,vu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Eu(e){return td(_u,e)}function ed(e,t){return _u===null&&Tu(e),td(e,t)}function td(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},vu===null){if(e===null)throw Error(i(308));vu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else vu=vu.next=t;return n}var nd=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},rd=t.unstable_scheduleCallback,id=t.unstable_NormalPriority,ad={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function od(){return{controller:new nd,data:new Map,refCount:0}}function sd(e){e.refCount--,e.refCount===0&&rd(id,function(){e.controller.abort()})}function cd(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var ld=null,ud=null,dd=0,fd=0,pd=null;function md(e,t){if(ud===null){var n=ud=[];dd=0,fd=t6(),pd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return dd++,t.then(hd,hd),t}function hd(){if(--dd===0&&(ld=null,ud!==null)){pd!==null&&(pd.status=`fulfilled`);var e=ud;ud=null,fd=0,pd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function gd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var _d=w.S;w.S=function(e,t){if(f2=wt(),typeof t==`object`&&t&&typeof t.then==`function`&&md(e,t),ld!==null)for(var n=h3;n!==null;)cd(n,ld),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)cd(r,n),r=r.next;if(fd!==0){(r=ld)===null&&(r=ld=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}_d!==null&&_d(e,t)};var vd=nt(null);function yd(){var e=vd.current;return e===null?q.pooledCache:e}function bd(e,t){t===null?E(vd,vd.current):E(vd,t.pool)}function xd(){var e=yd();return e===null?null:{parent:ad._currentValue,pool:e}}var Sd=Error(i(460)),Cd=Error(i(474)),wd=Error(i(542)),Td={then:function(){}};function Ed(e){return(e=e.status)===`fulfilled`||e===`rejected`}function ef(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ea,ea),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,af(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(ea,ea);else{if((e=q)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,af(e),e}throw nf=t,Sd}}function tf(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(nf=e,Sd):e}}var nf=null;function rf(){if(nf===null)throw Error(i(459));var e=nf;return nf=null,e}function af(e){if(e===Sd||e===wd)throw Error(i(483))}var of=null,sf=0;function cf(e){var t=sf;return sf+=1,of===null&&(of=[]),ef(of,e,t)}function lf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uf(e,t){throw t.$$typeof===re?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function df(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ll(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=pl(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),lf(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&tf(i)===t.type)?(t=a(t,n.props),lf(t,n),t.return=e,t):(t=dl(n.type,n.key,n.props,null,e.mode,r),lf(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=hl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=fl(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=pl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=dl(t.type,t.key,t.props,null,e.mode,n),lf(n,t),n.return=e,n;case ae:return t=hl(t,e.mode,n),t.return=e,t;case he:return t=tf(t),f(e,t,n)}if(Te(t)||Se(t))return t=fl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,cf(t),n);if(t.$$typeof===ue)return f(e,ed(e,t),n);uf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=tf(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,cf(n),r);if(n.$$typeof===ue)return p(e,t,ed(e,n),r);uf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=tf(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,cf(r),i);if(r.$$typeof===ue)return m(e,t,n,ed(t,r),i);uf(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&eu(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return L&&eu(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&eu(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),L&&eu(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return L&&eu(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),L&&eu(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lf(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&tf(l)===r.type){n(e,r.sibling),c=a(r,o.props),lf(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=fl(o.props.children,e.mode,c,o.key),lf(c,o),c.return=e,e=c):(c=dl(o.type,o.key,o.props,null,e.mode,c),lf(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=hl(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=tf(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(typeof(l=Se(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,cf(o),c);if(o.$$typeof===ue)return _(e,r,ed(e,o),c);uf(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=pl(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{sf=0;var i=_(e,t,n,r);return of=null,i}catch(t){if(t===Sd||t===wd)throw t;var a=F(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ff=df(!0),pf=df(!1),mf=!1;function hf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _f(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function R(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=N(e),ol(e,null,n),t}return il(e,r,t,n),N(e)}function z(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,En(e,n)}}function B(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var vf=!1;function yf(){if(vf){var e=pd;if(e!==null)throw e}}function bf(e,t,n,r){vf=!1;var i=e.updateQueue;mf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===fd&&(vf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=C({},d,f);break e;case 2:mf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),r2|=o,e.lanes=o,e.memoizedState=d}}function xf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function V(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)xf(n[e],t)}var Sf=nt(null),Cf=nt(0);function wf(e,t){e=t2,E(Cf,e),E(Sf,t),t2=e|t.baseLanes}function Tf(){E(Cf,t2),E(Sf,Sf.current)}function Ef(){t2=Cf.current,rt(Sf),rt(Cf)}var ep=nt(null),tp=null;function np(e){var t=e.alternate;E(sp,sp.current&1),E(ep,e),tp===null&&(t===null||Sf.current!==null||t.memoizedState!==null)&&(tp=e)}function rp(e){E(sp,sp.current),E(ep,e),tp===null&&(tp=e)}function ip(e){e.tag===22?(E(sp,sp.current),E(ep,e),tp===null&&(tp=e)):ap()}function ap(){E(sp,sp.current),E(ep,ep.current)}function op(e){rt(ep),tp===e&&(tp=null),rt(sp)}var sp=nt(0);function cp(e,t){E(ep,ep.current),E(sp,t)}function lp(e){rt(sp),rt(ep),tp===e&&(tp=null)}function up(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var dp=0,H=null,U=null,fp=null,pp=!1,mp=!1,hp=!1,gp=0,_p=0,vp=null,yp=0;function bp(){throw Error(i(321))}function xp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!j(e[n],t[n]))return!1;return!0}function Sp(e,t,n,r,i,a){return dp=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?fg:pg,hp=!1,a=n(r,i),hp=!1,mp&&(a=wp(t,n,r,i)),Cp(e),a}function Cp(e){w.H=dg;var t=U!==null&&U.next!==null;if(dp=0,fp=U=H=null,pp=!1,_p=0,vp=null,t)throw Error(i(300));e===null||r_||(e=e.dependencies)!==null&&wu(e)&&(r_=!0)}function wp(e,t,n,r){H=e;var a=0;do{if(mp&&(vp=null),_p=0,mp=!1,25<=a)throw Error(i(301));if(a+=1,fp=U=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=mg,o=t(n,r)}while(mp);return o}function Tp(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?am(t):t,e=e.useState()[0],(U===null?null:U.memoizedState)!==e&&(H.flags|=1024),t}function Ep(){var e=gp!==0;return gp=0,e}function em(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function tm(e){if(pp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pp=!1}dp=0,fp=U=H=null,mp=!1,_p=gp=0,vp=null}function nm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fp===null?H.memoizedState=fp=e:fp=fp.next=e,fp}function rm(){if(U===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=U.next;var t=fp===null?H.memoizedState:fp.next;if(t!==null)fp=t,U=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));U=e,e={memoizedState:U.memoizedState,baseState:U.baseState,baseQueue:U.baseQueue,queue:U.queue,next:null},fp===null?H.memoizedState=fp=e:fp=fp.next=e}return fp}function im(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function am(e){var t=_p;return _p+=1,vp===null&&(vp=[]),e=ef(vp,e,t),t=H,(fp===null?t.memoizedState:fp.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?fg:pg),e}function om(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return am(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return Eu(e)}throw Error(i(438,String(e)))}function sm(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=im(),H.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function cm(e,t){return typeof t==`function`?t(e):t}function lm(e){return um(rm(),U,e)}function um(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(dp&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===fd&&(d=!0);else if((dp&p)===p){u=u.next,p===fd&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,r2|=p;f=u.action,hp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,r2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!j(o,e.memoizedState)&&(r_=!0,d&&(n=pd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function dm(e){var t=rm(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);j(o,t.memoizedState)||(r_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function fm(e,t,n){var r=H,a=rm(),o=L;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!j((U||a).memoizedState,n);if(s&&(a.memoizedState=n,r_=!0),a=a.queue,uh(hm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||fp!==null&&!!(fp.memoizedState.tag&1),ah(e?9:8,{destroy:void 0},mm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||dp&127||pm(r,t,n)}return n}function pm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=H.updateQueue)===null?(t=im(),H.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function mm(e,t,n,r){t.value=n,t.getSnapshot=r,gm(t)&&_m(e)}function hm(e,t,n){return n(function(){gm(t)&&_m(e)})}function gm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!j(e,n)}catch{return!0}}function _m(e){var t=al(e,2);t!==null&&i4(t,e,2)}function vm(e){var t=nm();if(typeof e==`function`){var n=e;if(e=n(),hp){ln(!0);try{n()}finally{ln(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:e},t}function ym(e,t,n,r){return e.baseState=n,um(e,U,typeof r==`function`?r:cm)}function bm(e,t,n,r,a){if(cg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,xm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function xm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Sm(e,t,s)}catch(n){wm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Sm(e,t,a)}catch(n){wm(e,t,n)}}function Sm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Cm(e,t,n)},function(n){return wm(e,t,n)}):Cm(e,t,n)}function Cm(e,t,n){t.status=`fulfilled`,t.value=n,Tm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,xm(e,n)))}function wm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Tm(t),t=t.next;while(t!==r)}e.action=null}function Tm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Em(e,t){return t}function eh(e,t){if(L){var n=q.formState;if(n!==null){e:{var r=H;if(L){if(I){t:{for(var i=I,a=su;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=nx(i.nextSibling),r=i.data===`F!`;break e}}lu(r)}r=!1}r&&(t=n[0])}}return n=nm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Em,lastRenderedState:t},n.queue=r,n=ag.bind(null,H,r),r.dispatch=n,r=vm(!1),a=sg.bind(null,H,!1,r.queue),r=nm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=bm.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function th(e){return nh(rm(),U,e)}function nh(e,t,n){if(t=um(e,t,Em)[0],e=lm(cm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=am(t)}catch(e){throw e===Sd?wd:e}else r=t;t=rm();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,ah(9,{destroy:void 0},rh.bind(null,i,n),null)),[r,a,e]}function rh(e,t){e.action=t}function ih(e){var t=rm(),n=U;if(n!==null)return nh(t,n,e);rm(),t=t.memoizedState,n=rm();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ah(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=H.updateQueue)===null&&(t=im(),H.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function oh(){return rm().memoizedState}function sh(e,t,n,r){var i=nm();H.flags|=e,i.memoizedState=ah(1|t,{destroy:void 0},n,r===void 0?null:r)}function ch(e,t,n,r){var i=rm();r=r===void 0?null:r;var a=i.memoizedState.inst;U!==null&&r!==null&&xp(r,U.memoizedState.deps)?i.memoizedState=ah(t,a,n,r):(H.flags|=e,i.memoizedState=ah(1|t,a,n,r))}function lh(e,t){sh(8390656,8,e,t)}function uh(e,t){ch(2048,8,e,t)}function dh(e){H.flags|=4;var t=H.updateQueue;if(t===null)t=im(),H.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fh(e){var t=rm().memoizedState;return dh({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ph(e,t){return ch(4,2,e,t)}function mh(e,t){return ch(4,4,e,t)}function hh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gh(e,t,n){n=n==null?null:n.concat([e]),ch(4,4,hh.bind(null,t,e),n)}function _h(){}function vh(e,t){var n=rm();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&xp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function yh(e,t){var n=rm();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&xp(t,r[1]))return r[0];if(r=e(),hp){ln(!0);try{e()}finally{ln(!1)}}return n.memoizedState=[r,t],r}function bh(e,t,n){return n===void 0||dp&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),H.lanes|=e,r2|=e,n)}function xh(e,t,n,r){return j(n,t)?n:Sf.current===null?!(dp&106)||dp&0x40000000&&!(Y&261930)?(r_=!0,e.memoizedState=n):(e=n4(),H.lanes|=e,r2|=e,t):(e=bh(e,n,r),j(e,t)||(r_=!0),e)}function Sh(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,sg(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?og(e,t,gd(c,r),t4(e)):og(e,t,r,t4(e))}catch(n){og(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function Ch(){}function wh(e,t,n,r){if(e.tag!==5)throw Error(i(476));Sh(e,Th(e).queue,t,Ee,n===null?Ch:function(){return Eh(e),n(r)})}function Th(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:cm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function Eh(e){var t=Th(e);t.next===null&&(t=e.alternate.memoizedState),og(e,t.next.queue,{},t4())}function eg(){return Eu(_5)}function tg(){return rm().memoizedState}function ng(){return rm().memoizedState}function rg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=_f(n);var r=R(t,e,n);r!==null&&(i4(r,t,n),z(r,t,n)),t={cache:od()},e.payload=t;return}t=t.return}}function ig(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},cg(e)?lg(t,n):(n=M(e,t,n,r))!==null&&(i4(n,e,r),ug(n,t,r))}function ag(e,t,n){og(e,t,n,t4())}function og(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(cg(e))lg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,j(s,o))return il(e,t,i,0),q===null&&rl(),!1}catch{}if((n=M(e,t,i,r))!==null)return i4(n,e,r),ug(n,t,r),!0}return!1}function sg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cg(e)){if(t)throw Error(i(479))}else(t=M(e,n,r,2))!==null&&i4(t,e,2)}function cg(e){var t=e.alternate;return e===H||t!==null&&t===H}function lg(e,t){mp=pp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ug(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,En(e,n)}}var dg={readContext:Eu,use:om,useCallback:bp,useContext:bp,useEffect:bp,useImperativeHandle:bp,useLayoutEffect:bp,useInsertionEffect:bp,useMemo:bp,useReducer:bp,useRef:bp,useState:bp,useDebugValue:bp,useDeferredValue:bp,useTransition:bp,useSyncExternalStore:bp,useId:bp,useHostTransitionStatus:bp,useFormState:bp,useActionState:bp,useOptimistic:bp,useMemoCache:bp,useCacheRefresh:bp,useEffectEvent:bp},fg={readContext:Eu,use:om,useCallback:function(e,t){return nm().memoizedState=[e,t===void 0?null:t],e},useContext:Eu,useEffect:lh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),sh(4194308,4,hh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return sh(4194308,4,e,t)},useInsertionEffect:function(e,t){sh(4,2,e,t)},useMemo:function(e,t){var n=nm();t=t===void 0?null:t;var r=e();if(hp){ln(!0);try{e()}finally{ln(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=nm();if(n!==void 0){var i=n(t);if(hp){ln(!0);try{n(t)}finally{ln(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ig.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=nm();return e={current:e},t.memoizedState=e},useState:function(e){e=vm(e);var t=e.queue,n=ag.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_h,useDeferredValue:function(e,t){return bh(nm(),e,t)},useTransition:function(){var e=vm(!1);return e=Sh.bind(null,H,e.queue,!0,!1),nm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=nm();if(L){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||pm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,lh(hm.bind(null,r,o,e),[e]),r.flags|=2048,ah(9,{destroy:void 0},mm.bind(null,r,o,n,t),null),n},useId:function(){var e=nm(),t=q.identifierPrefix;if(L){var n=El,r=Tl;n=(r&~(1<<32-un(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=gp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=yp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:eg,useFormState:eh,useActionState:eh,useOptimistic:function(e){var t=nm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=sg.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:sm,useCacheRefresh:function(){return nm().memoizedState=rg.bind(null,H)},useEffectEvent:function(e){var t=nm(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},pg={readContext:Eu,use:om,useCallback:vh,useContext:Eu,useEffect:uh,useImperativeHandle:gh,useInsertionEffect:ph,useLayoutEffect:mh,useMemo:yh,useReducer:lm,useRef:oh,useState:function(){return lm(cm)},useDebugValue:_h,useDeferredValue:function(e,t){return xh(rm(),U.memoizedState,e,t)},useTransition:function(){var e=lm(cm)[0],t=rm().memoizedState;return[typeof e==`boolean`?e:am(e),t]},useSyncExternalStore:fm,useId:tg,useHostTransitionStatus:eg,useFormState:th,useActionState:th,useOptimistic:function(e,t){return ym(rm(),U,e,t)},useMemoCache:sm,useCacheRefresh:ng,useEffectEvent:fh},mg={readContext:Eu,use:om,useCallback:vh,useContext:Eu,useEffect:uh,useImperativeHandle:gh,useInsertionEffect:ph,useLayoutEffect:mh,useMemo:yh,useReducer:dm,useRef:oh,useState:function(){return dm(cm)},useDebugValue:_h,useDeferredValue:function(e,t){var n=rm();return U===null?bh(n,e,t):xh(n,U.memoizedState,e,t)},useTransition:function(){var e=dm(cm)[0],t=rm().memoizedState;return[typeof e==`boolean`?e:am(e),t]},useSyncExternalStore:fm,useId:tg,useHostTransitionStatus:eg,useFormState:ih,useActionState:ih,useOptimistic:function(e,t){var n=rm();return U===null?(n.baseState=e,[e,n.queue.dispatch]):ym(n,U,e,t)},useMemoCache:sm,useCacheRefresh:ng,useEffectEvent:fh};function hg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=_f(r);i.payload=t,n!=null&&(i.callback=n),(t=R(e,i,r))!==null&&(i4(t,e,r),z(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=_f(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=R(e,i,r))!==null&&(i4(t,e,r),z(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=_f(n);r.tag=2,t!=null&&(r.callback=t),(t=R(e,r,n))!==null&&(i4(t,e,n),z(t,e,n))}};function _g(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!xs(n,r)||!xs(i,a):!0}function vg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gg.enqueueReplaceState(t,t.state,null)}function yg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function bg(e){Ec(e)}function xg(e){console.error(e)}function Sg(e){Ec(e)}function Cg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function wg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Tg(e,t,n){return n=_f(n),n.tag=3,n.payload={element:null},n.callback=function(){Cg(e,t)},n}function Eg(e){return e=_f(e),e.tag=3,e}function e_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){wg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){wg(t,n,r),typeof i!=`function`&&(h2===null?h2=new Set([this]):h2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function t_(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&Cu(t,n,a,!0),(n=ep.current)!==null){switch(n.tag){case 31:case 13:case 19:return tp===null?g4():n.alternate===null&&n2===0&&(n2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Td?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,a)),!1;case 22:return n.flags|=65536,r===Td?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,a)),!1}throw Error(i(435,n.tag))}return u3(e,r,a),g4(),!1}if(L)return(t=ep.current)===null?(r!==cu&&(t=Error(i(423),{cause:r}),hu(_l(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=_l(r,n),a=Tg(e.stateNode,r,a),B(e,a),n2!==4&&(n2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==cu&&(e=Error(i(422),{cause:r}),hu(_l(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=_l(o,n),c2===null?c2=[o]:c2.push(o),n2!==4&&(n2=2),t===null)return!0;r=_l(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Tg(n.stateNode,r,e),B(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(h2===null||!h2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Eg(a),e_(a,e,n,r),B(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var n_=Error(i(461)),r_=!1;function i_(e,t,n,r){t.child=e===null?pf(t,null,n,r):ff(t,e.child,n,r)}function a_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Tu(t),r=Sp(e,t,n,o,a,i),s=Ep(),e!==null&&!r_?(em(e,t,i),o1(e,t,i)):(L&&s&&nu(t),t.flags|=1,i_(e,t,r,i),t.child)}function o_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!cl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,s_(e,t,a,r,i)):(e=dl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!s1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?xs:n,n(o,r)&&e.ref===t.ref)return o1(e,t,i)}return t.flags|=1,e=ll(a,r),e.ref=t.ref,e.return=t,t.child=e}function s_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(xs(a,r)&&e.ref===t.ref){if(r_=!1,t.pendingProps=r=a,s1(e,i))e.flags&131072&&(r_=!0);else return t.lanes=e.lanes,o1(e,t,i)}}return h_(e,t,n,r,i)}function c_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return u_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bd(t,a===null?null:a.cachePool),a===null?Tf():wf(t,a),ip(t);else return r=t.lanes=536870912,u_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&bd(t,null),Tf(),ap()):(bd(t,a.cachePool),wf(t,a),ap(),t.memoizedState=null);return i_(e,t,i,n),t.child}function l_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function u_(e,t,n,r,i){var a=yd();return a=a===null?null:{parent:ad._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&bd(t,null),Tf(),ip(t),e!==null&&Cu(e,t,r,!0),t.childLanes=i,null}function d_(e,t){return t=w_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function f_(e,t,n){return ff(t,e.child,null,n),e=d_(t,t.pendingProps),e.flags|=2,op(t),t.memoizedState=null,e}function p_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=d_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},l_(null,e);if(rp(t),(e=I)?(e=T8(e,su),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:wl===null?null:{id:Tl,overflow:El},retryLane:536870912,hydrationErrors:null},n=ml(e),n.return=t,t.child=n,au=t,I=null)):e=null,e===null)throw lu(t);return t.lanes=536870912,null}return d_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(rp(t),a){if(t.flags&256)t.flags&=-257,t=f_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(r_||Cu(e,t,n,!1),a=(n&e.childLanes)!==0,r_||a){if(Sf.current===null){if((r=q)!==null&&(s=er(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,al(e,s),i4(r,e,s),n_;g4()}t=f_(e,t,n)}else e=o.treeContext,I=nx(s.nextSibling),au=t,L=!0,ou=null,su=!1,e!==null&&iu(t,e),t=d_(t,r),t.flags|=0x8001000;return t}return e=ll(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function m_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function h_(e,t,n,r,i){return Tu(t),n=Sp(e,t,n,r,void 0,i),r=Ep(),e!==null&&!r_?(em(e,t,i),o1(e,t,i)):(L&&r&&nu(t),t.flags|=1,i_(e,t,n,i),t.child)}function g_(e,t,n,r,i,a){return Tu(t),t.updateQueue=null,n=wp(t,r,n,i),Cp(e),r=Ep(),e!==null&&!r_?(em(e,t,a),o1(e,t,a)):(L&&r&&nu(t),t.flags|=1,i_(e,t,n,a),t.child)}function __(e,t,n,r,i){if(Tu(t),t.stateNode===null){var a=P,o=n.contextType;typeof o==`object`&&o&&(a=Eu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=gg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},hf(t),o=n.contextType,a.context=typeof o==`object`&&o?Eu(o):P,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(hg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&gg.enqueueReplaceState(a,a.state,null),bf(t,r,a,i),yf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=yg(n,s);a.props=c;var l=a.context,u=n.contextType;o=P,typeof u==`object`&&u&&(o=Eu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&vg(t,a,r,o),mf=!1;var f=t.memoizedState;a.state=f,bf(t,r,a,i),yf(),l=t.memoizedState,s||f!==l||mf?(typeof d==`function`&&(hg(t,n,d,r),l=t.memoizedState),(c=mf||_g(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,gf(e,t),o=t.memoizedProps,u=yg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=P,typeof l==`object`&&l&&(c=Eu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&vg(t,a,r,c),mf=!1,f=t.memoizedState,a.state=f,bf(t,r,a,i),yf();var p=t.memoizedState;o!==d||f!==p||mf||e!==null&&e.dependencies!==null&&wu(e.dependencies)?(typeof s==`function`&&(hg(t,n,s,r),p=t.memoizedState),(u=mf||_g(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,m_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ff(t,e.child,null,i),t.child=ff(t,null,n,i)):i_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=o1(e,t,i),e}function v_(e,t,n,r){return pu(),t.flags|=256,i_(e,t,n,r),t.child}var y_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function b_(e){return{baseLanes:e,cachePool:xd()}}function x_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=o2),e}function S_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(sp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?np(t):ap(),(e=I)?(e=T8(e,su),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:wl===null?null:{id:Tl,overflow:El},retryLane:536870912,hydrationErrors:null},n=ml(e),n.return=t,t.child=n,au=t,I=null)):e=null,e===null)throw lu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(ap(),i=t.mode,a=w_({mode:`hidden`,children:a},i),r=fl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=b_(n),r.childLanes=x_(e,o,n),t.memoizedState=y_,l_(null,r)):(np(t),C_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return E_(e,t,a,o,r,c,s,n)}return i?(ap(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=ll(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=fl(i,a,n,null),i.flags|=2):i=ll(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,l_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=b_(n):((a=i.cachePool)===null?a=xd():(s=ad._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=x_(e,o,n),t.memoizedState=y_,l_(e.child,r)):(np(t),n=e.child,e=n.sibling,n=ll(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function C_(e,t){return t=w_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function w_(e,t){return e=F(22,e,null,t),e.lanes=0,e}function T_(e,t,n){return ff(t,e.child,null,n),e=C_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function E_(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(np(t),t.flags&=-257,T_(e,t,c)):t.memoizedState===null?(ap(),o=a.fallback,s=t.mode,a=w_({mode:`visible`,children:a.children},s),o=fl(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ff(t,e.child,null,c),a=t.child,a.memoizedState=b_(c),a.childLanes=x_(e,r,c),t.memoizedState=y_,l_(null,a)):(ap(),t.child=e.child,t.flags|=128,null);if(np(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,hu({value:a,source:null,stack:null})),T_(e,t,c)}if(r_||Cu(e,t,c,!1),r=(c&e.childLanes)!==0,r_||r){if(Sf.current!==null)return T_(e,t,c);if((r=q)!==null&&(a=er(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,al(e,a),i4(r,e,a),n_;return E8(o)||g4(),T_(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,I=nx(o.nextSibling),au=t,L=!0,ou=null,su=!1,e!==null&&iu(t,e),t=C_(t,a.children),t.flags|=0x8001000,t)}function e1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xu(e.return,t,n)}function t1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&up(n)===null&&(t=e),e=e.sibling}return t}function n1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function r1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function i1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=sp.current;if(t.flags&128)return cp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,cp(t,o),i===`backwards`&&e!==null?(r1(e),i_(e,t,r,n),r1(e)):i_(e,t,r,n),r=L?xl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&e1(e,n,t);else if(e.tag===19)e1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=t1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,r1(t)),n1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&up(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}n1(t,!0,n,null,a,r);break;case`together`:n1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=t1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),n1(t,!1,i,n,a,r)}return t.child}function a1(e,t,n){var r=t.pendingProps;return yu(t,t.type,r.value),i_(e,t,r.children,n),t.child}function o1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),r2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Cu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ll(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ll(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function s1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&wu(e))}function c1(e,t,n){switch(t.tag){case 3:ct(t,t.stateNode.containerInfo),yu(t,ad,e.memoizedState.cache),pu();break;case 27:case 5:ut(t);break;case 4:ct(t,t.stateNode.containerInfo);break;case 10:yu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,rp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return np(t),t.flags|=128,null;r=Cu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?S_(e,t,n):(np(t),(e=o1(e,t,n))===null?null:e.sibling)}np(t);break;case 19:if(t.flags&128)return i1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Cu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return i1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),cp(t,sp.current),r)break;return null;case 22:return t.lanes=0,c_(e,t,n,t.pendingProps);case 24:yu(t,ad,e.memoizedState.cache)}return o1(e,t,n)}function l1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)r_=!0;else{if(!s1(e,n)&&!(t.flags&128))return r_=!1,c1(e,t,n);r_=!!(e.flags&131072)}}else r_=!1,L&&t.flags&1048576&&tu(t,xl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=tf(t.elementType),t.type=e,typeof e==`function`)cl(e)?(r=yg(e,r),t.tag=1,t=__(null,t,e,r,n)):(t.tag=0,t=h_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===de){t.tag=11,t=a_(null,t,e,r,n);break e}if(a===me){t.tag=14,t=o_(null,t,e,r,n);break e}if(a===ue){t.tag=10,t.type=e,t=a1(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return h_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=yg(r,t.pendingProps),__(e,t,r,a,n);case 3:e:{if(ct(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,gf(e,t),bf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,yu(t,ad,r),r!==o.cache&&Su(t,[ad],n,!0),yf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=v_(e,t,r,n);break e}if(r!==a){a=_l(Error(i(424)),t),hu(a),t=v_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,I=nx(e.firstChild),au=t,L=!0,ou=null,su=!0,n=pf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(pu(),r===a){t=o1(e,t,n);break e}i_(e,t,r,n)}t=t.child}return t;case 26:return m_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=ob(t.type,t.pendingProps,ot.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ut(t),e===null&&L&&(r=t.stateNode=sx(t.type,t.pendingProps,ot.current),au=t,su=!0,a=I,hb(t.type)?(rx=a,I=nx(r.firstChild)):I=a),i_(e,t,t.pendingProps.children,n),m_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((a=r=I)&&((r=C8(r,t.type,t.pendingProps,su))===null?a=!1:(t.stateNode=r,au=t,I=nx(r.firstChild),su=!1,a=!0)),a||lu(t)),ut(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Sp(e,t,Tp,null,null,n),_5._currentValue=a),m_(e,t),i_(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&((n=w8(n,t.pendingProps,su))===null?e=!1:(t.stateNode=n,au=t,I=null,e=!0)),e||lu(t)),null;case 13:return S_(e,t,n);case 4:return ct(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ff(t,null,r,n):i_(e,t,r,n),t.child;case 11:return a_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,m_(e,t),i_(e,t,r,n),t.child;case 8:case 12:return i_(e,t,t.pendingProps.children,n),t.child;case 10:return a1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Tu(t),a=Eu(a),r=r(a),t.flags|=1,i_(e,t,r,n),t.child;case 14:return o_(e,t,t.type,t.pendingProps,n);case 15:return s_(e,t,t.type,t.pendingProps,n);case 19:return i1(e,t,n);case 31:return p_(e,t,n);case 22:return c_(e,t,n,t.pendingProps);case 24:return Tu(t),r=Eu(ad),e===null?((a=yd())===null&&(a=q,o=od(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},hf(t),yu(t,ad,a)):((e.lanes&n)!==0&&(gf(e,t),bf(t,null,null,n),yf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,yu(t,ad,r),r!==a.cache&&Su(t,[ad],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),yu(t,ad,r))),i_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&nu(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:m_(e,t),i_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function u1(e){e.flags|=4}function d1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw nf=Td,Cd}}else e.flags&=-16777217}function f1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw nf=Td,Cd}}function p1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xn(),e.lanes|=t,s2|=t)}function m1(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function h1(e,t,n){var r=t.pendingProps;switch(ru(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),bu(ad),lt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fu(t)?u1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,mu())),W(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(u1(t),o===null?(W(t),d1(t,a,null,r,n)):(W(t),f1(t,o))):o?o===e.memoizedState?(W(t),t.flags&=-16777217):(u1(t),W(t),f1(t,o)):((e=e.memoizedProps)!==r&&u1(t),W(t),d1(t,a,e,r,n)),null;case 27:if(dt(t),n=ot.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&u1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),t.subtreeFlags&=-33554433,null}e=it.current,fu(t)?uu(t,e):(e=sx(a,r,n),t.stateNode=e,u1(t))}return W(t),t.subtreeFlags&=-33554433,null;case 5:if(dt(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&u1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),t.subtreeFlags&=-33554433,null}if(o=it.current,fu(t))uu(t,o);else{var s=rb(ot.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[or]=t,o[sr]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&u1(t)}}return W(t),t.subtreeFlags&=-33554433,d1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&u1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ot.current,fu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=au)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[or]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||lu(t,!0)}else e=rb(e).createTextNode(r),e[or]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[or]=t}else pu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(op(t),t):(op(t),null);if(t.flags&128)throw Error(i(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[or]=t}else pu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),a=!1}else a=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(op(t),t):(op(t),null)}return op(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),p1(t,t.updateQueue),W(t),null);case 4:return lt(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,W(t),null;case 10:return bu(t.type),W(t),null;case 19:if(lp(t),(r=t.memoizedState)===null)return W(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)m1(r,!1);else{if(n2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=up(e))!==null){for(t.flags|=128,m1(r,!1),e=o.updateQueue,t.updateQueue=e,p1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ul(n,e),n=n.sibling;return cp(t,sp.current&1|2),L&&eu(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&wt()>p2&&(t.flags|=128,a=!0,m1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=up(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,p1(t,e),m1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!L)return W(t),null}else 2*wt()-r.renderingStartTime>p2&&n!==536870912&&(t.flags|=128,a=!0,m1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=wt(),e.sibling=null,o=sp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?cp(t,o):(n=o,E(ep,t),E(sp,n),tp===null&&(tp=t)),L&&eu(t,r.treeForkCount),e}return W(t),null;case 22:case 23:return op(t),Ef(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),(n=t.updateQueue)!==null&&p1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&rt(vd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),bu(ad),W(t),null;case 25:return null;case 30:return t.flags|=33554432,W(t),null}throw Error(i(156,t.tag))}function g1(e,t){switch(ru(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return bu(ad),lt(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return dt(t),null;case 31:if(t.memoizedState!==null){if(op(t),t.alternate===null)throw Error(i(340));pu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(op(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));pu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return lp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return lt(),null;case 10:return bu(t.type),null;case 22:case 23:return op(t),Ef(),e!==null&&rt(vd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return bu(ad),null;default:return null}}function _1(e,t){switch(ru(t),t.tag){case 3:bu(ad),lt();break;case 26:case 27:case 5:dt(t);break;case 4:lt();break;case 31:t.memoizedState!==null&&op(t);break;case 13:op(t);break;case 19:lp(t);break;case 10:bu(t.type);break;case 22:case 23:op(t),Ef(),e!==null&&rt(vd);break;case 24:bu(ad)}}function v1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function y1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function b1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{V(t,n)}catch(t){Z(e,e.return,t)}}}function x1(e,t,n){n.props=yg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function S1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Cc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);f(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function C1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function w1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function T1(e){for(var t=e.return;t!==null&&(t0(t)&&b8(e.stateNode,t.stateNode),!e0(t));)t=t.return}function E1(e){for(var t=e.return;t!==null&&(t0(t)&&x8(e.stateNode,t.stateNode),!e0(t));)t=t.return}function e0(e){return e.tag===5||e.tag===3||e.tag===27}function t0(e){return e&&e.tag===7&&e.stateNode!==null}function n0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function r0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[sr]=t}catch(t){Z(e,e.return,t)}}function i0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function a0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||i0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function o0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ea)),w1(e,r),D=!0;else if(i!==4&&(i===27&&(w1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(o0(e,t,n,r),e=e.sibling;e!==null;)o0(e,t,n,r),e=e.sibling}function s0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),w1(e,r),D=!0;else if(i!==4&&(i===27&&(w1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(s0(e,t,n,r),e=e.sibling;e!==null;)s0(e,t,n,r),e=e.sibling}function c0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[or]=e,t[sr]=n}catch(t){Z(e,e.return,t)}}var l0=!1,u0=null;function d0(e){(e.tag===30||e.subtreeFlags&33554432)&&(l0=!0)}var f0=null;function p0(){var e=f0;return f0=null,e}var m0=0;function h0(e,t,n,r,i){return m0=0,g0(e.child,t,n,r,i)}function g0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);l0=!0,vb(o,m0===0?t:t+`_`+m0,n),m0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||g0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function _0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||_0(e.child,t),e=e.sibling}function v0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(v0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=Tc(t.default,t.share))!==`none`&&(h0(e,n,t,null,!1)||_0(e.child,!1))}e=e.sibling}}function y0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Cc(r,n),a=Tc(r.default,n.paired?r.share:r.enter);a===`none`?v0(e):h0(e,i,a,null,!1)?(v0(e),n.paired||t||r4(e,r.onEnter)):_0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)y0(e,t),e=e.sibling;else v0(e)}function b0(e){if(u0!==null&&u0.size!==0){var t=u0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Tc(n.default,n.share);if(a!==`none`&&(h0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):_0(e.child,!1)),t.delete(r),t.size===0)break}}}b0(e)}e=e.sibling}}}function x0(e){if(e.tag===30){var t=e.memoizedProps,n=Cc(t,e.stateNode),r=u0===null?void 0:u0.get(n),i=Tc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(h0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,u0.delete(n),r4(e,t.onShare)):_0(e.child,!1)),u0!==null&&b0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)x0(e),e=e.sibling;else u0!==null&&b0(e)}function S0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Cc(t,e.stateNode);t=Tc(t.default,t.update),e.flags&=-5,t!==`none`&&h0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&S0(e);e=e.sibling}}function C0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,_0(e.child,!1))}C0(e)}e=e.sibling}}function w0(e){if(e.tag===30)e.stateNode.paired=null,_0(e.child,!1),C0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e),e=e.sibling;else C0(e)}function T0(e){for(e=e.child;e!==null;)e.tag===30?_0(e.child,!1):e.subtreeFlags&33554432&&T0(e),e=e.sibling}function E0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&m0<a.length){var l=a[m0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,m0===0?n:n+`_`+m0,i),s&&e.flags&4||(f0===null&&(f0=[]),f0.push(c,m0===0?r:r+`_`+m0,t.memoizedProps)),m0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:E0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ev(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Cc(n,r),a=Tc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;m0=0,i=E0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&ev(e,t);e=e.sibling}}var tv=!1,G=!1,nv=!1,rv=!1,iv=typeof WeakSet==`function`?WeakSet:Set,av=null,ov=!1,sv=!1,cv=!1,lv=!1;function uv(e,t,n){if(e=e.containerInfo,tb=T5,e=Es(e),ec(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,av=t,t=n?9270:1024;av!==null;){if(e=av,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&x0(r[a]);if(e.alternate===null&&e.flags&2)n&&d0(e),dv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&x0(r),dv(n);continue}if(r!==null&&r.memoizedState!==null){n&&d0(e),dv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,av=r):(n&&S0(e),dv(n))}}u0=null}function dv(e){for(;av!==null;){var t=av,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=yg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Cc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=Tc(a.default,a.update))!==`none`&&h0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,av=r;break}av=t.return}}function fv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ay(e,n),r&4&&v1(5,n);break;case 1:if(ay(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=yg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&b1(n),r&512&&S1(n,n.return);break;case 3:if(ay(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{V(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&c0(n);case 26:case 5:ay(e,n),t===null&&r&4&&n0(n),r&512&&S1(n,n.return);break;case 12:ay(e,n);break;case 31:ay(e,n),r&4&&xv(e,n);break;case 13:ay(e,n),r&4&&Sv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||tv)){var a=t!==null&&t.memoizedState!==null||G;t=tv,i=G,tv=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),sy(e,n,r)):ay(e,n),tv=t,G=i}break;case 30:ay(e,n),r&512&&S1(n,n.return);break;case 7:r&512&&S1(n,n.return);default:ay(e,n)}}function pv(e,t){for(e=e.child;e!==null;)mv(e,t),e=e.sibling}function mv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}hv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,D=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&pv(e,t);break;default:pv(e,t)}}function hv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:mv(n,r);break e;case 22:n.memoizedState===null&&hv(n,r);break e;default:hv(n,r)}}e=e.sibling}}function gv(e){var t=e.alternate;t!==null&&(e.alternate=null,gv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&hr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _v=null,vv=!1;function yv(e,t,n){for(n=n.child;n!==null;)bv(e,t,n),n=n.sibling}function bv(e,t,n){if(cn&&typeof cn.onCommitFiberUnmount==`function`)try{cn.onCommitFiberUnmount(sn,n)}catch{}switch(n.tag){case 26:G||C1(n,t),yv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:G||C1(n,t),E1(n);var r=_v,i=vv;hb(n.type)&&(_v=n.stateNode,vv=!1),yv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),_v=r,vv=i;break;case 5:G||C1(n,t),E1(n);case 6:if(n.tag===6&&E1(n),r=_v,i=vv,_v=null,yv(e,t,n),_v=r,vv=i,_v!==null){if(vv)try{(_v.nodeType===9?_v.body:_v.nodeName===`HTML`?_v.ownerDocument.body:_v).removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}else try{_v.removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}}break;case 18:_v!==null&&(vv?(e=_v,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(_v,n.stateNode));break;case 4:r=_v,i=vv,_v=n.stateNode.containerInfo,vv=!0,yv(e,t,n),_v=r,vv=i;break;case 0:case 11:case 14:case 15:y1(2,n,t),G||y1(4,n,t),yv(e,t,n);break;case 1:G||(C1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&x1(n,t,r)),yv(e,t,n);break;case 21:yv(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,yv(e,t,n),G=r;break;case 30:C1(n,t),yv(e,t,n);break;case 7:G||C1(n,t),yv(e,t,n);break;default:yv(e,t,n)}}function xv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function Sv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Cv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new iv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new iv),t;default:throw Error(i(435,e.tag))}}function wv(e,t){var n=Cv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function Tv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){_v=l.stateNode,vv=!1;break e}break;case 5:_v=l.stateNode,vv=!1;break e;case 3:case 4:_v=l.stateNode.containerInfo,vv=!0;break e}l=l.return}if(_v===null)throw Error(i(160));bv(s,c,o),_v=null,vv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ey(t,e,n),t=t.sibling}var Ev=null;function ey(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Tv(t,e,n),ty(e),a&4&&(y1(3,e,e.return),v1(3,e),y1(5,e,e.return));break;case 1:Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),a&64&&tv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=Ev,Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(tv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[pr]||r[or]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[or]=e,br(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[or]=e,br(r),t=r}e.stateNode=t}}else tv||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&r0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||G||t.parentNode.removeChild(t):a.count--,n===null?tv||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),r!==null&&a&4&&r0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=nv,nv=!1,Tv(t,e,n),nv=o,ty(e),a&512&&(G||r===null||C1(r,r.return)),e.flags&32){t=e.stateNode;try{yi(t,``),D=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,r0(e,t,r===null?t:r.memoizedProps)),a&1024&&(rv=!0);break;case 6:if(Tv(t,e,n),ty(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,D=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(D=!1,e5=null,o=Ev,Ev=fx(t.containerInfo),Tv(t,e,n),Ev=o,ty(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}rv&&(rv=!1,ny(e)),D=!1;break;case 4:a=nv,nv=tv,r=ri(),o=Ev,Ev=fx(e.stateNode.containerInfo),Tv(t,e,n),ty(e),Ev=o,D&&sv&&(cv=!0),D=r,nv=a;break;case 12:Tv(t,e,n),ty(e);break;case 31:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 13:Tv(t,e,n),ty(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(d2=wt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=tv,l=G,u=nv;tv=c||o,nv=u||o,G=l||s,Tv(t,e,n),G=l,nv=u,tv=c,ty(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||tv||G||(t=s||G,n=tv,r=G,tv=o||tv,G=t,oy(e,2),tv=n,G=r),!o&&nv||pv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,wv(e,n));break;case 19:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 30:a&512&&(G||r===null||C1(r,r.return)),a=ri(),o=sv,s=(n&335544064)===n,c=e.memoizedProps,sv=s&&Tc(c.default,c.update)!==`none`,Tv(t,e,n),ty(e),s&&r!==null&&D&&(e.flags|=4),sv=o,D=a;break;case 21:break;case 7:a&512&&(G||r===null||C1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Tv(t,e,n),ty(e)}}function ty(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(i0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(t0(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(e0(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;s0(e,a0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yi(l,``),n.flags&=-33),s0(e,a0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;o0(e,a0(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ny(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ny(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ry(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)iy(t,e),t=t.sibling;else ev(t,!1)}function iy(e,t){var n=e.alternate;if(n===null)y0(e,!1);else switch(e.tag){case 3:if(lv=ov=!1,p0(),ry(t,e),!ov&&!cv){if((e=f0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),lv=!0}f0=null;break;case 5:ry(t,e);break;case 4:r=ov,ov=!1,ry(t,e),ov&&(cv=!0),ov=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ry(t,e):y0(e,!1));break;case 30:r=ov,i=p0(),ov=!1,ry(t,e),ov&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Cc(a,o),o=Cc(n.memoizedProps,o);var s=Tc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,m0=0,t=E0(e,n,t,o,s,a,!0),m0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),f0=i):i!==null&&(i.push.apply(i,f0),f0=i),ov=e.flags&32?!0:r;break;default:ry(t,e)}}function ay(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fv(e,t.alternate,t),t=t.sibling}function oy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:y1(4,n,n.return),oy(n,r);break;case 1:C1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&x1(n,n.return,i),oy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:C1(n,n.return),n.tag!==5&&n.tag!==27||E1(n),oy(n,r);break;case 6:E1(n);break;case 26:C1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),oy(n,r);break;case 22:n.memoizedState===null&&oy(n,r);break;case 30:C1(n,n.return),oy(n,r);break;case 7:C1(n,n.return);default:oy(n,r)}e=e.sibling}}function sy(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:sy(i,a,n),v1(4,a);break;case 1:if(sy(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)xf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&b1(a),S1(a,a.return);break;case 27:n&2&&c0(a);case 5:a.tag!==5&&a.tag!==27||T1(a),sy(i,a,n),s&&r===null&&o&4&&n0(a),S1(a,a.return);break;case 6:T1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||tv||n5(fx(c.ownerDocument),a.type,c),sy(i,a,n),s&&r===null&&o&4&&n0(a),S1(a,a.return);break;case 12:sy(i,a,n);break;case 31:sy(i,a,n),s&&o&4&&xv(i,a);break;case 13:sy(i,a,n),s&&o&4&&Sv(i,a);break;case 22:a.memoizedState===null&&sy(i,a,n),S1(a,a.return);break;case 30:sy(i,a,n),S1(a,a.return);break;case 7:S1(a,a.return);default:sy(i,a,n)}t=t.sibling}}function cy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&sd(n))}function ly(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&sd(e))}function uy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)dy(e,t,n,r),t=t.sibling;else i&&T0(t)}function dy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&w0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:uy(e,t,n,r),a&2048&&v1(9,t);break;case 1:uy(e,t,n,r);break;case 3:uy(e,t,n,r),i&&lv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&sd(a)));break;case 12:if(a&2048){uy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else uy(e,t,n,r);break;case 31:case 13:uy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&w0(t),o._visibility&2?uy(e,t,n,r):(o._visibility|=2,fy(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&w0(s),o._visibility&2?uy(e,t,n,r):py(e,t)),a&2048&&cy(s,t);break;case 24:uy(e,t,n,r),a&2048&&ly(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(_0(a.child,!0),_0(t.child,!0)),uy(e,t,n,r);break;default:uy(e,t,n,r)}}function fy(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:fy(a,o,s,c,i),v1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,fy(a,o,s,c,i)):u._visibility&2?fy(a,o,s,c,i):py(a,o),i&&l&2048&&cy(o.alternate,o);break;case 24:fy(a,o,s,c,i),i&&l&2048&&ly(o.alternate,o);break;default:fy(a,o,s,c,i)}t=t.sibling}}function py(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:py(n,r),i&2048&&cy(r.alternate,r);break;case 24:py(n,r),i&2048&&ly(r.alternate,r);break;default:py(n,r)}t=t.sibling}}var my=8192;function hy(e,t,n){if(e.subtreeFlags&my)for(e=e.child;e!==null;)gy(e,t,n),e=e.sibling}function gy(e,t,n){switch(e.tag){case 26:hy(e,t,n),e.flags&my&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,Ev,e.memoizedState,e.memoizedProps));break;case 5:hy(e,t,n),e.flags&my&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=Ev;Ev=fx(e.stateNode.containerInfo),hy(e,t,n),Ev=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=my,my=16777216,hy(e,t,n),my=r):hy(e,t,n));break;case 30:if((e.flags&my)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,u0===null&&(u0=new Map),u0.set(r,i)}hy(e,t,n);break;default:hy(e,t,n)}}function _y(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function vy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];av=r,xy(r,e)}_y(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yy(e),e=e.sibling}function yy(e){switch(e.tag){case 0:case 11:case 15:vy(e),e.flags&2048&&y1(9,e,e.return);break;case 3:case 12:vy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,by(e)):vy(e);break;default:vy(e)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];av=r,xy(r,e)}_y(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:y1(8,t,t.return),by(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,by(t));break;default:by(t)}e=e.sibling}}function xy(e,t){for(;av!==null;){var n=av;switch(n.tag){case 0:case 11:case 15:y1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:sd(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,av=r;else for(n=e;av!==null;){r=av;var i=r.sibling,a=r.return;if(gv(r),r===n){av=null;break}if(i!==null){i.return=a,av=i;break}av=a}}}var Sy={getCacheForType:function(e){var t=Eu(ad),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Eu(ad).controller.signal}},Cy=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,wy=null,Ty=!1,Ey=!1,e2=!1,t2=0,n2=0,r2=0,i2=0,a2=0,o2=0,s2=0,c2=null,l2=null,u2=!1,d2=0,f2=0,p2=1/0,m2=null,h2=null,g2=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return K&2&&Y!==0?Y&-Y:w.T===null?rr():t6()}function n4(){if(o2===0){if(!(Y&536870912)||L){var e=mn;!((mn<<=1)&3932160)&&(mn=262144),o2=e}else o2=536870912}return(e=ep.current)!==null&&(e.flags|=32),o2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(Cc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,Y,o2,!1)),Cn(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(i2|=n),n2===4&&c4(e,Y,o2,!1)),x3(e))}function a4(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vn(e,t),a=r?y4(e,t):_4(e,t,!0),o=r;do{if(a===0){Ey&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))a=_4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=c2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(e2&&!l){c.errorRecoveryDisabledLanes|=o,i2|=o,a=4;break e}o=l2,l2=a,o!==null&&(l2===null?l2=o:l2.push.apply(l2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,o2,!Ty);break e;case 2:l2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=d2+300-wt(),10<a)){if(c4(r,t,o2,!Ty),_n(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,`Throttled`,-0,0),a);break e}o4(r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},u0=null,gy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?d2-wt():(a&4194048)===a?f2-wt():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!j(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=yn(e,t),t&=~a2,t&=~i2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-un(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tn(e,n,t)}function l4(){return K&6?!0:(S3(0,!1),!1)}function u4(){if(J!==null){if(X===0)var e=J.return;else e=J,vu=_u=null,tm(e),of=null,sf=0,e=J;for(;e!==null;)_1(e.alternate,e),e=e.return;J=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),q=e,J=n=ll(e.current,null),Y=t,X=0,wy=null,Ty=!1,Ey=vn(e,t),e2=!1,s2=o2=a2=i2=r2=n2=0,l2=c2=null,u2=!1,t2=yn(e,t),rl(),n}function f4(e,t){H=null,w.H=dg,t===Sd||t===wd?(t=rf(),X=3):t===Cd?(t=rf(),X=4):X=t===n_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,wy=t,J===null&&(n2=1,Cg(e,_l(t,e.current)))}function p4(){var e=ep.current;return e===null?!0:(Y&4194048)===Y?tp===null:(Y&62914560)===Y||Y&536870912?e===tp:!1}function m4(){var e=w.H;return w.H=dg,e===null?dg:e}function h4(){var e=w.A;return w.A=Sy,e}function g4(){n2=4,Ty||(Y&4194048)!==Y&&ep.current!==null||(Ey=!0),!(r2&0x7ffffff)&&!(i2&0x7ffffff)||q===null||c4(q,Y,o2,!1)}function _4(e,t,n){var r=K;K|=2;var i=m4(),a=h4();(q!==e||Y!==t)&&(m2=null,d4(e,t)),t=!1;var o=n2;e:do try{if(X!==0&&J!==null){var s=J,c=wy;switch(X){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:ep.current===null&&(t=!0);var l=X;if(X=0,wy=null,C4(e,s,c,l),n&&Ey){o=0;break e}break;default:l=X,X=0,wy=null,C4(e,s,c,l)}}v4(),o=n2;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,vu=_u=null,K=r,w.H=i,w.A=a,J===null&&(q=null,Y=0,rl()),o}function v4(){for(;J!==null;)x4(J)}function y4(e,t){var n=K;K|=2;var r=m4(),a=h4();q!==e||Y!==t?(m2=null,p2=wt()+500,d4(e,t)):Ey=vn(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=wy;t:switch(X){case 1:X=0,wy=null,C4(e,t,o,1);break;case 2:case 9:if(Ed(o)){X=0,wy=null,S4(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),x3(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Ed(o)?(X=0,wy=null,S4(t)):(X=0,wy=null,C4(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?a5(s):c.stateNode.complete){X=0,wy=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,w4(u))}break t}}X=0,wy=null,C4(e,t,o,5);break;case 6:X=0,wy=null,C4(e,t,o,6);break;case 8:u4(),n2=6;break e;default:throw Error(i(462))}}b4();break}catch(t){f4(e,t)}while(1);return vu=_u=null,w.H=r,w.A=a,K=n,J===null?(q=null,Y=0,rl(),n2):0}function b4(){for(;J!==null&&!St();)x4(J)}function x4(e){var t=l1(e.alternate,e,t2);e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=g_(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=g_(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:tm(t);var r=t;r===au&&(L?(du(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(du(r),L=!0));default:_1(n,t),t=J=ul(t,t2),t=l1(n,t,t2)}e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function C4(e,t,n,r){vu=_u=null,tm(t),of=null,sf=0;var i=t.return;try{if(t_(e,i,t,n,Y)){n2=1,Cg(e,_l(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;n2=1,Cg(e,_l(n,e.current)),J=null;return}t.flags&32768?(L||r===1?e=!0:Ey||Y&536870912?e=!1:(Ty=e=!0,(r===2||r===9||r===3||r===6)&&(r=ep.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,Ty);return}e=t.return;var n=h1(t.alternate,t,t2);if(n!==null){J=n;return}if((t=t.sibling)!==null){J=t;return}J=t=e}while(t!==null);n2===0&&(n2=5)}function T4(e,t){do{var n=g1(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){J=e;return}J=e=n}while(e!==null);n2=6,J=null}function E4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(g2!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),v2=t,_2=e,y2=n,x2=a,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=nl,wn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return bt(e,t)}(tn,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),l0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=K,K|=4;try{uv(e,t,n)}finally{K=a,T.p=i,w.T=r}}g2=1,l0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){g2!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){g2===3&&(g2=0,iy(v2,_2),g2=4)}function r3(){if(g2===1){g2=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=K;K|=4;try{sv=cv=!1,ey(t,e,n),n=nb;var o=Es(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ts(s.ownerDocument.documentElement,s)){if(c!==null&&ec(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ws(s,h),v=ws(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{K=a,T.p=i,w.T=r}}e.current=t,g2=2}}function i3(){if(g2===2){g2=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=K;K|=4;try{fv(e,t.alternate,t)}finally{K=i,T.p=r,w.T=n}}g2=3}}function a3(){if(g2===4||g2===3){g2=0;var e=C2;C2=null,Ct();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?g2=5:(g2=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(h2=null),nr(r),n=n.stateNode,cn&&typeof cn.onCommitFiberRoot==`function`)try{cn.onCommitFiberRoot(sn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,sd(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(g2!==5)return!1;var e=_2,t=b2;b2=0;var n=nr(y2),r=w.T,a=T.p;try{T.p=32>n?32:n,w.T=null,n=x2,x2=null;var o=_2,s=y2;if(g2=0,v2=_2=null,y2=0,K&6)throw Error(i(331));var c=K;if(K|=4,yy(o.current),dy(o,o.current,s,n),K=c,S3(0,!1),cn&&typeof cn.onPostCommitFiberRoot==`function`)try{cn.onPostCommitFiberRoot(sn,o)}catch{}return!0}finally{T.p=a,w.T=r,o3(e,t)}}function l3(e,t,n){t=_l(n,t),t=Tg(e.stateNode,t,2),(e=R(e,t,2))!==null&&(Cn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(h2===null||!h2.has(r))){e=_l(n,e),n=Eg(2),(r=R(t,n,2))!==null&&(e_(n,r,t,e),Cn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Cy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(e2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(n2===4||n2===3&&(Y&62914560)===Y&&300>wt()-d2?K&2?a2|=n:d4(e,0):a2|=n,s2===Y&&(s2=0)),x3(e)}function f3(e,t){t===0&&(t=xn()),(e=al(e,t))!==null&&(Cn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){K&6?bt(Et,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-un(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=Y,!((a=_n(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||vn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=wt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}g2!==0&&g2!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-un(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=_n(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&xt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&xt(r),nr(n)){case 2:case 8:n=en;break;case 32:n=tn;break;case 268435456:n=rn;break;default:n=tn}return r=E3.bind(null,e),n=bt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&xt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(g2!==0&&g2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=Y;return(r=_n(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,wt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=fd;e===0&&(e=pn,!((pn<<=1)&261888)&&(pn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Ei(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[sr]||null).action),o=r.submitter;o&&(t=(t=o[sr]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ba(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);wh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),wh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<bc.length;i6++){var a6=bc[i6];xc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}xc(fc,`onAnimationEnd`),xc(pc,`onAnimationIteration`),xc(mc,`onAnimationStart`),xc(`dblclick`,`onDoubleClick`),xc(`focusin`,`onFocus`),xc(`focusout`,`onBlur`),xc(hc,`onTransitionRun`),xc(gc,`onTransitionStart`),xc(_c,`onTransitionCancel`),xc(vc,`onTransitionEnd`),Tr(`onMouseEnter`,[`mouseout`,`mouseover`]),Tr(`onMouseLeave`,[`mouseout`,`mouseover`]),Tr(`onPointerEnter`,[`pointerout`,`pointerover`]),Tr(`onPointerLeave`,[`pointerout`,`pointerover`]),wr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),wr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),wr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),wr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ec(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ec(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[lr];n===void 0&&(n=t[lr]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,Sr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!la||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=gr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}sa(function(){var r=o,i=na(n),s=[];e:{var c=yc.get(e);if(c!==void 0){var l=ba,u=e;switch(e){case`keypress`:if(ha(n)===0)break e;case`keydown`:case`keyup`:l=fo;break;case`focusin`:u=`focus`,l=no;break;case`focusout`:u=`blur`,l=no;break;case`beforeblur`:case`afterblur`:l=no;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=eo;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=to;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=ho;break;case fc:case pc:case mc:l=ro;break;case vc:l=go;break;case`scroll`:case`scrollend`:l=Sa;break;case`wheel`:l=_o;break;case`copy`:case`cut`:case`paste`:l=io;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=po;break;case`submit`:l=mo;break;case`toggle`:case`beforetoggle`:l=vo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=k(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==ta&&(u=n.relatedTarget||n.fromElement)&&(gr(u)||u[cr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?gr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=eo,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=po,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:vr(c),h=l==null?u:vr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,gr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?S(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?vr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=us;else if(as(c)){if(ds)_=bs;else{_=vs;var v=_s}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Ci(r.elementType)&&(_=us):_=ys;if(_&&=_(e,r)){os(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?vr(r):window,e){case`focusin`:(as(v)||v.contentEditable===`true`)&&(nc=v,rc=r,ic=null);break;case`focusout`:ic=rc=nc=null;break;case`mousedown`:ac=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ac=!1,oc(s,n,i);break;case`selectionchange`:if(tc)break;case`keydown`:case`keyup`:oc(s,n,i)}var y;if(bo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else ts?Eo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Co&&n.locale!==`ko`&&(ts||b!==`onCompositionStart`?b===`onCompositionEnd`&&ts&&(y=ma()):(da=i,fa=`value`in da?da.value:da.textContent,ts=!0)),v=h6(r,b),0<v.length&&(b=new ao(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=es(n))!==null)&&(b.data=y))),(y=So?ns(e,n):rs(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new ao(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=k(e,n))!=null&&r.unshift(m6(e,i,a)),(i=k(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=k(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=k(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yi(e,``+r);else return;break;case`className`:ai(e,`class`,r);break;case`tabIndex`:ai(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ai(e,n,r);break;case`style`:Si(e,r,o);return;case`data`:if(t!==`object`){ai(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Ei(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Ei(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ea);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Ei(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ii(e,`popover`,r);break;case`xlinkActuate`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ii(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wi.get(n)||n,ii(e,n,r);else return}D=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:Si(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yi(e,r);else if(typeof r==`number`||typeof r==`bigint`)yi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ea);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Cr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[sr]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}D=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ii(e,n,r)}return}D=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}mi(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&gi(e,!!r,n,!0):gi(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}vi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Ci(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(D=!0),o=m;break;case`name`:m!==f&&(D=!0),a=m;break;case`checked`:m!==f&&(D=!0),u=m;break;case`defaultChecked`:m!==f&&(D=!0),d=m;break;case`value`:m!==f&&(D=!0),s=m;break;case`defaultValue`:m!==f&&(D=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}pi(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(D=!0),p=o;break;case`defaultValue`:o!==l&&(D=!0),c=o;break;case`multiple`:o!==l&&(D=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?gi(e,!!n,n?[]:``,!1):gi(e,!!n,t,!0)):gi(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(D=!0),p=a;break;case`defaultValue`:a!==o&&(D=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}_i(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(D=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Ci(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[or]=r,n[sr]=t,C6(n,e,t),br(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[pr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){f(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=gr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=S(n,a,x))===null?t=!1:(f(t,!0,te,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=S(r,a,x))===null?t=!1:(f(t,!0,ne,a,r),a=b,ee=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];f(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),_8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),hr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[pr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ea&&(e.onclick=null),hr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);hr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=T.d;T.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=_r(e);t!==null&&t.tag===5&&t.type===`form`?Eh(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+O(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+O(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+O(n.imageSizes)+`"]`)):i+=`[href="`+O(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[mr]=!0,o.onload=o.onerror=function(){xr(o)}),br(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+O(r)+`"][href="`+O(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=C({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),br(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=yr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=C({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),br(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=yr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);br(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=yr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=C({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),br(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=O(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),br(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=ot.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=yr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=yr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=yr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+O(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[mr]){r.loading=1;return}}else t=e.createElement(`link`),t[mr]=!0,t.onload=t.onerror=xr.bind(null,t),C6(t,`link`,n),br(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+O(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+O(n.href)+`"]`);if(r)return t.instance=r,br(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),br(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,br(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),br(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,br(a),a):(r=n,(a=ux.get(o))&&(r=C({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),br(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[pr]||a[or]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,br(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),br(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sn(0),this.hiddenUpdates=Sn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=F(3,null,null,t),e.current=a,a.stateNode=e,t=od(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},hf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=P:P}(i),r.context===null?r.context=i:r.pendingContext=i,r=_f(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=R(e,r,t))!==null&&(i4(n,e,t),z(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=al(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=tr(t);var n=al(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,t7(e,t,n,r)}finally{T.p=a,w.T=i}}function e7(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,t7(e,t,n,r)}finally{T.p=a,w.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=_r(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=gn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-un(o);s.entanglements[1]|=c,o&=~c}x3(a),!(K&6)&&(p2=wt()+500,S3(0,!1))}}break;case 31:case 13:(s=al(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=na(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=gr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Tt()){case Et:return 2;case en:return 8;case tn:case nn:return 32;case rn:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=_r(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=gr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,ir(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,ir(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ta=r,n.target.dispatchEvent(r),ta=null}else return(t=_r(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=_r(n);a!==null&&(e.splice(t,3),t-=3,wh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[sr]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[sr]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[cr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=rr();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{sn=r9.inject(n9),cn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=bg,o=xg,s=Sg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[cr]=t.current,d6(e),new E7(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=l(d(),1),y=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,b=/^[\\/]{2}/;function ee(e,t){return t+e.replace(/\\/g,`/`)}var te=`popstate`;function ne(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function x(e={}){return se(function(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=oe(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),ie(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)},function(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:ae(t))},function(e,t){C(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)},e)}function S(e,t){if(e===!1||e==null)throw Error(t)}function C(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function re(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ie(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?oe(t):t,state:n,key:t&&t.key||r||Math.random().toString(36).substring(2,10),mask:i}}function ae({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function oe(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function se(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:p.location,delta:t})}function f(e){return ce(i,e)}let p={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(te,d),c=e,()=>{i.removeEventListener(te,d),c=null}},createHref(e){return t(i,e)},createURL:f,encodeLocation(e){let t=f(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:function(e,t){s=`PUSH`;let r=ne(e)?e:ie(p.location,e,t);n&&n(r,e),l=u()+1;let d=re(r,l),f=p.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:p.location,delta:1})},replace:function(e,t){s=`REPLACE`;let r=ne(e)?e:ie(p.location,e,t);n&&n(r,e),l=u();let i=re(r,l),d=p.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:p.location,delta:0})},go(e){return o.go(e)}};return p}function ce(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),S(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:ae(t);return i=i.replace(/ $/,`%20`),!n&&b.test(i)&&(i=r+i),new URL(i,r)}var le=new URL(`http://localhost`);function ue(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),le)}catch{return le}}function de(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}var fe=/^\/\/[^\\/]/;function pe(e){return fe.test(e.replace(/[\t\n\r]/g,``))}function me(e,t){if(e.startsWith(`//`))return pe(e);let n=t.protocol.toLowerCase();if(!e.toLowerCase().startsWith(n))return!1;let r=e.slice(n.length);return t.host===``||r.startsWith(`//`)&&pe(r)}function he(e){let t=e.replace(/[\t\n\r]/g,``),n=0,r;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),y.test(t)){try{r=new URL(e,le)}catch{return}if(!me(e,r))throw Error(`External navigation is not allowed`)}}function ge(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!de(i,n),s=!de(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!me(e,i)||!de(i,a)))throw Error(`External navigation is not allowed`)}function _e(e,t,n=`/`){return ve(e,t,n,!1)}function ve(e,t,n,r,i){let a=st((typeof t==`string`?oe(t):t).pathname||`/`,n);if(a==null)return null;let o=i??function(e){let t=ye(e);return t.sort((e,t)=>e.score===t.score?et(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score),t}(e),s=null,c=function(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return C(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}(a);for(let e=0;s==null&&e<o.length;++e)s=tt(o[e],c,r);return s}function ye(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;S(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=mt([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(S(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ye(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:Ee(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=ot(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(rt(e,n),e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of be(e.path))a(e,t,!0,n)}),t}function be(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=be(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}var xe=/^:[\w-]+$/,Se=3,Ce=2,we=1,Te=10,w=-2,T=e=>e===`*`;function Ee(e,t){let n=e.split(`/`),r=n.length;return n.some(T)&&(r+=w),t&&(r+=Ce),n.filter(e=>!T(e)).reduce((e,t)=>e+(xe.test(t)?Se:t===``?we:Te),r)}function et(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function tt(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?at(u,l,s.matcher,s.compiledParams):it(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=it({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:mt([a,d.pathname]),pathnameBase:gt(mt([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=mt([a,d.pathnameBase]))}return o}var nt=12;function rt(e,t){let n=E(e.path);for(let e of t)n+=E(e.route.path);S(n<=nt,`Route path ${JSON.stringify(e.path)} exceeds the limit of ${nt} optional segments, counting its parent routes.`)}function E(e){return e?e.split(`?`).length-1:0}function it(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e;if(E(n)>nt)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${nt} optional segments.`);let[r,i]=ot(n,e.caseSensitive,e.end);return at(e,t,r,i)}function at(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=ht(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=ht(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function ot(e,t=!1,n=!0){C(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function st(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function ct(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?oe(e):e,a;return n?(n=pt(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?lt(n.substring(1),`/`):lt(n,t)):a=t,{pathname:a,search:_t(r),hash:vt(i)}}function lt(e,t){let n=ht(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function ut(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function dt(e){let t=e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function ft(e,t,n,r=!1){let i;typeof e==`string`?i=oe(e):(i={...e},S(!i.pathname||!i.pathname.includes(`?`),ut(`?`,`pathname`,`search`,i)),S(!i.pathname||!i.pathname.includes(`#`),ut(`#`,`pathname`,`hash`,i)),S(!i.search||!i.search.includes(`#`),ut(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=ct(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var pt=e=>e.replace(/[\\/]{2,}/g,`/`),mt=e=>pt(e.join(`/`));function ht(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var gt=e=>ht(e).replace(/^\/*/,`/`),_t=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,vt=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,yt=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}},bt=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function xt(e,t){let n=e;if(typeof n!=`string`||!y.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(bt)try{let e=new URL(window.location.href),r=b.test(n)?new URL(ee(n,e.protocol)):new URL(n),a=st(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{C(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var St=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(St);var Ct=[`GET`,...St];new Set(Ct);var wt=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`],Tt=v.createContext(null);Tt.displayName=`DataRouter`;var Et=v.createContext(null);Et.displayName=`DataRouterState`;var en=v.createContext(!1),tn=v.createContext({isTransitioning:!1});tn.displayName=`ViewTransition`;var nn=v.createContext(new Map);nn.displayName=`Fetchers`;var rn=v.createContext(null);rn.displayName=`Await`;var an=v.createContext(null);an.displayName=`Navigation`;var on=v.createContext(null);on.displayName=`Location`;var sn=v.createContext({outlet:null,matches:[],isDataRoute:!1});sn.displayName=`Route`;var cn=v.createContext(null);cn.displayName=`RouteError`;var ln=`REACT_ROUTER_ERROR`,un=`REDIRECT`,dn=`ROUTE_ERROR_RESPONSE`;function fn(e){if(e.startsWith(`${ln}:${un}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function pn(e){if(e.startsWith(`${ln}:${dn}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new yt(t.status,t.statusText,t.data)}catch{}}function mn(e,{relative:t}={}){S(hn(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=v.useContext(an),{hash:i,pathname:a,search:o}=Sn(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:mt([n,a])),r.createHref({pathname:s,search:o,hash:i})}function hn(){return v.useContext(on)!=null}function gn(){return S(hn(),`useLocation() may be used only in the context of a <Router> component.`),v.useContext(on).location}var _n=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function vn(e){v.useContext(an).static||v.useLayoutEffect(e)}function yn(){let{isDataRoute:e}=v.useContext(sn);return e?ar():bn()}function bn(){S(hn(),`useNavigate() may be used only in the context of a <Router> component.`);let e=v.useContext(Tt),{basename:t,navigator:n}=v.useContext(an),{matches:r}=v.useContext(sn),{pathname:i}=gn(),a=JSON.stringify(dt(r)),o=v.useRef(!1);return vn(()=>{o.current=!0}),v.useCallback((r,s={})=>{if(C(o.current,_n),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=ft(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:mt([t,c.pathname])),ge(typeof r==`string`?r:ae(r),n.createHref(c),ue(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}v.createContext(null);function xn(){let{matches:e}=v.useContext(sn);return e[e.length-1]?.params??{}}function Sn(e,{relative:t}={}){let{matches:n}=v.useContext(sn),{pathname:r}=gn(),i=JSON.stringify(dt(n));return v.useMemo(()=>ft(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Cn(e,t,n){S(hn(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=v.useContext(an),{matches:i}=v.useContext(sn),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;sr(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=gn(),d;if(t){let e=typeof t==`string`?oe(t):t;S(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):_e(e,{pathname:p});C(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),C(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=nr(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:mt([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:mt([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?v.createElement(on.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}var wn=v.createElement(function(){let e=function(){let e=v.useContext(cn),t=function(e){let t=v.useContext(Et);return S(t,rr(e)),t}(`useRouteError`),n=ir(`useRouteError`);return e===void 0?t.errors?.[n]:e}(),t=e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=v.createElement(v.Fragment,null,v.createElement(`p`,null,`💿 Hey developer 👋`),v.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,v.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,v.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),v.createElement(v.Fragment,null,v.createElement(`h2`,null,`Unexpected Application Error!`),v.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?v.createElement(`pre`,{style:i},n):null,o)},null),Tn=class extends v.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=pn(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:v.createElement(sn.Provider,{value:this.props.routeContext},v.createElement(cn.Provider,{value:e,children:this.props.component}));return this.context?v.createElement(er,{error:e},t):t}};Tn.contextType=en;var En=new WeakMap;function er({children:e,error:t}){let{basename:n,navigator:r}=v.useContext(an);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=fn(t.digest);if(e){let i=En.get(t);if(i)throw i;let a=xt(e.location,n),o=a.absoluteURL||a.to;if(ge(e.location,o,ue(r),`allow-explicit`),function(e){try{return wt.includes(new URL(e).protocol)}catch{return!1}}(o))throw Error(`Invalid redirect location`);if(bt&&!En.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw En.set(t,n),n}}return v.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function tr({routeContext:e,match:t,children:n}){let r=v.useContext(Tt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),v.createElement(sn.Provider,{value:e},n)}function nr(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);S(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:function(e){return mt(e.map(e=>e.route.path).filter(Boolean))||`/`}(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||wn,o&&(s<0&&c===0?(sr(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?v.createElement(n.route.Component,null):n.route.element?n.route.element:e,v.createElement(tr,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?v.createElement(Tn,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function rr(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function ir(e){let t=function(e){let t=v.useContext(sn);return S(t,rr(e)),t}(e),n=t.matches[t.matches.length-1];return S(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function ar(){let{router:e}=function(e){let t=v.useContext(Tt);return S(t,rr(e)),t}(`useNavigate`),t=ir(`useNavigate`),n=v.useRef(!1);return vn(()=>{n.current=!0}),v.useCallback(async(r,i={})=>{C(n.current,_n),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var or={};function sr(e,t,n){!t&&!or[e]&&(or[e]=!0,C(!1,n))}v.memo(function({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Cn(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})});function cr({to:e,replace:t,state:n,relative:r}){S(hn(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=v.useContext(an);C(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=v.useContext(sn),{pathname:s}=gn(),c=yn(),l=ft(e,dt(o),s,r===`path`);ge(typeof e==`string`?e:ae(e),a.createHref(l),ue(a),`reject`);let u=JSON.stringify(l);return v.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function lr(e){S(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function ur({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){S(!hn(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=v.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=oe(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=v.useMemo(()=>{let e=st(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return C(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:v.createElement(an.Provider,{value:c},v.createElement(on.Provider,{children:t,value:h}))}function dr({children:e,location:t}){return function(e,t){return Cn(e,t)}(fr(e),t)}v.Component;function fr(e,t=[]){let n=[];return v.Children.forEach(e,(e,r)=>{if(!v.isValidElement(e))return;let i=[...t,r];if(e.type===v.Fragment){n.push.apply(n,fr(e.props.children,i));return}S(e.type===lr,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),S(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=fr(e.props.children,i)),n.push(a)}),n}var pr=`get`,mr=`application/x-www-form-urlencoded`;function hr(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}var gr=null;function _r(){if(gr===null)try{new FormData(document.createElement(`form`),0),gr=!1}catch{gr=!0}return gr}var vr=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function yr(e){return e!=null&&!vr.has(e)?(C(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${mr}"`),null):e}function br(e,t){let n,r,i,a,o;if(hr(e)&&e.tagName.toLowerCase()===`form`){let o=e.getAttribute(`action`);r=o?st(o,t):null,n=e.getAttribute(`method`)||pr,i=yr(e.getAttribute(`enctype`))||mr,a=new FormData(e)}else if(hr(e)&&e.tagName.toLowerCase()===`button`||hr(e)&&e.tagName.toLowerCase()===`input`&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?st(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||pr,i=yr(e.getAttribute(`formenctype`))||yr(o.getAttribute(`enctype`))||mr,a=new FormData(o,e),!_r()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(hr(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=pr,r=null,i=mr,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function xr(e,t){if(e===!1||e==null)throw Error(t)}function Sr(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&st(i.pathname,t)===`/`?`${ht(t)}/_root.${r}`:`${ht(i.pathname)}.${r}`,i}async function Cr(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function wr(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function Tr(e,t,n){return ni((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await Cr(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(wr).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function Er(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function ei(e,t,{includeHydrateFallback:n}={}){return function(e){return[...new Set(e)]}(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function ti(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function ni(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&(i==null||typeof i.page!=`string`)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(ti(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function D(){let e=v.useContext(Tt);return xr(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}var ri=v.createContext(void 0);ri.displayName=`FrameworkContext`;function ii(){let e=v.useContext(ri);return xr(e,`You must render this element inside a <HydratedRouter> element`),e}function ai(e,t){let n=v.useContext(ri),[r,i]=v.useState(!1),[a,o]=v.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=v.useRef(null);v.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),v.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:oi(s,p),onBlur:oi(c,m),onMouseEnter:oi(l,p),onMouseLeave:oi(u,m),onTouchStart:oi(d,p)}]:[a,f,{}]:[!1,f,{}]}function oi(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function si({page:e,...t}){let n=v.useContext(en),{nonce:r}=ii(),{router:i}=D(),a=v.useMemo(()=>_e(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?v.createElement(li,{page:e,matches:a,...t}):v.createElement(ui,{page:e,matches:a,...t})):null}function ci(e){let{manifest:t,routeModules:n}=ii(),[r,i]=v.useState([]);return v.useEffect(()=>{let r=!1;return Tr(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function li({page:e,matches:t,...n}){let r=gn(),{future:i}=ii(),{basename:a}=D(),o=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=Sr(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return v.createElement(v.Fragment,null,o.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function ui({page:e,matches:t,...n}){let r=gn(),{future:i,manifest:a,routeModules:o}=ii(),{basename:s}=D(),{loaderData:c,matches:l}=function(){let e=v.useContext(Et);return xr(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}(),u=v.useMemo(()=>Er(e,t,l,a,r,`data`),[e,t,l,a,r]),d=v.useMemo(()=>Er(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=Sr(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=v.useMemo(()=>ei(d,a),[d,a]),m=ci(d);return v.createElement(v.Fragment,null,f.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>v.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>v.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function di(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}v.Component;var fi=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{fi&&(window.__reactRouterVersion=`7.18.8`)}catch{}var O=v.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=v.useContext(an),b=typeof l==`string`&&y.test(l),ee=xt(l,h);l=ee.to;let te=mn(l,{relative:r}),ne=gn(),x=null;if(o){let e=ft(o,[],ne.mask?ne.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:mt([h,e.pathname])),x=g.createHref(e)}let[S,C,re]=ai(n,p),ie=gi(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_}),ae=!(ee.isExternal||i),oe=(ae?x:void 0)||ee.absoluteURL||te;he(oe);let se=v.createElement(`a`,{...p,...re,href:oe,onClick:ae?function(t){e&&e(t),t.defaultPrevented||ie(t)}:e,ref:di(m,C),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return S&&!b?v.createElement(v.Fragment,null,se,v.createElement(si,{page:te})):se});O.displayName=`Link`;var pi=v.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=Sn(a,{relative:c.relative}),d=gn(),f=v.useContext(Et),{navigator:p,basename:m}=v.useContext(an),h=f!=null&&xi(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=st(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,ee=_===g||!r&&_.startsWith(g)&&_.charAt(b)===`/`,te=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),ne={isActive:ee,isPending:te,isTransitioning:h},x=ee?e:void 0,S;S=typeof n==`function`?n(ne):[n,ee?`active`:null,te?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let C=typeof i==`function`?i(ne):i;return v.createElement(O,{...c,"aria-current":x,className:S,ref:l,style:C,to:a,viewTransition:o},typeof s==`function`?s(ne):s)});pi.displayName=`NavLink`;var mi=v.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=pr,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=v.useContext(an),g=yi(),_=bi(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,ee=typeof s==`string`&&y.test(s);return v.createElement(`form`,{ref:m,method:b,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?v.startTransition(()=>p()):p()},...p,"data-discover":!ee&&e===`render`?`true`:void 0})});mi.displayName=`Form`;function hi(e){let t=v.useContext(Tt);return S(t,function(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}(e)),t}function gi(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=yn(),d=gn(),f=Sn(e,{relative:o});return v.useCallback(p=>{if(function(e,t){return e.button===0&&(!t||t===`_self`)&&!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(p,t)){p.preventDefault();let t=n===void 0?ae(d)===ae(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?v.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var _i=0,vi=()=>`__${String(++_i)}__`;function yi(){let{router:e}=hi(`useSubmit`),{basename:t}=v.useContext(an),n=ir(`useRouteId`),r=e.fetch,i=e.navigate;return v.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=br(e,t);if(a.navigate===!1){let e=a.fetcherKey||vi();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function bi(e,{relative:t}={}){let{basename:n}=v.useContext(an),r=v.useContext(sn);S(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...Sn(e||`.`,{relative:t})},o=gn();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:mt([n,a.pathname]));let s=ae(a);return he(s),s}function xi(e,{relative:t}={}){let n=v.useContext(tn);S(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=hi(`useViewTransitionState`),i=Sn(e,{relative:t});if(!n.isTransitioning)return!1;let a=st(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=st(n.nextLocation.pathname,r)||n.nextLocation.pathname;return it(i.pathname,o)!=null||it(i.pathname,a)!=null}var Si=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function Ci(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:Si(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var wi=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},Ti=e=>{let t=wi(e);return t.charAt(0).toUpperCase()+t.slice(1)},Ei=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},ea={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function ta(e){return e!=null}function na(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??ea.width,a=e.size??e.height??ea.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?Ei(...c):Ei(`lucide`,...s,...c),u=t.strokeWidth??ea[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??ea.width)/Number(t.size??t.width??ea.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(ea).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&ta(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&ta(t.width)&&{[r(`width`)]:t.width},...`height`in t&&ta(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function ra(e,t={}){return na(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var ia=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},aa=v.createContext({}),oa=()=>v.useContext(aa),sa=v.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:y=``}=oa()??{},b=ia(d),[ee,te,ne=[]]=ra(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:Ei(y,s),hasA11yProp:b,attributes:d});return v.createElement(ee,{ref:f,...te},[...ne.map(([e,t])=>v.createElement(e,t)),...Array.isArray(c)?c:[c]])});function k(e,t=[],n=[]){let r=typeof e==`string`?Ci(e,t,n):e,i=v.forwardRef(({className:e,...t},n)=>v.createElement(sa,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=Ti(r.name)),i}var ca={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};ca.node;var la=k(ca),ua={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};ua.node;var da=k(ua),fa={name:`calendar`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}]]};fa.node;var pa=k(fa),ma={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};ma.node;var ha=k(ma),ga={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};ga.node;var _a=k(ga),va={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};va.node;var ya=k(va),ba={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};ba.node;var xa=k(ba),Sa={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]};Sa.node;var Ca=k(Sa),wa={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};wa.node;var Ta=k(wa),Ea={name:`git-branch`,size:24,node:[[`path`,{d:`M15 6a9 9 0 0 0-9 9V3`,key:`1cii5b`}],[`circle`,{cx:`18`,cy:`6`,r:`3`,key:`1h7g24`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}]]};Ea.node;var eo=k(Ea),to={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};to.node;var no=k(to),ro={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};ro.node;var io=k(ro),ao={name:`list`,size:24,node:[[`path`,{d:`M3 5h.01`,key:`18ugdj`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M3 19h.01`,key:`noohij`}],[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M8 12h13`,key:`1za7za`}],[`path`,{d:`M8 19h13`,key:`m83p4d`}]]};ao.node;var oo=k(ao),so={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};so.node;var co=k(so),lo={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};lo.node;var uo=k(lo),fo={name:`network`,size:24,node:[[`rect`,{x:`16`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`4q2zg0`}],[`rect`,{x:`2`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`8cvhb9`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`6`,rx:`1`,key:`1egb70`}],[`path`,{d:`M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3`,key:`1jsf9p`}],[`path`,{d:`M12 12V8`,key:`2874zd`}]]};fo.node;var po=k(fo),mo={name:`rotate-ccw-clock`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}],[`path`,{d:`M12 7v5l4 2`,key:`1fdv2h`}]],aliases:[`history`]};mo.node;var ho=k(mo),go={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};go.node;var _o=k(go),vo={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};vo.node;var yo=k(vo),bo={name:`shield-exclamation-point`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]],aliases:[`shield-alert`]};bo.node;var xo=k(bo),So={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};So.node;var Co=k(So),wo={name:`terminal`,size:24,node:[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]};wo.node;var To=k(wo),Eo={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]};Eo.node;var es=k(Eo),ts={name:`trophy`,size:24,node:[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`,key:`pwuv1l`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`,key:`1y54w1`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`,key:`e30mpu`}],[`path`,{d:`M4 22h16`,key:`57wxv0`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`,key:`1mhfuq`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`,key:`i0yafy`}]]};ts.node;var ns=k(ts),rs={name:`wrench`,size:24,node:[[`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`,key:`1ngwbx`}]]};rs.node;var is=k(rs),as={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};as.node;var os=k(as),ss=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),cs=o(((e,t)=>{t.exports=ss()})),ls=l(_(),1),A=cs();function us(){if(typeof document<`u`){let e=document.documentElement.getAttribute(`data-theme`);if(e===`dark`||e===`light`)return e}return`light`}function ds(){let[e,t]=v.useState(!1),[n,r]=v.useState(us),i=()=>t(!1);return v.useEffect(()=>{document.documentElement.setAttribute(`data-theme`,n);try{localStorage.setItem(`itnsa-theme`,n)}catch{}},[n]),A.jsx(`header`,{className:`topbar`,children:A.jsxs(`div`,{className:`shell nav`,children:[A.jsxs(O,{className:`brand`,to:`/`,onClick:i,children:[A.jsx(`span`,{className:`brand-mark`,"aria-hidden":`true`,children:A.jsx(`img`,{src:`/learning-itnsa/images/smk1logo.png`,alt:``})}),A.jsxs(`span`,{className:`brand-text`,children:[A.jsx(`strong`,{children:`SMKN 1 Garut`}),A.jsx(`small`,{children:`ITNSA Training Hub`})]})]}),A.jsxs(`div`,{className:`nav-right`,children:[A.jsxs(`nav`,{className:`nav-links ${e?`open`:``}`,"aria-label":`Navigasi utama`,children:[A.jsx(pi,{to:`/`,end:!0,onClick:i,children:`Beranda`}),A.jsx(pi,{to:`/materi`,onClick:i,children:`Materi`}),A.jsx(pi,{to:`/lab`,onClick:i,children:`Latihan`}),A.jsx(pi,{to:`/roadmap`,onClick:i,children:`Roadmap`})]}),A.jsxs(`button`,{type:`button`,className:`theme-btn`,onClick:()=>r(e=>e===`dark`?`light`:`dark`),"aria-label":n===`dark`?`Aktifkan mode terang`:`Aktifkan mode gelap`,title:n===`dark`?`Mode Terang`:`Mode Gelap`,children:[n===`dark`?A.jsx(Co,{size:15}):A.jsx(uo,{size:15}),A.jsx(`span`,{className:`theme-label`,children:n===`dark`?`Terang`:`Gelap`})]}),A.jsx(`button`,{type:`button`,className:`menu-btn`,onClick:()=>t(e=>!e),"aria-label":e?`Tutup menu`:`Buka menu`,"aria-expanded":e,children:e?A.jsx(os,{size:18}):A.jsx(co,{size:18})})]})]})})}function fs({children:e}){return A.jsxs(`div`,{className:`app-shell`,children:[A.jsx(ds,{}),A.jsx(`main`,{className:`main-content`,children:e}),A.jsx(`footer`,{className:`footer`,children:A.jsxs(`div`,{className:`shell footer-inner`,children:[A.jsxs(`span`,{children:[A.jsx(`strong`,{children:`SMKN 1 Garut`}),` · Panduan Belajar Mandiri LKS ITNSA`]}),A.jsxs(`div`,{className:`footer-links`,children:[A.jsx(O,{to:`/materi`,children:`Materi`}),A.jsx(O,{to:`/lab`,children:`Latihan`}),A.jsx(O,{to:`/roadmap`,children:`Roadmap`})]})]})})]})}var ps=Object.assign({"../content/roadmap.md":`<!-- Format: "## YYYY-MM | Judul", lalu ### Tingkat, ### Level, ### Tujuan, bagian modul, ### Praktik, dan ### Output. -->

## 2026-12 | Fondasi Jaringan dan Linux
### Tingkat
Kabupaten
### Level
Pemula
### Tujuan
Membangun pemahaman dasar sistem operasi Debian Server, CLI Linux, pengalamatan IPv4/subnetting, serta akses jarak jauh melalui SSH.
### Linux
- Pengenalan Linux dan instalasi Debian Server di virtual machine
- Perintah CLI dasar, navigasi filesystem, dan manajemen paket (APT)
- Manajemen user, group, dan permission file
- Konfigurasi IP statis, hostname, dan layanan SSH
### Network
- Model OSI/TCP-IP dan media jaringan
- Pengalamatan IPv4, subnetting, dan VLSM
- Dasar Cisco IOS: mode CLI, hostname, banner, password, simpan konfigurasi
- Konfigurasi IP pada interface router dan akses SSH
### Praktik
- Lab 01: Setup dasar Debian Server, IP statis, user non-root, dan SSH
- Lab 02: Perhitungan subnetting /26 dan konfigurasi IP + SSH pada Cisco router
### Output
Router/switch dan Debian Server memiliki alamat IP yang sesuai rencana subnetting, dapat saling ping, dan dapat dikelola melalui SSH tanpa konsol fisik.

## 2027-01 | Switching dan Administrasi Sistem
### Tingkat
Kabupaten
### Level
Pemula
### Tujuan
Menguasai segmentasi jaringan Layer 2 pada switch Cisco serta administrasi proses, penyimpanan, dan otomasi dasar pada server Debian.
### Linux
- Manajemen proses, unit systemd, dan pembacaan log dengan journalctl
- Manajemen storage, partisi disk, mount, dan konfigurasi /etc/fstab
- Pengenalan RAID dan LVM untuk fleksibilitas penyimpanan
- Penjadwalan tugas dengan cron dan dasar Bash scripting
### Network
- VLAN, access port, dan trunking (802.1Q)
- Inter-VLAN routing menggunakan router-on-a-stick dan SVI
- Spanning Tree Protocol (STP/RSTP) dan EtherChannel (LACP/PAgP)
- Keamanan port switch dengan port security
### Praktik
- Konfigurasi jaringan multi-VLAN dengan trunk antar switch dan routing antar VLAN
- Penambahan disk baru di Debian, pembuatan partisi/LVM, mount otomatis di fstab, dan skrip backup sederhana
### Output
Jaringan multi-VLAN lulus uji konektivitas lintas segmen tanpa loop, dan server Linux mampu mengelola layanan serta storage secara mandiri.

## 2027-02 | Routing dan Layanan Jaringan Inti
### Tingkat
Kabupaten
### Level
Menengah
### Tujuan
Mengimplementasikan routing dinamis dan statis di sisi jaringan sekaligus membangun layanan infrastruktur inti (DNS, DHCP, Web, HTTPS) di Linux.
### Linux
- BIND9 DNS Server: konfigurasi forward zone dan reverse zone
- ISC/Kea DHCP Server untuk distribusi IP otomatis
- Web Server (Apache/Nginx) dengan multiple Virtual Host
- Konfigurasi HTTPS menggunakan Certificate Authority (CA) internal dengan OpenSSL
### Network
- Static route dan default route antar jaringan
- Dynamic routing OSPF single-area
- DHCP server di router Cisco dan konfigurasi DHCP relay (ip helper-address)
- Pengenalan pengalamatan IPv6 dan static routing IPv6
### Praktik
- Membangun topologi multi-router OSPF yang terhubung ke server Debian penyedia DNS, DHCP, dan Web HTTPS
### Output
Client di berbagai subnet memperoleh IP secara otomatis, mampu melakukan resolve nama domain (forward & reverse), dan mengakses situs HTTPS internal tanpa error sertifikat.

## 2027-03 | Keamanan dan Layanan Lanjutan
### Tingkat
Kabupaten
### Level
Menengah
### Tujuan
Menerapkan kontrol akses lalu lintas jaringan, penerjemahan alamat, redundansi gateway, serta pengamanan dan layanan tambahan pada server Linux.
### Linux
- Firewall host dengan nftables: filtering dan port forwarding
- SSH hardening, strategi backup, dan prosedur recovery
- File sharing Samba dan VPN server dengan OpenVPN
- Pengayaan sesuai kisi-kisi: Mail Server, LDAP, atau reverse proxy HAProxy
### Network
- Access Control List (ACL) standard dan extended
- Konfigurasi NAT statis, dinamis, dan PAT (NAT Overload)
- Redundansi default gateway dengan HSRP
- Koneksi antar situs menggunakan VPN site-to-site (GRE/IPsec)
### Praktik
- Penerapan aturan ACL & NAT pada router tepi serta firewall nftables + SSH hardening pada server Debian
### Output
Seluruh aturan keamanan jaringan dan firewall server berjalan sesuai kebijakan akses, layanan remote aman, dan konfigurasi terdokumentasi.

## 2027-04 | Integrasi Sistem dan Mock Competition
### Tingkat
Kabupaten
### Level
Lanjutan
### Tujuan
Melatih kemampuan merancang dan mengintegrasikan seluruh komponen Linux dan Network dari nol berdasarkan dokumen studi kasus lomba.
### Linux
- Integrasi menyeluruh layanan DNS, DHCP, Web HTTPS, firewall, dan file sharing
- Otomasi konfigurasi berulang dengan Bash script (pengayaan: Ansible)
- Latihan troubleshooting kerusakan server secara terstruktur dan berbatas waktu
### Network
- Membangun topologi lengkap dari dokumen requirement tanpa panduan langkah demi langkah
- Integrasi VLAN, OSPF, ACL, NAT, dan redundansi gateway
- Latihan troubleshooting konektivitas dan routing berbatas waktu
### Praktik
- Simulasi soal integrasi penuh (full-stack network + server) berdurasi 3–4 jam
### Output
Peserta mampu menyelesaikan proyek integrasi end-to-end sesuai requirement soal tanpa membuka tutorial eksternal.

## 2027-05 | Persiapan Akhir dan Simulasi Lomba
### Tingkat
Kabupaten
### Level
Lanjutan
### Tujuan
Memantapkan kecepatan kerja, akurasi verifikasi, dan strategi pengerjaan soal menjelang pelaksanaan LKS tingkat Kabupaten.
### Linux
- Review cepat struktur direktori konfigurasi inti (/etc/network, bind, nginx/apache, nftables)
- Simulasi akhir modul Linux Environment
- Evaluasi kesalahan umum dan checklist verifikasi cepat
### Network
- Review command verifikasi dan konfigurasi Cisco IOS penting
- Simulasi akhir modul Network Infrastructure
- Remedial khusus pada topik yang masih lambat atau rawan keliru
### Praktik
- Tryout final berstandar waktu lomba + audit hasil konfigurasi menggunakan checklist penilaian
### Output
Target akhir tahap Kabupaten: peserta siap berjuang meraih juara LKS ITNSA tingkat Kabupaten. Hasil dan jadwal lomba mengikuti penyelenggara.

## 2027-06 | Pengantar Troubleshooting dan DevOps
### Tingkat
Provinsi
### Level
Pemula
### Tujuan
Memulai persiapan tahap Provinsi setelah target tingkat Kabupaten tercapai. Tahap ini mengenalkan dua modul tambahan pada tingkat dasar.
### Troubleshooting
- Dasar alur identifikasi masalah, pengumpulan gejala, dan pemeriksaan berlapis pada sistem serta jaringan.
### DevOps
- Dasar kolaborasi pengembangan-operasi, version control, otomasi, dan alur CI/CD.
### Praktik
- Mengelompokkan gejala pada satu skenario gangguan sederhana menggunakan pendekatan baca-saja.
- Menggambar alur perubahan kode sampai proses build dan deployment.
### Output
Peserta memahami istilah dan alur kerja dasar pada modul Troubleshooting dan DevOps sebagai fondasi belajar tingkat Provinsi.
`}),ms=Object.assign({"../content/kompetensi.md":`<!-- Format: "- id | Kompetensi yang harus dikuasai peserta" -->

- debian | Instalasi dan konfigurasi dasar Debian Server
- linux | Linux CLI, user, permission, dan service
- ssh | Remote administration menggunakan SSH
- vlan | VLAN, trunk, dan inter-VLAN routing
- stp | STP dan EtherChannel
- routing | Static routing dan OSPF
- dns | DNS forward dan reverse lookup
- dhcp | DHCP Server dan DHCP relay
- web | Web Server dan HTTPS
- security | Firewall, ACL, dan NAT
- integration | Integrasi server dan jaringan
- mock | Menyelesaikan mock competition
`}),hs=Object.assign({"../content/devops/_modul.md":`---\r
title: DevOps\r
shortTitle: DevOps\r
difficulty: Pemula\r
summary: Pengantar kolaborasi pengembangan dan operasi melalui version control, otomasi, integrasi berkelanjutan, dan pengiriman perubahan yang dapat diverifikasi.\r
---\r
\r
- Pengantar prinsip dan alur kerja DevOps\r
`,"../content/devops/pengantar-prinsip-dan-alur-devops.md":`---\r
title: Pengantar Prinsip dan Alur DevOps\r
month: 2027-06\r
order: 1\r
difficulty: Pemula\r
duration: 40 menit\r
prerequisites: Memahami dasar sistem operasi, jaringan, dan tujuan version control\r
summary: Mengenal hubungan Dev dan Ops, version control, CI/CD, otomasi, Infrastructure as Code, serta praktik dasar keamanan perubahan.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta mampu:\r
\r
- Menjelaskan tujuan DevOps sebagai cara kerja kolaboratif, bukan satu produk tertentu.\r
- Menggambarkan alur perubahan dari version control hingga deployment dan pemantauan.\r
- Membedakan konsep CI, continuous delivery, dan continuous deployment.\r
- Mengenali manfaat otomasi, Infrastructure as Code, dan container pada tingkat pengantar.\r
\r
## Prasyarat\r
\r
- Memahami dasar administrasi sistem dan jaringan.\r
- Mengenal tujuan version control seperti Git, tanpa perlu mengelola pipeline produksi.\r
\r
## Penjelasan Konsep\r
\r
DevOps menyatukan praktik pengembangan perangkat lunak (Development) dan operasi sistem (Operations) agar perubahan dapat dirilis dengan kolaborasi, umpan balik, dan verifikasi yang lebih baik. DevOps bukan hanya penggunaan tools atau pembuatan pipeline; komunikasi tim, pengulangan proses, pengukuran, dan tanggung jawab terhadap layanan juga penting.\r
\r
Alur umum perubahan:\r
\r
1. Perubahan dibuat dan ditinjau menggunakan version control.\r
2. **Continuous Integration (CI)** menjalankan pemeriksaan otomatis seperti build dan test.\r
3. **Continuous Delivery** menyiapkan perubahan yang lolos pemeriksaan agar siap dirilis dengan persetujuan yang sesuai.\r
4. **Continuous Deployment** secara otomatis merilis perubahan yang lolos ke lingkungan tujuan.\r
5. Sistem dipantau; temuan operasional menjadi umpan balik untuk perubahan berikutnya.\r
\r
**Infrastructure as Code (IaC)** mendeskripsikan konfigurasi infrastruktur dalam bentuk yang dapat ditinjau dan diulang. **Container** mengemas aplikasi dan dependensinya agar lingkungan eksekusi lebih konsisten. Keduanya adalah konsep pendukung, bukan pengganti pemahaman sistem dan jaringan.\r
\r
> [!WARNING]\r
> Credential, private key, token, dan data sensitif tidak boleh dimasukkan ke repository atau log pipeline. Gunakan mekanisme secret yang disediakan platform dan batasi hak aksesnya.\r
\r
## Contoh Praktis\r
\r
Tim memperbarui situs dokumentasi internal. Perubahan disimpan di repository, ditinjau oleh rekan, lalu pemeriksaan otomatis membangun situs dan memeriksa tautan. Jika lolos, hasilnya dapat dipromosikan ke staging untuk diperiksa sebelum deployment yang disetujui.\r
\r
## Perintah dan Konfigurasi\r
\r
### Mengenal repository\r
\r
\`\`\`bash\r
git status\r
git log --oneline -5\r
\`\`\`\r
\r
Perintah tersebut membantu melihat status kerja dan riwayat commit. Pada tahap pengantar ini, tidak ada konfigurasi pipeline atau deployment produksi yang perlu dibuat.\r
\r
### Peta istilah\r
\r
| Istilah | Peran pada alur |\r
|---|---|\r
| Version control | Menyimpan perubahan, riwayat, dan konteks peninjauan |\r
| CI | Menjalankan build dan pemeriksaan otomatis atas perubahan |\r
| Artifact | Hasil build yang dapat diuji atau diteruskan ke tahap rilis |\r
| Staging | Lingkungan pra-produksi untuk verifikasi tambahan |\r
| Deployment | Merilis versi aplikasi atau konfigurasi ke lingkungan tujuan |\r
| Monitoring | Mengamati kesehatan layanan setelah perubahan dirilis |\r
| IaC | Mengelola deskripsi konfigurasi infrastruktur secara terstruktur |\r
| Container | Mengemas aplikasi beserta dependensi runtime-nya |\r
\r
## Output yang Diharapkan\r
\r
- Peserta dapat menggambar alur version control → CI → pemeriksaan → staging/approval → deployment → monitoring.\r
- Peserta dapat menjelaskan perbedaan CI, continuous delivery, dan continuous deployment.\r
- Peserta memahami bahwa perubahan otomatis tetap memerlukan pengujian, kontrol akses, dan rencana pemulihan.\r
- Tidak ada credential atau data sensitif yang disimpan di dalam repository.\r
\r
## Kesalahan Umum\r
\r
- **Menganggap DevOps hanya tools:** perubahan cara kerja dan umpan balik lintas tim adalah bagian pentingnya.\r
- **Menganggap CI sama dengan deployment:** CI memeriksa perubahan; deployment adalah proses merilisnya.\r
- **Mengirim langsung ke produksi tanpa verifikasi:** pemeriksaan dan persetujuan harus sesuai dengan dampak perubahan.\r
- **Menyimpan token di repository:** rahasia dapat tersebar melalui riwayat commit dan log.\r
- **Menganggap container otomatis aman:** image dan hak akses tetap perlu diperiksa dan dikelola.\r
\r
## Troubleshooting\r
\r
Jika alur otomatis gagal, pada tahap pengantar cukup identifikasi bagian yang gagal:\r
\r
1. Tentukan apakah kegagalan terjadi saat checkout, build, test, penyimpanan artifact, atau deployment.\r
2. Baca pesan error dan log yang relevan tanpa menyalin rahasia ke laporan.\r
3. Bandingkan perubahan terakhir dengan build yang diketahui berhasil.\r
4. Hindari mengulang deployment produksi sebelum dampak dan kondisi target dipastikan.\r
\r
## Latihan Praktik\r
\r
1. Gambar alur perubahan situs dokumentasi dari commit sampai monitoring setelah rilis.\r
2. Tandai tahap yang memerlukan pemeriksaan otomatis dan tahap yang memerlukan persetujuan manusia.\r
3. Buat daftar tiga risiko saat otomasi deployment dan cara menguranginya.\r
4. Jelaskan mengapa credential tidak boleh disimpan pada repository.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat menjelaskan tujuan kerja DevOps.\r
- [ ] Saya memahami urutan version control, CI, delivery/deployment, dan monitoring.\r
- [ ] Saya dapat membedakan CI, continuous delivery, dan continuous deployment.\r
- [ ] Saya memahami risiko credential dan kebutuhan verifikasi sebelum rilis.\r
`,"../content/linux/_modul.md":`---
title: Linux System Administration
shortTitle: Linux
difficulty: Pemula → Menengah
summary: Penguasaan instalasi Debian Server, manajemen sistem, layanan infrastruktur (DNS, DHCP, Web), keamanan firewall, serta backup dan recovery.
---

- Instalasi Debian Server di virtual machine
- Manajemen filesystem, direktori, dan perintah CLI dasar
- Manajemen user, group, dan permission/ownership
- Manajemen paket perangkat lunak dengan APT
- Manajemen proses dan layanan dengan systemd
- Konfigurasi IP statis, hostname, dan layanan SSH
- Manajemen storage, partisi, mount, RAID, dan LVM
- DNS Server (BIND9 forward & reverse zone)
- DHCP Server untuk distribusi alamat IP otomatis
- Web Server (Apache/Nginx), Virtual Host, dan HTTPS
- Firewall host dengan nftables
- Backup, recovery, dan hardening dasar server
`,"../content/linux/bind9-dns-server.md":`---
title: DNS Server dengan BIND9 (Forward dan Reverse Zone)
month: 2027-02
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: IP statis Debian, manajemen layanan systemd, dan pengalamatan IPv4
summary: Memasang BIND9 sebagai DNS server otoritatif dan caching, membuat forward zone dan reverse zone, record A, CNAME, MX, NS, PTR, serta menguji dengan dig dan nslookup.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja DNS dan fungsi tiap jenis record.
- Memasang dan mengonfigurasi BIND9 pada Debian.
- Membuat forward zone dan reverse zone untuk domain lab.
- Menguji resolusi nama dan alamat dengan \`dig\`, \`nslookup\`, dan \`host\`.

## Prasyarat

- Debian Server dengan IP statis \`192.168.10.10/26\` (hostname \`srv1\`).
- Memahami \`systemctl\` dan \`journalctl\`.

## Penjelasan Konsep

**DNS** (*Domain Name System*) menerjemahkan nama domain menjadi alamat IP (forward lookup) dan sebaliknya (reverse lookup). DNS memakai port **UDP/TCP 53**.

| Record | Fungsi | Contoh |
|---|---|---|
| \`SOA\` | Informasi otoritas zone | Serial, refresh, retry |
| \`NS\` | Name server zone | \`ns1.lks.local.\` |
| \`A\` | Nama ke IPv4 | \`www IN A 192.168.10.10\` |
| \`AAAA\` | Nama ke IPv6 | \`www IN AAAA 2001:db8::10\` |
| \`CNAME\` | Alias nama | \`web IN CNAME www\` |
| \`MX\` | Mail exchanger | \`IN MX 10 mail.lks.local.\` |
| \`PTR\` | IP ke nama (reverse) | \`10 IN PTR www.lks.local.\` |

Peran server BIND9:

| Peran | Keterangan |
|---|---|
| Authoritative | Menjawab untuk zone yang dikelolanya (\`lks.local\`) |
| Recursive/caching | Menjawab untuk domain lain lewat forwarder |

Lokasi file di Debian:

| File | Isi |
|---|---|
| \`/etc/bind/named.conf.options\` | Opsi global (forwarder, listen, allow-query) |
| \`/etc/bind/named.conf.local\` | Deklarasi zone buatan administrator |
| \`/etc/bind/db.*\` | File zone |

> [!NOTE]
> Reverse zone untuk jaringan \`192.168.10.0/26\` memakai nama \`10.168.192.in-addr.arpa\` (oktet dibalik, tanpa oktet host). Untuk subnet bukan /24, cukup bagi PTR per host di zone yang sama.

## Contoh Praktis

Domain lab \`lks.local\` dengan data berikut:

| Nama | Tipe | Nilai |
|---|---|---|
| \`ns1.lks.local\` | A | 192.168.10.10 |
| \`www.lks.local\` | A | 192.168.10.10 |
| \`web.lks.local\` | CNAME | www.lks.local |
| \`mail.lks.local\` | A | 192.168.10.11 |
| \`lks.local\` | MX 10 | mail.lks.local |
| \`r1.lks.local\` | A | 192.168.10.1 |

## Perintah dan Konfigurasi

### 1. Instalasi

\`\`\`bash
apt update
apt install -y bind9 bind9-utils dnsutils
systemctl enable --now bind9
systemctl status bind9 --no-pager
\`\`\`

### 2. Opsi global

Edit \`/etc/bind/named.conf.options\`:

\`\`\`text
options {
    directory "/var/cache/bind";
    listen-on { 127.0.0.1; 192.168.10.10; };
    allow-query { 192.168.10.0/24; localhost; };
    recursion yes;
    allow-recursion { 192.168.10.0/24; localhost; };
    forwarders { 8.8.8.8; };
    dnssec-validation no;
};
\`\`\`

### 3. Mendeklarasikan zone

Tambahkan di \`/etc/bind/named.conf.local\`:

\`\`\`text
zone "lks.local" {
    type master;
    file "/etc/bind/db.lks.local";
};

zone "10.168.192.in-addr.arpa" {
    type master;
    file "/etc/bind/db.192.168.10";
};
\`\`\`

### 4. File forward zone

\`\`\`bash
cp /etc/bind/db.local /etc/bind/db.lks.local
nano /etc/bind/db.lks.local
\`\`\`

Isi \`/etc/bind/db.lks.local\`:

\`\`\`text
$TTL    604800
@       IN      SOA     ns1.lks.local. admin.lks.local. (
                        2027020101      ; Serial
                        604800          ; Refresh
                        86400           ; Retry
                        2419200         ; Expire
                        604800 )        ; Negative Cache TTL
;
@       IN      NS      ns1.lks.local.
@       IN      MX  10  mail.lks.local.
ns1     IN      A       192.168.10.10
www     IN      A       192.168.10.10
mail    IN      A       192.168.10.11
r1      IN      A       192.168.10.1
web     IN      CNAME   www
\`\`\`

### 5. File reverse zone

\`\`\`bash
cp /etc/bind/db.127 /etc/bind/db.192.168.10
nano /etc/bind/db.192.168.10
\`\`\`

Isi \`/etc/bind/db.192.168.10\`:

\`\`\`text
$TTL    604800
@       IN      SOA     ns1.lks.local. admin.lks.local. (
                        2027020101      ; Serial
                        604800
                        86400
                        2419200
                        604800 )
;
@       IN      NS      ns1.lks.local.
10      IN      PTR     ns1.lks.local.
10      IN      PTR     www.lks.local.
11      IN      PTR     mail.lks.local.
1       IN      PTR     r1.lks.local.
\`\`\`

> [!IMPORTANT]
> Nama dalam file zone yang berupa FQDN harus diakhiri titik (\`ns1.lks.local.\`). Tanpa titik, BIND menambahkan nama zone sehingga hasilnya salah.

### 6. Validasi dan terapkan

\`\`\`bash
named-checkconf
named-checkzone lks.local /etc/bind/db.lks.local
named-checkzone 10.168.192.in-addr.arpa /etc/bind/db.192.168.10
systemctl restart bind9
rndc reload
\`\`\`

Naikkan nilai **Serial** setiap kali file zone diubah.

### 7. Mengarahkan resolver server dan client

Di server Debian, edit \`/etc/resolv.conf\`:

\`\`\`text
nameserver 192.168.10.10
search lks.local
\`\`\`

### 8. Pengujian

\`\`\`bash
dig @192.168.10.10 www.lks.local
dig @192.168.10.10 lks.local MX +short
dig @192.168.10.10 -x 192.168.10.10 +short
nslookup web.lks.local 192.168.10.10
host mail.lks.local 192.168.10.10
\`\`\`

Di Windows:

\`\`\`text
nslookup www.lks.local 192.168.10.10
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ dig @192.168.10.10 www.lks.local +short
192.168.10.10

$ dig @192.168.10.10 -x 192.168.10.10 +short
ns1.lks.local.
www.lks.local.

$ dig @192.168.10.10 web.lks.local +short
www.lks.local.
192.168.10.10
\`\`\`

Pada \`dig\` penuh, flag \`aa\` (*authoritative answer*) muncul untuk zone yang dikelola server sendiri.

## Kesalahan Umum

- **Lupa titik di akhir FQDN:** Nama menjadi \`ns1.lks.local.lks.local.\`.
- **Serial tidak dinaikkan:** Perubahan tidak dikenali oleh secondary server.
- **Reverse zone salah urutan oktet:** Zone tidak cocok sehingga PTR tidak ditemukan.
- **\`allow-query\` terlalu sempit:** Client ditolak (\`REFUSED\`).
- **Record \`A\` untuk NS tidak ada:** Zone tidak valid.
- **Port 53 diblokir firewall:** Client time-out.
- **Mengedit file tanpa \`named-checkzone\`:** Layanan gagal start karena kesalahan sintaks.

## Troubleshooting

Jika BIND9 gagal start atau tidak menjawab:

1. \`systemctl status bind9 --no-pager\` dan \`journalctl -xeu bind9\`.
2. \`named-checkconf\` dan \`named-checkzone\` untuk kesalahan sintaks.
3. \`ss -tulpn | grep :53\` untuk memastikan BIND mendengarkan di IP yang benar.
4. Cek permission file zone agar bisa dibaca user \`bind\`.
5. Uji dari server sendiri: \`dig @127.0.0.1 lks.local SOA\`.
6. Jika status \`SERVFAIL\`, baca log; jika \`NXDOMAIN\`, periksa nama dan titik; jika \`REFUSED\`, periksa \`allow-query\`.

## Latihan Praktik

1. Pasang BIND9 dan buat forward zone \`lks.local\` dengan record A, CNAME, dan MX.
2. Buat reverse zone untuk \`192.168.10.0\` dan buktikan PTR dengan \`dig -x\`.
3. Tambahkan host \`ftp.lks.local\` (192.168.10.12) dan alias \`files\` yang mengarah ke \`ftp\`. Naikkan serial dan uji.
4. Konfigurasikan forwarder dan buktikan server dapat me-resolve domain internet (bila ada akses).

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan fungsi record A, CNAME, MX, NS, dan PTR
- [ ] Saya dapat membuat forward dan reverse zone di BIND9
- [ ] Saya dapat memvalidasi file zone dengan named-checkzone
- [ ] Saya dapat menguji DNS dengan dig dan nslookup
`,"../content/linux/cli-filesystem-dan-apt.md":"---\ntitle: Perintah CLI, Filesystem, dan Manajemen Paket APT\nmonth: 2026-12\norder: 5\ndifficulty: Pemula\nduration: 45 menit\nprerequisites: Debian Server sudah terpasang dan dapat login melalui console atau SSH\nsummary: Menguasai navigasi filesystem Linux, operasi file dan direktori, pencarian, redirection, pipe, editor nano, serta instalasi dan pembaruan paket dengan APT.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Menjelaskan fungsi direktori penting pada hierarki filesystem Linux (FHS).\n- Membuat, menyalin, memindahkan, dan menghapus file serta direktori melalui CLI.\n- Mencari file dan teks, serta menggabungkan perintah dengan pipe dan redirection.\n- Mengelola paket dengan `apt` dan mengatur sumber repositori.\n\n## Prasyarat\n\n- Debian Server sudah terpasang (materi Instalasi Debian).\n- Dapat login sebagai user biasa dan berpindah ke `root` dengan `su -` atau `sudo`.\n\n## Penjelasan Konsep\n\nLinux memakai satu pohon direktori yang berawal dari `/` (root). Tidak ada drive `C:` atau `D:`; semua perangkat dan partisi di-*mount* ke dalam pohon ini.\n\n| Direktori | Isi |\n|---|---|\n| `/etc` | File konfigurasi sistem dan layanan |\n| `/home` | Direktori pribadi user |\n| `/root` | Direktori pribadi user `root` |\n| `/var` | Data yang berubah: log (`/var/log`), web (`/var/www`), cache |\n| `/usr` | Program dan pustaka |\n| `/bin`, `/sbin` | Perintah dasar sistem |\n| `/tmp` | File sementara |\n| `/mnt`, `/media` | Titik mount disk tambahan |\n| `/dev` | File perangkat (disk, terminal) |\n| `/proc` | Informasi proses dan kernel |\n\nPath **absolut** diawali `/` (contoh `/etc/network/interfaces`), sedangkan path **relatif** dihitung dari direktori aktif (contoh `../log`).\n\n**APT** (*Advanced Package Tool*) adalah pengelola paket Debian. Paket diambil dari repositori yang didaftarkan pada `/etc/apt/sources.list` dan `/etc/apt/sources.list.d/`.\n\n## Contoh Praktis\n\nPada soal lomba, Anda sering diminta menyiapkan struktur direktori kerja, mengedit file konfigurasi, mencari baris tertentu pada log, dan memasang paket layanan. Contoh: membuat folder `/opt/lks/backup`, menyalin `/etc/hosts` ke dalamnya, lalu memasang `curl` dan `tree`.\n\n## Perintah dan Konfigurasi\n\n### 1. Navigasi dan operasi file\n\n| Perintah | Fungsi | Contoh |\n|---|---|---|\n| `pwd` | Direktori aktif | `pwd` |\n| `ls -lah` | Daftar file lengkap | `ls -lah /etc` |\n| `cd` | Pindah direktori | `cd /var/log`, `cd ~`, `cd -` |\n| `mkdir -p` | Buat direktori bertingkat | `mkdir -p /opt/lks/backup` |\n| `touch` | Buat file kosong | `touch catatan.txt` |\n| `cp -a` | Salin (mempertahankan atribut) | `cp -a /etc/hosts /opt/lks/backup/` |\n| `mv` | Pindah atau ganti nama | `mv catatan.txt catatan-lama.txt` |\n| `rm -r` | Hapus (hati-hati) | `rm -r /opt/lks/tmp` |\n| `cat`, `less` | Tampilkan isi file | `less /var/log/syslog` |\n| `head`, `tail -n` | Awal dan akhir file | `tail -n 20 /var/log/auth.log` |\n\n> [!WARNING]\n> `rm -rf` tidak meminta konfirmasi dan tidak ada tempat sampah. Periksa path dengan `ls` sebelum menghapus, terutama saat bekerja sebagai `root`.\n\n### 2. Mencari file dan teks\n\n```bash\nfind /etc -name \"*.conf\" -type f\nfind /var/log -mtime -1\ngrep -rn \"PermitRootLogin\" /etc/ssh/\ngrep -v '^#' /etc/ssh/sshd_config | grep -v '^$'\n```\n\nPerintah terakhir menampilkan konfigurasi aktif tanpa komentar dan baris kosong, berguna untuk membaca file konfigurasi dengan cepat.\n\n### 3. Pipe dan redirection\n\n```bash\nip -br address > /root/ip-awal.txt\necho \"catatan tambahan\" >> /root/ip-awal.txt\nss -tulpn | grep LISTEN\ndpkg -l | wc -l\n```\n\n- `>` menimpa file, `>>` menambah di akhir.\n- `|` meneruskan keluaran satu perintah menjadi masukan perintah berikutnya.\n- `2>/dev/null` membuang pesan error.\n\n### 4. Mengedit file dengan nano\n\n```bash\nnano /etc/hosts\n```\n\nPintasan: `Ctrl+O` simpan, `Enter` konfirmasi, `Ctrl+X` keluar, `Ctrl+W` cari.\n\n### 5. Manajemen paket dengan APT\n\n```bash\napt update\napt upgrade -y\napt install -y curl tree vim\napt search nginx\napt show nginx\napt remove nginx\napt purge nginx\napt autoremove\ndpkg -l | grep openssh\ndpkg -L openssh-server\n```\n\n| Perintah | Fungsi |\n|---|---|\n| `apt update` | Menyegarkan daftar paket dari repositori |\n| `apt upgrade` | Memperbarui paket terpasang |\n| `apt remove` | Menghapus paket, konfigurasi dipertahankan |\n| `apt purge` | Menghapus paket beserta konfigurasi |\n\n### 6. Repositori APT\n\nPeriksa isi sumber paket:\n\n```bash\ncat /etc/apt/sources.list\n```\n\nContoh isi untuk Debian 12 (bookworm):\n\n```text\ndeb http://deb.debian.org/debian bookworm main contrib non-free-firmware\ndeb http://deb.debian.org/debian bookworm-updates main contrib non-free-firmware\ndeb http://security.debian.org/debian-security bookworm-security main contrib non-free-firmware\n```\n\nJika instalasi memakai ISO DVD, baris `deb cdrom:` dapat menghalangi `apt update` ketika media tidak terpasang. Beri tanda `#` di depan baris tersebut bila server memakai repositori jaringan.\n\n> [!TIP]\n> Pada soal lomba tanpa internet, repositori lokal atau ISO DVD biasanya disediakan. Baca keterangan soal sebelum mengubah `sources.list`.\n\n## Output yang Diharapkan\n\n```text\n$ tree -L 2 /opt/lks\n/opt/lks\nâ””â”€â”€ backup\n    â””â”€â”€ hosts\n\n2 directories, 1 file\n```\n\n```text\n$ dpkg -l | grep -E 'curl|tree'\nii  curl   7.88.1-10+deb12u5  amd64  command line tool for transferring data with URL syntax\nii  tree   2.1.0-1            amd64  displays directory tree, in color\n```\n\n## Kesalahan Umum\n\n- **Lupa `apt update` sebelum `apt install`:** Paket tidak ditemukan atau versi lama.\n- **Menjalankan `apt` tanpa hak root:** Muncul `Permission denied`. Gunakan `sudo` atau login sebagai `root`.\n- **Salah memakai `>` dan `>>`:** File konfigurasi tertimpa tanpa disadari.\n- **Spasi pada path:** `cd /opt/lks backup` dibaca sebagai dua argumen. Gunakan tanda kutip.\n- **Entri `deb cdrom:` masih aktif:** `apt update` gagal karena media tidak ditemukan.\n\n## Troubleshooting\n\nJika `apt install` gagal:\n\n1. Cek konektivitas dan DNS: `ping -c 2 deb.debian.org`.\n2. Cek `/etc/apt/sources.list` untuk salah ketik atau baris `cdrom`.\n3. Jalankan `apt update` dan baca pesan error pertama.\n4. Jika terkunci (`Could not get lock`), tunggu proses `apt` lain selesai: `ps aux | grep apt`.\n\n## Latihan Praktik\n\n1. Buat struktur `/opt/lks/{backup,log,script}` dengan satu perintah.\n2. Salin `/etc/ssh/sshd_config` ke `/opt/lks/backup/`, lalu tampilkan hanya baris konfigurasi aktif (tanpa komentar).\n3. Pasang paket `tree` dan `curl`, buktikan lewat `dpkg -l`, lalu hapus `tree` dengan `purge`.\n4. Simpan daftar port yang listen ke `/opt/lks/log/port.txt`.\n\n## Checklist Pengetahuan\n\n- [ ] Saya hafal fungsi direktori penting (`/etc`, `/var`, `/home`, `/dev`)\n- [ ] Saya dapat membuat, menyalin, memindahkan, dan menghapus file dengan aman\n- [ ] Saya dapat mencari teks dengan `grep` dan menggabungkan perintah dengan pipe\n- [ ] Saya dapat memasang, memperbarui, dan menghapus paket dengan `apt`\n","../content/linux/cron-dan-bash-scripting.md":`---
title: Penjadwalan Cron dan Dasar Bash Scripting
month: 2027-01
order: 4
difficulty: Menengah
duration: 55 menit
prerequisites: Perintah CLI dasar, permission Linux, manajemen storage dan mount
summary: Menulis skrip Bash (variabel, kondisi, perulangan, fungsi), membuat skrip backup sederhana, dan menjadwalkannya dengan cron serta timer systemd.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menulis skrip Bash dengan variabel, argumen, kondisi, perulangan, dan fungsi.
- Membuat skrip backup yang memberi nama file berdasarkan tanggal dan menghapus backup lama.
- Menjadwalkan skrip dengan \`crontab\` dan memahami format lima kolom waktu.
- Memverifikasi hasil eksekusi terjadwal lewat log.

## Prasyarat

- Materi User, Group, dan Permission serta Storage dan fstab.
- Direktori \`/data\` sudah ter-mount (dari materi sebelumnya) untuk contoh backup.

## Penjelasan Konsep

**Bash script** adalah file teks berisi perintah shell yang dijalankan berurutan. Baris pertama \`#!/bin/bash\` (*shebang*) menentukan interpreter, dan file harus executable (\`chmod +x\`).

**Cron** adalah penjadwal tugas berulang. Setiap baris crontab memiliki lima kolom waktu lalu perintah:

\`\`\`text
menit  jam  tanggal  bulan  hari-minggu  perintah
0-59   0-23  1-31    1-12   0-7
\`\`\`

| Ekspresi | Arti |
|---|---|
| \`*/5 * * * *\` | Setiap 5 menit |
| \`0 2 * * *\` | Setiap hari pukul 02:00 |
| \`30 1 * * 0\` | Setiap Minggu pukul 01:30 |
| \`0 8 1 * *\` | Tanggal 1 tiap bulan pukul 08:00 |
| \`@reboot\` | Sekali saat boot |

Lokasi konfigurasi cron:

| Lokasi | Keterangan |
|---|---|
| \`crontab -e\` | Crontab milik user aktif |
| \`/etc/crontab\` | Crontab sistem (ada kolom user) |
| \`/etc/cron.d/\` | File cron tambahan dari paket atau admin |
| \`/etc/cron.daily/\` dan sejenisnya | Skrip harian, mingguan, bulanan |

## Contoh Praktis

Server \`srv1\` harus membackup \`/etc\` dan \`/var/www\` ke \`/data/backup\` setiap hari pukul 02:00, dengan nama file memuat tanggal, dan menyimpan hanya 7 hari terakhir. Hasil dicatat di \`/var/log/backup.log\`.

## Perintah dan Konfigurasi

### 1. Dasar Bash

\`\`\`bash
#!/bin/bash
NAMA="peserta"
echo "Halo $NAMA"
echo "Tanggal: $(date +%F)"
echo "Argumen pertama: $1, jumlah argumen: $#"
\`\`\`

| Elemen | Contoh | Fungsi |
|---|---|---|
| Variabel | \`X=5\`, \`echo "$X"\` | Menyimpan nilai (tanpa spasi di sekitar \`=\`) |
| Substitusi perintah | \`$(date +%F)\` | Memakai keluaran perintah |
| Argumen | \`$1\`, \`$2\`, \`$#\`, \`$@\` | Parameter yang diberikan saat menjalankan |
| Kode keluar | \`$?\` | 0 berarti sukses |

### 2. Kondisi, perulangan, dan fungsi

\`\`\`bash
#!/bin/bash
if [ -d /data ]; then
  echo "Direktori /data ada"
elif [ -f /data ]; then
  echo "/data adalah file"
else
  echo "Tidak ditemukan"
fi

for svc in ssh cron; do
  if systemctl is-active --quiet "$svc"; then
    echo "$svc aktif"
  else
    echo "$svc TIDAK aktif"
  fi
done

cek_disk() {
  df -h / | tail -n 1
}
cek_disk
\`\`\`

| Uji | Arti |
|---|---|
| \`-f file\` | File biasa ada |
| \`-d dir\` | Direktori ada |
| \`-z "$X"\` | String kosong |
| \`$A -eq $B\` | Angka sama |
| \`"$A" = "$B"\` | String sama |

> [!TIP]
> Selalu beri tanda kutip pada variabel (\`"$X"\`) agar spasi atau nilai kosong tidak merusak perintah.

### 3. Skrip backup

Buat \`/usr/local/bin/backup.sh\`:

\`\`\`bash
#!/bin/bash
set -u
TUJUAN="/data/backup"
TANGGAL="$(date +%F)"
BERKAS="$TUJUAN/backup-$TANGGAL.tar.gz"
LOG="/var/log/backup.log"

mkdir -p "$TUJUAN"

if tar -czf "$BERKAS" /etc /var/www 2>/dev/null; then
  echo "$(date '+%F %T') OK $BERKAS" >> "$LOG"
else
  echo "$(date '+%F %T') GAGAL membuat $BERKAS" >> "$LOG"
  exit 1
fi

find "$TUJUAN" -name 'backup-*.tar.gz' -mtime +7 -delete
\`\`\`

Buat executable dan uji manual:

\`\`\`bash
chmod +x /usr/local/bin/backup.sh
/usr/local/bin/backup.sh
echo $?
ls -lh /data/backup
tail -n 3 /var/log/backup.log
\`\`\`

### 4. Menjadwalkan dengan cron

\`\`\`bash
crontab -e
crontab -l
\`\`\`

Isi crontab root:

\`\`\`text
0 2 * * * /usr/local/bin/backup.sh
*/10 * * * * /usr/bin/date >> /tmp/uji-cron.log
\`\`\`

Pakai **path absolut** untuk perintah, karena cron memiliki \`PATH\` yang terbatas.

Untuk menjalankan skrip tiap jam tanpa mengedit crontab, salin ke \`/etc/cron.hourly/\` (tanpa ekstensi \`.sh\`, executable).

Pantau eksekusi cron:

\`\`\`bash
systemctl status cron --no-pager
journalctl -u cron -n 20 --no-pager
grep CRON /var/log/syslog | tail
\`\`\`

### 5. Alternatif: timer systemd

File \`/etc/systemd/system/backup.service\`:

\`\`\`text
[Unit]
Description=Backup harian

[Service]
Type=oneshot
ExecStart=/usr/local/bin/backup.sh
\`\`\`

File \`/etc/systemd/system/backup.timer\`:

\`\`\`text
[Unit]
Description=Jadwal backup harian

[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true

[Install]
WantedBy=timers.target
\`\`\`

Aktifkan:

\`\`\`bash
systemctl daemon-reload
systemctl enable --now backup.timer
systemctl list-timers --no-pager
\`\`\`

### 6. Menjalankan tugas sekali (at)

\`\`\`bash
apt install -y at
echo "/usr/local/bin/backup.sh" | at now + 5 minutes
atq
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ ls -lh /data/backup
-rw-r--r-- 1 root root 2.1M Jan  5 02:00 backup-2027-01-05.tar.gz

$ tail -n 2 /var/log/backup.log
2027-01-05 02:00:03 OK /data/backup/backup-2027-01-05.tar.gz
\`\`\`

\`\`\`text
$ crontab -l
0 2 * * * /usr/local/bin/backup.sh
\`\`\`

## Kesalahan Umum

- **Skrip tidak executable atau tanpa shebang:** Cron gagal dengan \`Permission denied\` atau salah interpreter.
- **Memakai perintah tanpa path absolut di cron:** Perintah tidak ditemukan karena \`PATH\` cron minim.
- **Spasi di sekitar \`=\` pada variabel:** \`X = 5\` dianggap perintah \`X\`.
- **Karakter \`%\` di crontab tanpa escape:** \`%\` berarti baris baru, tulis \`\\%\`.
- **Lupa baris baru di akhir crontab:** Baris terakhir tidak dijalankan.
- **Tidak menguji skrip manual lebih dulu:** Kesalahan baru terlihat besok pagi.
- **Waktu server salah:** Cek \`timedatectl\`.

## Troubleshooting

Jika tugas cron tidak berjalan:

1. \`systemctl status cron\` harus \`active (running)\`.
2. \`crontab -l\` untuk memastikan entri tersimpan pada user yang benar.
3. Jalankan skrip manual dengan \`bash -x /usr/local/bin/backup.sh\` untuk melihat langkahnya.
4. Cek \`journalctl -u cron\` atau \`/var/log/syslog\` untuk jejak eksekusi.
5. Arahkan keluaran ke file log: \`... >> /var/log/tugas.log 2>&1\`.
6. Periksa \`timedatectl\` agar zona waktu sesuai (misalnya \`Asia/Jakarta\`).

## Latihan Praktik

1. Buat skrip yang menampilkan status layanan \`ssh\`, \`cron\`, dan \`nginx\` (aktif atau tidak) memakai perulangan \`for\`.
2. Buat skrip backup \`/etc\` ke \`/data/backup\` dengan nama berisi tanggal, lalu hapus file yang lebih tua dari 7 hari.
3. Jadwalkan skrip tersebut pukul 02:00 setiap hari dan buktikan dengan log. Untuk pengujian, ubah sementara jadwal menjadi tiap 2 menit.
4. Ubah penjadwalan nomor 3 menjadi timer systemd dan tampilkan dengan \`systemctl list-timers\`.

## Checklist Pengetahuan

- [ ] Saya dapat menulis skrip Bash dengan kondisi, perulangan, dan fungsi
- [ ] Saya dapat membaca dan menulis ekspresi waktu cron lima kolom
- [ ] Saya dapat membuat skrip backup dengan rotasi sederhana
- [ ] Saya dapat memverifikasi eksekusi terjadwal lewat log
`,"../content/linux/dhcp-server.md":`---
title: DHCP Server di Debian (ISC DHCP dan Pengenalan Kea)
month: 2027-02
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: IP statis Debian, DNS BIND9, dan pengalamatan IPv4 serta subnetting
summary: Memasang ISC DHCP Server, membuat scope per subnet, reservasi IP berdasarkan MAC, opsi gateway dan DNS, serta menguji lease dari client dan memahami DHCP relay.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan proses DHCP (DORA) dan opsi yang dibagikan ke client.
- Memasang dan mengonfigurasi \`isc-dhcp-server\` untuk satu atau beberapa subnet.
- Membuat reservasi IP (host statis) berdasarkan MAC address.
- Memverifikasi lease di server dan client, serta memahami kebutuhan DHCP relay.

## Prasyarat

- Server Debian \`srv1\` dengan IP statis \`192.168.10.10/26\`.
- Materi DNS BIND9 (domain \`lks.local\` sudah berjalan).
- Client (Debian atau Windows) pada segmen jaringan yang sama.

## Penjelasan Konsep

**DHCP** (*Dynamic Host Configuration Protocol*) membagikan IP, mask, gateway, dan DNS secara otomatis. Server memakai **UDP 67**, client memakai **UDP 68**.

Proses **DORA**:

| Tahap | Pesan | Arah | Keterangan |
|---|---|---|---|
| D | Discover | Client ke broadcast | Mencari server DHCP |
| O | Offer | Server ke client | Menawarkan IP |
| R | Request | Client ke server | Meminta IP yang ditawarkan |
| A | Acknowledge | Server ke client | Konfirmasi dan lama sewa (lease) |

Karena Discover berupa broadcast, DHCP server hanya melayani subnet tempat interface-nya berada, kecuali ada **DHCP relay** pada router (\`ip helper-address\`) yang meneruskan permintaan ke server di subnet lain.

Perangkat lunak yang dikenal:

| Paket | Keterangan |
|---|---|
| \`isc-dhcp-server\` | Klasik, konfigurasi sederhana di \`dhcpd.conf\` |
| \`kea-dhcp4-server\` | Penerus ISC DHCP, konfigurasi JSON |

Isi modul ini memakai \`isc-dhcp-server\` agar ringkas. Pada Kea, konsep yang sama (subnet, pool, opsi, reservasi) ditulis dalam JSON di \`/etc/kea/kea-dhcp4.conf\`.

## Contoh Praktis

Server \`srv1\` melayani subnet \`192.168.10.0/26\` pada interface \`ens33\`:

| Parameter | Nilai |
|---|---|
| Subnet | 192.168.10.0/26 |
| Pool | 192.168.10.30 sampai 192.168.10.60 |
| Gateway | 192.168.10.1 |
| DNS | 192.168.10.10 |
| Domain | lks.local |
| Lease | 1 jam (3600 detik) |
| Reservasi | \`pc-guru\` dengan MAC \`00:0c:29:aa:bb:cc\` mendapat 192.168.10.20 |

## Perintah dan Konfigurasi

### 1. Instalasi

\`\`\`bash
apt update
apt install -y isc-dhcp-server
\`\`\`

Pada instalasi pertama, layanan dapat gagal start karena belum dikonfigurasi. Hal ini normal.

### 2. Menentukan interface

Edit \`/etc/default/isc-dhcp-server\`:

\`\`\`text
INTERFACESv4="ens33"
INTERFACESv6=""
\`\`\`

### 3. Konfigurasi scope

Edit \`/etc/dhcp/dhcpd.conf\`:

\`\`\`text
default-lease-time 3600;
max-lease-time 7200;
authoritative;

option domain-name "lks.local";
option domain-name-servers 192.168.10.10;

subnet 192.168.10.0 netmask 255.255.255.192 {
    range 192.168.10.30 192.168.10.60;
    option routers 192.168.10.1;
    option subnet-mask 255.255.255.192;
    option broadcast-address 192.168.10.63;
}

host pc-guru {
    hardware ethernet 00:0c:29:aa:bb:cc;
    fixed-address 192.168.10.20;
}
\`\`\`

> [!IMPORTANT]
> Alamat reservasi (\`192.168.10.20\`) sebaiknya berada **di luar** pool dinamis agar tidak bentrok. Setiap pernyataan di \`dhcpd.conf\` harus diakhiri titik koma.

### 4. Subnet tambahan untuk relay (opsional)

Untuk melayani subnet lain lewat DHCP relay, deklarasikan subnet tersebut meskipun server tidak memiliki interface di sana:

\`\`\`text
subnet 192.168.10.64 netmask 255.255.255.192 {
    range 192.168.10.90 192.168.10.120;
    option routers 192.168.10.65;
    option domain-name-servers 192.168.10.10;
}
\`\`\`

Router pada subnet tersebut perlu \`ip helper-address 192.168.10.10\` (dibahas pada materi Network Februari).

### 5. Validasi dan jalankan

\`\`\`bash
dhcpd -t -cf /etc/dhcp/dhcpd.conf
systemctl restart isc-dhcp-server
systemctl enable isc-dhcp-server
systemctl status isc-dhcp-server --no-pager
ss -ulpn | grep :67
\`\`\`

### 6. Pengujian di client

Client Debian (interface memakai DHCP):

\`\`\`bash
dhclient -v ens33
ip -br address
ip route
cat /etc/resolv.conf
\`\`\`

Client Windows:

\`\`\`text
ipconfig /release
ipconfig /renew
ipconfig /all
\`\`\`

### 7. Memantau lease di server

\`\`\`bash
cat /var/lib/dhcp/dhcpd.leases
journalctl -u isc-dhcp-server -n 30 --no-pager
dhcp-lease-list
\`\`\`

Bila \`dhcp-lease-list\` belum tersedia, baca langsung file \`dhcpd.leases\`.

## Output yang Diharapkan

\`\`\`text
$ dhclient -v ens33
DHCPDISCOVER on ens33 to 255.255.255.255 port 67
DHCPOFFER of 192.168.10.30 from 192.168.10.10
DHCPREQUEST for 192.168.10.30 on ens33 to 255.255.255.255 port 67
DHCPACK of 192.168.10.30 from 192.168.10.10
bound to 192.168.10.30 -- renewal in 1700 seconds.
\`\`\`

\`\`\`text
$ ip -br address
ens33            UP             192.168.10.30/26
\`\`\`

Log server menampilkan urutan \`DHCPDISCOVER\`, \`DHCPOFFER\`, \`DHCPREQUEST\`, dan \`DHCPACK\` untuk MAC client.

## Kesalahan Umum

- **Interface salah di \`/etc/default/isc-dhcp-server\`:** Server tidak mendengarkan di jaringan lab.
- **Subnet pada \`dhcpd.conf\` tidak cocok dengan IP interface server:** Muncul \`No subnet declaration for ens33\`.
- **Lupa titik koma:** Layanan gagal start.
- **Pool bentrok dengan IP statis atau reservasi:** Konflik alamat.
- **DHCP bawaan lain masih aktif (misalnya VMware VMnet):** Client menerima IP dari server yang salah.
- **Salah broadcast atau mask untuk subnet /26:** Client tidak dapat berkomunikasi dengan benar.
- **Relay tidak dikonfigurasi:** Client di subnet lain tidak pernah mendapat IP.

## Troubleshooting

Jika client tidak mendapat IP:

1. \`systemctl status isc-dhcp-server\` dan \`journalctl -u isc-dhcp-server\` untuk pesan kesalahan.
2. \`dhcpd -t -cf /etc/dhcp/dhcpd.conf\` untuk memeriksa sintaks.
3. Pastikan server dan client berada pada segmen atau VLAN yang sama, atau relay aktif.
4. \`ss -ulpn | grep :67\` untuk memastikan server mendengarkan.
5. Pantau permintaan masuk dengan \`tcpdump -ni ens33 port 67 or port 68\` (pasang \`tcpdump\` bila perlu).
6. Cek firewall server yang mungkin memblokir UDP 67.
7. Pastikan tidak ada DHCP server lain pada segmen yang sama.

## Latihan Praktik

1. Pasang DHCP server untuk subnet \`192.168.10.0/26\` dengan pool \`.30\` sampai \`.60\`, gateway, dan DNS.
2. Buat reservasi berdasarkan MAC untuk satu client dan buktikan client tersebut selalu menerima IP yang sama.
3. Ubah lease time menjadi 10 menit, lalu amati perpanjangan lease di log.
4. Tambahkan deklarasi subnet kedua untuk simulasi relay dan jelaskan apa yang harus dikonfigurasi di router.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan proses DORA dan port yang dipakai
- [ ] Saya dapat membuat scope DHCP dengan gateway dan DNS
- [ ] Saya dapat membuat reservasi IP berdasarkan MAC
- [ ] Saya dapat memverifikasi lease di server dan client
`,"../content/linux/firewall-nftables.md":`---
title: Firewall Host dengan nftables (Filtering, NAT, dan Port Forwarding)
month: 2027-03
order: 1
difficulty: Menengah
duration: 60 menit
prerequisites: Layanan SSH, DNS, dan Web sudah berjalan; pemahaman port dan protokol TCP/UDP
summary: Membuat aturan firewall dengan nftables (tabel, chain, rule), kebijakan default drop, mengizinkan layanan yang dibutuhkan, port forwarding dengan DNAT, masquerade, serta menyimpan aturan secara permanen.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan struktur nftables: table, chain, rule, dan hook.
- Membuat firewall dengan kebijakan default drop yang tetap mengizinkan SSH, DNS, web, dan koneksi established.
- Mengonfigurasi port forwarding (DNAT) dan masquerade (SNAT) pada server Debian.
- Menyimpan aturan agar aktif setelah reboot dan mengujinya.

## Prasyarat

- Server Debian \`srv1\` dengan layanan SSH, DNS, dan Web yang sudah berjalan.
- Akses konsol VM (bukan hanya SSH), karena kesalahan aturan dapat memutus sesi SSH.
- Snapshot VM sudah diambil.

## Penjelasan Konsep

**nftables** adalah pengganti \`iptables\` pada Debian modern. Struktur utamanya:

| Komponen | Fungsi |
|---|---|
| Table | Wadah chain, berdasarkan family (\`inet\` untuk IPv4 dan IPv6, \`ip\`, \`ip6\`) |
| Chain | Daftar rule; chain *base* terpasang pada hook |
| Rule | Kondisi dan aksi (\`accept\`, \`drop\`, \`reject\`, \`dnat\`, \`masquerade\`) |

Hook penting:

| Hook | Lalu lintas |
|---|---|
| \`input\` | Masuk ke server itu sendiri |
| \`output\` | Keluar dari server itu sendiri |
| \`forward\` | Diteruskan melewati server (routing) |
| \`prerouting\` | Sebelum keputusan routing (dipakai DNAT) |
| \`postrouting\` | Setelah routing (dipakai SNAT dan masquerade) |

Aturan dievaluasi berurutan dari atas. Paket yang cocok dengan rule \`accept\` atau \`drop\` langsung diputuskan; bila tidak ada yang cocok, berlaku **policy** chain.

Koneksi dilacak oleh **conntrack**: \`ct state established,related accept\` mengizinkan balasan dari koneksi yang sah, sehingga rule cukup dibuat untuk arah awal koneksi.

> [!WARNING]
> Kebijakan \`policy drop\` pada chain \`input\` tanpa rule SSH akan langsung memutus sesi SSH Anda. Selalu kerjakan dari konsol VM dan tambahkan rule SSH sebelum memuat aturan.

## Contoh Praktis

Server \`srv1\` (\`192.168.10.10/26\`) harus:

- Menerima SSH (22) hanya dari subnet \`192.168.10.0/24\`.
- Menerima DNS (53 UDP dan TCP), HTTP (80), dan HTTPS (443) dari mana saja.
- Menerima ping.
- Menolak semua lalu lintas masuk lainnya.
- Meneruskan port \`8080\` ke web server internal \`192.168.20.10:80\` (skenario forwarding).

## Perintah dan Konfigurasi

### 1. Memasang dan mengaktifkan

\`\`\`bash
apt update
apt install -y nftables
systemctl enable --now nftables
nft --version
nft list ruleset
\`\`\`

### 2. Konfigurasi dasar

Edit \`/etc/nftables.conf\`:

\`\`\`text
#!/usr/sbin/nft -f

flush ruleset

table inet filter {
    chain input {
        type filter hook input priority 0; policy drop;

        iif lo accept
        ct state established,related accept
        ct state invalid drop

        ip protocol icmp accept
        ip6 nexthdr icmpv6 accept

        ip saddr 192.168.10.0/24 tcp dport 22 accept
        tcp dport { 80, 443 } accept
        udp dport 53 accept
        tcp dport 53 accept
    }

    chain forward {
        type filter hook forward priority 0; policy drop;
        ct state established,related accept
    }

    chain output {
        type filter hook output priority 0; policy accept;
    }
}
\`\`\`

Validasi sintaks sebelum diterapkan:

\`\`\`bash
nft -c -f /etc/nftables.conf
systemctl restart nftables
nft list ruleset
\`\`\`

> [!TIP]
> Opsi \`-c\` hanya memeriksa sintaks tanpa menerapkan aturan. Biasakan menjalankannya sebelum \`restart\`.

### 3. Port forwarding (DNAT)

Aktifkan IP forwarding terlebih dahulu:

\`\`\`bash
sysctl -w net.ipv4.ip_forward=1
echo "net.ipv4.ip_forward=1" > /etc/sysctl.d/99-forward.conf
sysctl --system
\`\`\`

Tambahkan table NAT ke \`/etc/nftables.conf\` (setelah table \`filter\`):

\`\`\`text
table ip nat {
    chain prerouting {
        type nat hook prerouting priority -100;
        tcp dport 8080 dnat to 192.168.20.10:80
    }
    chain postrouting {
        type nat hook postrouting priority 100;
        oifname "ens36" masquerade
    }
}
\`\`\`

Izinkan hasil DNAT melewati chain \`forward\` dengan menambah rule pada chain \`forward\` table \`filter\`:

\`\`\`text
        ip daddr 192.168.20.10 tcp dport 80 ct status dnat accept
\`\`\`

Ganti \`ens36\` dengan nama interface keluar sesuai \`ip -br link\`.

### 4. Perintah manajemen aturan

\`\`\`bash
nft list ruleset
nft list table inet filter
nft -a list chain inet filter input
nft add rule inet filter input tcp dport 8443 accept
nft delete rule inet filter input handle 12
nft flush chain inet filter input
\`\`\`

Perubahan lewat \`nft add\` bersifat sementara. Agar permanen, tulis ke \`/etc/nftables.conf\` atau simpan dengan:

\`\`\`bash
nft list ruleset > /etc/nftables.conf
\`\`\`

Tambahkan baris \`#!/usr/sbin/nft -f\` dan \`flush ruleset\` di awal file bila hilang.

### 5. Pengujian

Dari client:

\`\`\`bash
ping -c 2 192.168.10.10
ssh peserta@192.168.10.10
curl -I http://192.168.10.10
nc -zv 192.168.10.10 3306
dig @192.168.10.10 www.lks.local +short
\`\`\`

Dari server:

\`\`\`bash
ss -tulpn
nft list ruleset | grep -n counter
journalctl -k | grep -i nft
\`\`\`

Untuk melihat paket yang ditolak, tambahkan rule log sebelum drop:

\`\`\`text
        limit rate 5/minute log prefix "NFT-DROP: "
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ nft list ruleset
table inet filter {
    chain input {
        type filter hook input priority filter; policy drop;
        iif "lo" accept
        ct state established,related accept
        ct state invalid drop
        ...
    }
}
\`\`\`

\`\`\`text
$ nc -zv 192.168.10.10 3306
nc: connect to 192.168.10.10 port 3306 (tcp) timed out: Operation now in progress
\`\`\`

Port 22, 53, 80, dan 443 terhubung; port lain (misalnya 3306) ditolak atau time-out. \`curl http://IP-gateway:8080\` mencapai web server \`192.168.20.10\` setelah DNAT berjalan.

## Kesalahan Umum

- **Policy drop tanpa rule SSH:** Sesi SSH langsung terputus.
- **Lupa \`ct state established,related accept\`:** Balasan koneksi ikut diblokir.
- **Lupa \`iif lo accept\`:** Layanan lokal yang saling terhubung lewat loopback gagal.
- **Mengaktifkan DNAT tanpa \`ip_forward\`:** Paket tidak diteruskan.
- **Chain \`forward\` tetap drop tanpa rule untuk hasil DNAT:** Port forwarding tidak bekerja.
- **Aturan tidak disimpan ke \`/etc/nftables.conf\`:** Hilang setelah reboot.
- **Nama interface masquerade salah:** NAT tidak berjalan.
- **Menggunakan \`iptables\` dan \`nft\` bersamaan:** Aturan bercampur dan sulit dilacak.

## Troubleshooting

Jika layanan tidak dapat diakses setelah firewall aktif:

1. Dari konsol VM, \`nft list ruleset\` dan periksa urutan rule serta policy.
2. Tambahkan counter dan rule log sementara untuk melihat paket yang ditolak.
3. \`ss -tulpn\` untuk memastikan layanan mendengarkan pada port yang benar.
4. Jika terkunci, dari konsol: \`nft flush ruleset\` untuk membuka sementara, perbaiki file, lalu \`systemctl restart nftables\`.
5. Untuk forwarding, cek \`sysctl net.ipv4.ip_forward\`, rute kembali, dan chain \`forward\`.
6. Pantau lalu lintas dengan \`tcpdump -ni ens33 port 8080\`.

## Latihan Praktik

1. Buat firewall dengan policy drop yang mengizinkan SSH dari subnet admin, DNS, HTTP, HTTPS, dan ICMP. Buktikan port lain tertutup.
2. Batasi SSH hanya dari satu IP client dan buktikan client lain ditolak.
3. Konfigurasikan DNAT agar port \`8080\` meneruskan ke server web internal dan masquerade untuk akses keluar.
4. Buat aturan permanen, reboot, dan buktikan aturan tetap aktif.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan table, chain, rule, dan hook pada nftables
- [ ] Saya dapat membuat firewall policy drop yang tetap mengizinkan layanan penting
- [ ] Saya dapat mengonfigurasi DNAT dan masquerade
- [ ] Saya dapat menyimpan aturan secara permanen dan menguji hasilnya
`,"../content/linux/https-ca-internal-openssl.md":`---
title: HTTPS dengan Certificate Authority Internal (OpenSSL)
month: 2027-02
order: 4
difficulty: Menengah
duration: 60 menit
prerequisites: Web server Nginx atau Apache dengan virtual host, DNS BIND9
summary: Membuat Certificate Authority internal, menerbitkan sertifikat server dengan SAN, mengaktifkan HTTPS di Nginx dan Apache, redirect HTTP ke HTTPS, serta memasang sertifikat CA di client agar tidak muncul error sertifikat.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi TLS, sertifikat, private key, dan Certificate Authority.
- Membuat CA internal dan menerbitkan sertifikat server dengan OpenSSL.
- Mengaktifkan HTTPS pada Nginx atau Apache dan memaksa redirect dari HTTP.
- Memasang sertifikat CA di client dan memverifikasi rantai sertifikat.

## Prasyarat

- Virtual host \`www.lks.local\` dan \`web.lks.local\` sudah berjalan di port 80.
- DNS internal sudah me-resolve kedua nama tersebut.

## Penjelasan Konsep

**HTTPS** adalah HTTP di atas **TLS** pada port **TCP 443**. TLS memberi enkripsi dan autentikasi server lewat **sertifikat digital**.

| Istilah | Fungsi |
|---|---|
| Private key | Kunci rahasia server, tidak boleh dibagikan |
| CSR | *Certificate Signing Request*, permintaan penerbitan sertifikat |
| Sertifikat | Kunci publik server yang ditandatangani CA |
| CA | Pihak tepercaya yang menandatangani sertifikat |
| SAN | *Subject Alternative Name*, daftar nama yang sah untuk sertifikat |

Browser menerima sertifikat jika (1) ditandatangani CA yang dipercaya, (2) nama yang diakses ada di **SAN**, dan (3) masa berlaku belum habis. Pada lab, CA buatan sendiri tidak dikenal browser, sehingga **sertifikat CA** harus dipasang sebagai tepercaya di client.

Alur kerja:

\`\`\`text
Buat CA (key + sertifikat CA)
   --> Buat key server + CSR
   --> CA menandatangani CSR --> sertifikat server
   --> Pasang di web server
   --> Pasang sertifikat CA di client
\`\`\`

> [!NOTE]
> Browser modern mengabaikan \`Common Name\` dan hanya memeriksa **SAN**. Selalu cantumkan SAN pada sertifikat server.

## Contoh Praktis

CA internal bernama \`LKS Root CA\` menerbitkan satu sertifikat untuk \`www.lks.local\` dan \`web.lks.local\`. Seluruh file ditempatkan di \`/etc/ssl/lks/\`. Akses HTTP harus otomatis dialihkan ke HTTPS.

## Perintah dan Konfigurasi

### 1. Menyiapkan direktori

\`\`\`bash
mkdir -p /etc/ssl/lks
cd /etc/ssl/lks
chmod 700 /etc/ssl/lks
\`\`\`

### 2. Membuat CA internal

\`\`\`bash
openssl genrsa -out ca.key 4096
openssl req -x509 -new -nodes -key ca.key -sha256 -days 1825 \\
  -subj "/C=ID/O=LKS/CN=LKS Root CA" -out ca.crt
\`\`\`

### 3. Membuat key dan CSR server

\`\`\`bash
openssl genrsa -out server.key 2048
openssl req -new -key server.key \\
  -subj "/C=ID/O=LKS/CN=www.lks.local" -out server.csr
\`\`\`

### 4. Menandatangani dengan SAN

Buat file \`san.ext\`:

\`\`\`text
authorityKeyIdentifier=keyid,issuer
basicConstraints=CA:FALSE
keyUsage=digitalSignature,keyEncipherment
extendedKeyUsage=serverAuth
subjectAltName=DNS:www.lks.local,DNS:web.lks.local,IP:192.168.10.10
\`\`\`

Tandatangani:

\`\`\`bash
openssl x509 -req -in server.csr -CA ca.crt -CAkey ca.key -CAcreateserial \\
  -out server.crt -days 365 -sha256 -extfile san.ext
chmod 600 server.key ca.key
openssl x509 -in server.crt -noout -text | grep -A1 "Alternative"
openssl verify -CAfile ca.crt server.crt
\`\`\`

> [!WARNING]
> Jaga \`ca.key\` dan \`server.key\`. Siapa pun yang memiliki \`ca.key\` dapat menerbitkan sertifikat palsu yang dipercaya semua client dengan CA Anda.

### 5. Opsi A: HTTPS di Nginx

Ubah \`/etc/nginx/sites-available/sekolah\`:

\`\`\`text
server {
    listen 80;
    server_name www.lks.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name www.lks.local;
    root /var/www/sekolah;
    index index.html;
    ssl_certificate     /etc/ssl/lks/server.crt;
    ssl_certificate_key /etc/ssl/lks/server.key;
    ssl_protocols TLSv1.2 TLSv1.3;
}
\`\`\`

Lakukan hal serupa untuk situs \`perpus\` dengan \`server_name web.lks.local\`. Terapkan:

\`\`\`bash
nginx -t
systemctl reload nginx
\`\`\`

### 6. Opsi B: HTTPS di Apache

\`\`\`bash
a2enmod ssl rewrite
\`\`\`

Buat \`/etc/apache2/sites-available/sekolah-ssl.conf\`:

\`\`\`text
<VirtualHost *:443>
    ServerName www.lks.local
    DocumentRoot /var/www/sekolah
    SSLEngine on
    SSLCertificateFile    /etc/ssl/lks/server.crt
    SSLCertificateKeyFile /etc/ssl/lks/server.key
    <Directory /var/www/sekolah>
        Require all granted
    </Directory>
</VirtualHost>
\`\`\`

Tambahkan redirect pada \`sekolah.conf\` (port 80):

\`\`\`text
Redirect permanent / https://www.lks.local/
\`\`\`

Aktifkan:

\`\`\`bash
a2ensite sekolah-ssl.conf
apache2ctl configtest
systemctl reload apache2
\`\`\`

### 7. Memasang sertifikat CA di client

Client Debian atau Ubuntu:

\`\`\`bash
cp ca.crt /usr/local/share/ca-certificates/lks-root-ca.crt
update-ca-certificates
\`\`\`

Client Windows: buka \`ca.crt\`, pilih **Install Certificate > Local Machine > Place all certificates in the following store > Trusted Root Certification Authorities**.

Salin \`ca.crt\` ke client dengan \`scp\` (hanya \`ca.crt\`, bukan key):

\`\`\`bash
scp /etc/ssl/lks/ca.crt peserta@192.168.10.20:/tmp/
\`\`\`

### 8. Pengujian

\`\`\`bash
curl -I http://www.lks.local
curl -sI https://www.lks.local
openssl s_client -connect www.lks.local:443 -servername www.lks.local </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates
ss -tlnp | grep :443
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ curl -I http://www.lks.local
HTTP/1.1 301 Moved Permanently
Location: https://www.lks.local/

$ curl -sI https://www.lks.local
HTTP/1.1 200 OK
\`\`\`

\`\`\`text
$ openssl verify -CAfile ca.crt server.crt
server.crt: OK
\`\`\`

Tidak ada peringatan sertifikat pada \`curl\` setelah CA terpasang di client. Sebelum CA dipasang, \`curl\` melaporkan \`unable to get local issuer certificate\`.

## Kesalahan Umum

- **SAN tidak dicantumkan:** Browser menolak sertifikat walaupun CN benar.
- **Nama yang diakses tidak ada di SAN:** Muncul peringatan \`NET::ERR_CERT_COMMON_NAME_INVALID\`.
- **CA tidak dipasang di client:** Muncul peringatan sertifikat tidak tepercaya.
- **Salah path atau permission key:** Web server gagal start.
- **Lupa membuka port 443 di firewall:** Koneksi time-out.
- **Redirect loop:** Rule redirect juga aktif di blok port 443.
- **Sertifikat kedaluwarsa atau jam server salah:** Cek \`date\` dan \`-dates\` sertifikat.
- **Membagikan \`ca.key\` ke client:** Mengancam seluruh kepercayaan CA.

## Troubleshooting

Jika HTTPS gagal:

1. \`nginx -t\` atau \`apache2ctl configtest\` untuk kesalahan konfigurasi.
2. \`ss -tlnp | grep :443\` untuk memastikan layanan mendengarkan.
3. \`openssl verify -CAfile ca.crt server.crt\` untuk memeriksa rantai.
4. \`openssl x509 -in server.crt -noout -ext subjectAltName\` untuk memeriksa SAN.
5. \`curl -v https://www.lks.local\` untuk membaca detail kesalahan TLS.
6. Pastikan key cocok dengan sertifikat: bandingkan \`openssl x509 -noout -modulus -in server.crt | md5sum\` dengan \`openssl rsa -noout -modulus -in server.key | md5sum\`.

## Latihan Praktik

1. Buat CA internal dan terbitkan sertifikat dengan SAN \`www.lks.local\` dan \`web.lks.local\`.
2. Aktifkan HTTPS pada kedua virtual host dan paksa redirect dari HTTP.
3. Pasang CA di client dan buktikan \`curl https://www.lks.local\` berhasil tanpa opsi \`-k\`.
4. Terbitkan sertifikat baru dengan masa berlaku 30 hari untuk \`blog.lks.local\`, lalu pasang pada situs ketiga.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan peran CA, CSR, sertifikat, dan SAN
- [ ] Saya dapat membuat CA dan menandatangani sertifikat server dengan OpenSSL
- [ ] Saya dapat mengaktifkan HTTPS dan redirect di Nginx atau Apache
- [ ] Saya dapat memasang CA di client dan memverifikasi rantai sertifikat
`,"../content/linux/instalasi-dan-ip-statis-debian.md":"---\r\ntitle: Debian Server: Perintah Dasar, IP Statis, dan SSH\r\nmonth: 2026-12\r\norder: 4\r\ndifficulty: Pemula\r\nduration: 30 menit\r\nprerequisites: Virtual machine Debian Server sudah terpasang dan dapat login melalui console\r\nsummary: Mengenal perintah dasar Linux, mengatur hostname, mengonfigurasi alamat IP statis, dan mengaktifkan remote access SSH.\r\n---\r\n\r\n## Tujuan Belajar\r\n\r\nSetelah menyelesaikan sub bab ini, peserta mampu:\r\n\r\n- Menggunakan perintah navigasi dan inspeksi jaringan dasar di terminal Debian.\r\n- Mengatur hostname server secara permanen.\r\n- Mengonfigurasi IP statis pada file `/etc/network/interfaces` agar tidak berubah saat restart.\r\n- Menginstal dan memverifikasi layanan OpenSSH Server untuk administrasi jarak jauh.\r\n\r\n## Prasyarat\r\n\r\n- Debian Server (disarankan Debian 12) sudah terinstal di VirtualBox, VMware, atau Proxmox.\r\n- Memiliki akses login sebagai `root` atau user dengan hak `sudo` di layar konsol VM.\r\n- Mengetahui rencana alamat IP, subnet mask (prefix), dan default gateway dari topologi lab.\r\n\r\n## Penjelasan Konsep\r\n\r\nDalam lomba ITNSA, hampir seluruh konfigurasi server dilakukan lewat tampilan teks (**CLI / Command Line Interface**) tanpa desktop grafis. Server harus memiliki **alamat IP statis** (tetap) karena server menyediakan layanan bagi client. Jika IP server berubah-ubah seperti client DHCP, maka client dan router tidak akan tahu ke mana harus mengakses layanan tersebut.\r\n\r\nSelain itu, administrator jarang mengetik langsung di konsol virtual machine sepanjang lomba. Layanan **SSH (Secure Shell)** berjalan pada port TCP `22` dan memungkinkan kamu mengelola server Debian dari laptop/PC client dengan layar yang lebih nyaman, bisa copy-paste perintah, dan lebih cepat saat mengedit konfigurasi.\r\n\r\n## Contoh Praktis\r\n\r\nPada skenario lab dasar Desember:\r\n- Hostname server: `srv1`\r\n- Interface jaringan VM: `ens33` (dapat berbeda tergantung hypervisor, misalnya `enp0s3` di VirtualBox)\r\n- Alamat IP statis: `192.168.10.10/26` (subnet mask `255.255.255.192`)\r\n- Default gateway (IP router `R1`): `192.168.10.1`\r\n- User biasa untuk login SSH: `peserta`\r\n\r\n## Perintah dan Konfigurasi\r\n\r\n### 1. Perintah dasar navigasi & pengecekan\r\n\r\n| Perintah | Fungsi | Contoh penggunaan |\r\n|---|---|---|\r\n| `pwd` | Menampilkan direktori aktif saat ini | `pwd` |\r\n| `ls -la` | Menampilkan daftar file beserta hak akses dan file tersembunyi | `ls -la /etc/network` |\r\n| `cd` | Berpindah direktori | `cd /etc` |\r\n| `ip link` | Melihat daftar interface jaringan fisik/virtual | `ip link` |\r\n| `ip address` | Melihat alamat IP yang sedang aktif | `ip address show` |\r\n| `ip route` | Melihat tabel routing dan default gateway | `ip route` |\r\n\r\n### 2. Mengatur hostname secara permanen\r\n\r\nJalankan sebagai `root` agar nama host tampil di prompt dan mudah dikenali saat membuka banyak terminal sekaligus:\r\n\r\n```bash\r\nhostnamectl set-hostname srv1\r\nhostnamectl status\r\n```\r\n\r\n### 3. Mengatur IP statis pada Debian (`ifupdown`)\r\n\r\nCek nama interface terlebih dahulu dengan `ip link`. Pastikan bukan `lo` (loopback). Setelah itu buka `/etc/network/interfaces` menggunakan `nano /etc/network/interfaces`:\r\n\r\n```text\r\nsource /etc/network/interfaces.d/*\r\n\r\n# Interface loopback\r\nauto lo\r\niface lo inet loopback\r\n\r\n# Interface jaringan lab\r\nauto ens33\r\niface ens33 inet static\r\n    address 192.168.10.10/26\r\n    gateway 192.168.10.1\r\n```\r\n\r\n> [!WARNING]\r\n> Jangan menerapkan restart jaringan dari dalam sesi SSH ketika mengganti IP, karena koneksi SSH akan terputus sebelum selesai. Lakukan langkah ini dari konsol VM.\r\n\r\nTerapkan konfigurasi jaringan baru:\r\n\r\n```bash\r\nsystemctl restart networking\r\nip address show ens33\r\nip route\r\n```\r\n\r\n### 4. Instalasi dan aktivasi OpenSSH Server\r\n\r\nJika server terhubung ke repositori lokal atau internet, instal paket `openssh-server`:\r\n\r\n```bash\r\napt update\r\napt install -y openssh-server\r\nsystemctl enable --now ssh\r\nsystemctl status ssh --no-pager\r\n```\r\n\r\nUntuk keamanan dasar, buat user biasa agar tidak perlu login langsung menggunakan `root` lewat SSH:\r\n\r\n```bash\r\nadduser peserta\r\n```\r\n\r\nDari PC client atau router/host lain dalam satu jaringan, uji koneksi SSH:\r\n\r\n```bash\r\nssh peserta@192.168.10.10\r\n```\r\n\r\n## Output yang Diharapkan\r\n\r\nSetelah `ip address show ens33` dijalankan, pastikan baris `inet` menampilkan IP dan prefix yang benar serta status interface `UP`:\r\n\r\n```text\r\n2: ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000\r\n    link/ether 00:0c:29:4a:1b:2c brd ff:ff:ff:ff:ff:ff\r\n    inet 192.168.10.10/26 brd 192.168.10.63 scope global ens33\r\n       valid_lft forever preferred_lft forever\r\n```\r\n\r\nDan keluaran `systemctl status ssh` harus menunjukkan `active (running)`.\r\n\r\n## Kesalahan Umum\r\n\r\n- **Salah nama interface:** Menulis `eth0` di `/etc/network/interfaces` padahal di Debian 12 namanya `ens33` atau `enp0s3`. Akibatnya `systemctl restart networking` gagal.\r\n- **Lupa baris `auto ens33`:** Interface tidak otomatis aktif setelah server di-reboot.\r\n- **Salah prefix atau broadcast:** Menulis `/24` padahal topologi memakai `/26`, menyebabkan komunikasi ke perangkat di luar rentang tertentu bermasalah.\r\n- **Login SSH memakai `root` ditolak:** Secara default di Debian modern, `PermitRootLogin` bernilai `prohibit-password`, sehingga login password sebagai `root` ditolak. Gunakan user biasa lalu jalankan `su -` atau `sudo`.\r\n\r\n## Troubleshooting\r\n\r\nJika IP belum muncul atau SSH gagal terhubung:\r\n\r\n1. Jalankan `systemctl status networking --no-pager` dan `journalctl -xeu networking` untuk melihat baris mana yang salah ketik pada `/etc/network/interfaces`.\r\n2. Cek apakah kabel/adapter VM terhubung ke segmen bridge atau host-only yang sama dengan client.\r\n3. Jalankan `ss -tulpn | grep :22` untuk memastikan daemon SSH benar-benar mendengarkan port `22`.\r\n4. Uji ping ke diri sendiri (`ping -c 3 192.168.10.10`), lalu ke gateway (`ping -c 3 192.168.10.1`).\r\n\r\n## Latihan Praktik\r\n\r\n1. Ubah hostname Debian menjadi `srv-lks01` dan pastikan prompt terminal berubah setelah login ulang.\r\n2. Buat user baru bernama `adminlab` menggunakan `adduser adminlab`.\r\n3. Login melalui SSH dari host/PC lain menggunakan `adminlab`, lalu cek riwayat login SSH dengan perintah `journalctl -u ssh -n 20`.\r\n\r\n## Checklist Pengetahuan\r\n\r\n- [ ] Saya mengetahui cara mengecek nama interface aktif dengan `ip link`\r\n- [ ] Saya dapat mengonfigurasi `/etc/network/interfaces` untuk IP statis secara benar\r\n- [ ] Saya memahami mengapa login SSH sebaiknya memakai user non-root\r\n- [ ] Saya mampu mengecek status dan log error layanan `networking` dan `ssh`\r\n","../content/linux/instalasi-debian-server.md":`---\r
title: Instalasi Debian Server di Virtual Machine\r
month: 2026-12\r
order: 3\r
difficulty: Pemula\r
duration: 45 menit\r
prerequisites: VMware Workstation atau hypervisor lain sudah terpasang dan file ISO Debian 12 tersedia\r
summary: Memasang Debian 12 sebagai server tanpa desktop grafis, membuat akun administrator, mengatur partisi dasar, dan memverifikasi instalasi awal.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta mampu:\r
\r
- Menyiapkan VM dan media instalasi Debian Server.\r
- Menyelesaikan instalasi Debian 12 dengan partisi dasar dan akun pengguna.\r
- Memilih komponen server yang diperlukan tanpa memasang desktop grafis.\r
- Memastikan sistem dapat boot dan siap dikonfigurasi untuk materi berikutnya.\r
\r
## Prasyarat\r
\r
- VMware Workstation atau hypervisor sejenis sudah terpasang.\r
- VM memiliki minimal 1 vCPU, RAM 1 GB, disk virtual 20 GB, dan satu adapter jaringan.\r
- ISO Debian 12 tersedia. Gunakan ISO DVD-1 bila lab tidak memiliki internet; ISO netinst memerlukan koneksi jaringan saat instalasi.\r
\r
## Penjelasan Konsep\r
\r
Debian Server dapat dipasang tanpa desktop grafis agar sumber daya VM digunakan untuk layanan jaringan. Untuk lab, instalasi dilakukan ke disk virtual kosong. Opsi partisi otomatis cukup untuk server awal; partisi dan storage khusus akan dibahas pada materi terpisah.\r
\r
Installer meminta konfigurasi identitas sistem, akun, zona waktu, partisi, repositori paket, komponen perangkat lunak, dan bootloader. Pilihan seperti nama host, akun administrator, serta adapter jaringan akan digunakan kembali saat mengatur IP statis dan SSH.\r
\r
> [!WARNING]\r
> Opsi partisi otomatis akan menghapus data pada disk yang dipilih. Gunakan disk virtual kosong dan pastikan disk target benar sebelum menyetujui perubahan partisi.\r
\r
## Contoh Praktis\r
\r
Siapkan VM \`srv1\` untuk lab ITNSA dengan Debian 12, hostname \`srv1\`, akun pengguna \`peserta\`, disk virtual 20 GB, dan akses SSH. Untuk instalasi awal, gunakan DHCP dari jaringan NAT atau repositori yang tersedia; IP statis akan dikonfigurasi pada sub bab berikutnya.\r
\r
## Perintah dan Konfigurasi\r
\r
### 1. Menyiapkan VM dan ISO\r
\r
1. Buat VM Linux 64-bit dengan 1 vCPU, RAM minimal 1 GB, dan disk virtual baru berukuran 20 GB.\r
2. Hubungkan CD/DVD virtual ke ISO Debian 12.\r
3. Hubungkan adapter jaringan ke NAT jika instalasi memerlukan repositori internet, atau siapkan media DVD-1 untuk lab offline.\r
4. Nyalakan VM dan pilih **Graphical install** pada menu boot Debian.\r
\r
### 2. Mengatur bahasa, lokasi, dan jaringan\r
\r
1. Pilih bahasa, lokasi, dan layout keyboard yang digunakan.\r
2. Masukkan hostname, misalnya \`srv1\`. Domain boleh dikosongkan untuk lab mandiri.\r
3. Jika installer meminta konfigurasi jaringan dan DHCP tersedia, gunakan konfigurasi otomatis. Jika tidak, lanjutkan instalasi tanpa jaringan dan siapkan repositori lokal/media instalasi.\r
\r
### 3. Membuat akun\r
\r
1. Atur kata sandi \`root\` khusus untuk VM lab dan jangan gunakan kata sandi akun lain.\r
2. Buat pengguna biasa, misalnya \`peserta\`, beserta kata sandinya.\r
3. Pilih zona waktu yang sesuai, misalnya \`WIB\` untuk wilayah Indonesia bagian barat.\r
\r
### 4. Membuat partisi sistem\r
\r
1. Pilih **Guided - use entire disk** untuk disk virtual yang kosong.\r
2. Pilih disk virtual VM yang telah disiapkan, bukan disk fisik host.\r
3. Untuk server awal, pilih skema semua file dalam satu partisi.\r
4. Tinjau ringkasan partisi, lalu setujui penulisan perubahan ke disk.\r
\r
### 5. Memilih mirror dan perangkat lunak\r
\r
1. Pilih mirror Debian yang tersedia. Lewati mirror jaringan jika memakai media offline tanpa konektivitas.\r
2. Pada pemilihan perangkat lunak, hilangkan pilihan desktop environment.\r
3. Pilih **SSH server** dan **standard system utilities** agar VM siap dikelola tanpa antarmuka grafis.\r
\r
### 6. Memasang bootloader dan menyelesaikan instalasi\r
\r
1. Setujui pemasangan GRUB saat installer menawarkannya.\r
2. Pilih disk virtual utama sebagai lokasi bootloader.\r
3. Setelah instalasi selesai, keluarkan ISO dari CD/DVD virtual dan reboot VM.\r
4. Login melalui konsol menggunakan akun yang dibuat saat instalasi.\r
\r
### 7. Memverifikasi sistem\r
\r
Jalankan perintah berikut setelah login:\r
\r
\`\`\`bash\r
cat /etc/debian_version\r
hostnamectl\r
ip link\r
systemctl status ssh --no-pager\r
\`\`\`\r
\r
Jika SSH server tidak dipilih saat instalasi, paket dapat dipasang setelah repositori tersedia:\r
\r
\`\`\`bash\r
apt update\r
apt install openssh-server\r
systemctl enable --now ssh\r
\`\`\`\r
\r
Jalankan perintah instalasi paket sebagai \`root\` atau melalui \`sudo\` yang sudah dikonfigurasi.\r
\r
## Output yang Diharapkan\r
\r
- VM berhasil boot ke prompt login Debian tanpa masuk ke desktop grafis.\r
- Versi Debian menunjukkan seri \`12\`.\r
- Hostname menampilkan \`srv1\` dan interface jaringan virtual terlihat.\r
- Layanan SSH berstatus \`active (running)\` jika SSH server dipilih atau berhasil dipasang.\r
\r
## Kesalahan Umum\r
\r
- **Installer tidak menemukan disk:** Pastikan VM sudah memiliki disk virtual dan controller disk yang didukung.\r
- **Instalasi netinst berhenti saat mengambil paket:** Periksa koneksi adapter NAT atau gunakan ISO DVD-1/media offline.\r
- **VM kembali ke installer setelah reboot:** Lepaskan ISO dari CD/DVD virtual atau ubah urutan boot.\r
- **VM boot ke desktop grafis:** Kembali ke pemilihan perangkat lunak dan pastikan desktop environment tidak dipilih.\r
- **Disk yang salah dipilih:** Batalkan sebelum menyetujui penulisan partisi; installer akan menghapus isi disk target.\r
\r
## Troubleshooting\r
\r
Jika sistem gagal boot setelah instalasi:\r
\r
1. Pastikan ISO sudah dilepas dan disk virtual menjadi perangkat boot pertama.\r
2. Buka pengaturan VM dan pastikan disk virtual masih terhubung.\r
3. Jika GRUB tidak muncul, boot kembali dari ISO Debian dan periksa opsi pemulihan bootloader.\r
4. Jika instalasi paket gagal, periksa koneksi jaringan atau gunakan media instalasi yang menyediakan paket yang dibutuhkan.\r
5. Catat pesan error yang tampil sebelum mengulang instalasi agar penyebabnya dapat diperiksa.\r
\r
## Latihan Praktik\r
\r
1. Buat VM Debian 12 bernama \`srv1\` dengan disk virtual kosong.\r
2. Pasang sistem tanpa desktop environment, buat akun \`peserta\`, dan pilih SSH server.\r
3. Reboot tanpa ISO, lalu verifikasi versi Debian, hostname, interface, dan status SSH.\r
4. Dokumentasikan spesifikasi VM serta pilihan partisi dan perangkat lunak yang digunakan.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat menyiapkan VM dan menghubungkan ISO Debian.\r
- [ ] Saya dapat membedakan kebutuhan instalasi netinst dan DVD-1.\r
- [ ] Saya dapat memasang Debian Server tanpa desktop environment.\r
- [ ] Saya dapat memverifikasi hasil boot, hostname, interface jaringan, dan layanan SSH.\r
`,"../content/linux/proses-systemd-dan-journalctl.md":`---\r
title: Manajemen Proses, systemd, dan Log dengan journalctl\r
month: 2027-01\r
order: 1\r
difficulty: Pemula - Menengah\r
duration: 45 menit\r
prerequisites: Perintah CLI dasar, user dan permission Linux\r
summary: Memantau dan mengendalikan proses, mengelola layanan dan unit systemd, membuat unit service sederhana, serta membaca log dengan journalctl.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta diharapkan mampu:\r
\r
- Melihat, memantau, dan menghentikan proses dengan \`ps\`, \`top\`, \`kill\`, dan \`systemctl\`.\r
- Mengelola layanan: start, stop, restart, enable, disable, dan mask.\r
- Membuat unit service systemd sederhana.\r
- Membaca dan menyaring log dengan \`journalctl\` dan file di \`/var/log\`.\r
\r
## Prasyarat\r
\r
- Materi User, Group, dan Permission.\r
- Akses \`root\` atau \`sudo\` pada Debian Server.\r
\r
## Penjelasan Konsep\r
\r
**Proses** adalah program yang sedang berjalan, masing-masing punya **PID**. Proses pertama di sistem adalah \`systemd\` (PID 1), yang mengelola layanan (*service*) lewat **unit**.\r
\r
| Jenis unit | Ekstensi | Fungsi |\r
|---|---|---|\r
| Service | \`.service\` | Layanan (ssh, nginx, bind9) |\r
| Timer | \`.timer\` | Penjadwalan alternatif cron |\r
| Mount | \`.mount\` | Titik mount filesystem |\r
| Target | \`.target\` | Kumpulan unit (setara runlevel) |\r
\r
Dua status yang sering tertukar:\r
\r
| Perintah | Arti |\r
|---|---|\r
| \`start\` / \`stop\` | Menjalankan / menghentikan **sekarang** |\r
| \`enable\` / \`disable\` | Aktif / tidak aktif otomatis saat **boot** |\r
\r
Lokasi unit: bawaan paket di \`/lib/systemd/system/\`, buatan administrator di \`/etc/systemd/system/\`.\r
\r
Log sistem dikumpulkan oleh **journald** dan dibaca dengan \`journalctl\`. Log juga bisa berupa file teks di \`/var/log\` (misalnya \`auth.log\`, \`syslog\`).\r
\r
## Contoh Praktis\r
\r
Server \`srv1\` menjalankan SSH dan Nginx. Setelah mengubah konfigurasi, layanan harus dimuat ulang tanpa memutus pengguna. Ada pula skrip \`/usr/local/bin/cek-disk.sh\` yang harus berjalan sebagai layanan dan otomatis hidup lagi saat boot.\r
\r
## Perintah dan Konfigurasi\r
\r
### 1. Melihat dan mengendalikan proses\r
\r
\`\`\`bash\r
ps aux\r
ps -ef | grep ssh\r
top\r
pgrep -a sshd\r
kill 1234\r
kill -9 1234\r
pkill -f contoh\r
uptime\r
free -h\r
\`\`\`\r
\r
| Perintah | Fungsi |\r
|---|---|\r
| \`ps aux\` | Semua proses beserta pemilik dan penggunaan sumber daya |\r
| \`top\` | Pantauan real-time (\`q\` keluar, \`k\` kill) |\r
| \`kill PID\` | Kirim sinyal \`SIGTERM\` (penghentian sopan) |\r
| \`kill -9 PID\` | \`SIGKILL\`, paksa hentikan (pilihan terakhir) |\r
| \`free -h\` | Pemakaian memori |\r
\r
Proses latar belakang:\r
\r
\`\`\`bash\r
sleep 300 &\r
jobs\r
fg %1\r
\`\`\`\r
\r
### 2. Mengelola layanan dengan systemctl\r
\r
\`\`\`bash\r
systemctl status ssh --no-pager\r
systemctl start nginx\r
systemctl stop nginx\r
systemctl restart nginx\r
systemctl reload nginx\r
systemctl enable nginx\r
systemctl enable --now nginx\r
systemctl disable nginx\r
systemctl is-active nginx\r
systemctl is-enabled nginx\r
systemctl list-units --type=service --state=running\r
systemctl --failed\r
\`\`\`\r
\r
> [!TIP]\r
> Gunakan \`reload\` bila layanan mendukungnya agar koneksi aktif tidak terputus. Gunakan \`restart\` bila \`reload\` tidak cukup, misalnya setelah mengubah port.\r
\r
### 3. Membuat unit service sendiri\r
\r
Buat skrip:\r
\r
\`\`\`bash\r
nano /usr/local/bin/cek-disk.sh\r
chmod +x /usr/local/bin/cek-disk.sh\r
\`\`\`\r
\r
Isi skrip:\r
\r
\`\`\`text\r
#!/bin/bash\r
while true; do\r
  df -h / >> /var/log/cek-disk.log\r
  sleep 60\r
done\r
\`\`\`\r
\r
Buat unit di \`/etc/systemd/system/cek-disk.service\`:\r
\r
\`\`\`text\r
[Unit]\r
Description=Pencatat pemakaian disk\r
After=network.target\r
\r
[Service]\r
Type=simple\r
ExecStart=/usr/local/bin/cek-disk.sh\r
Restart=on-failure\r
\r
[Install]\r
WantedBy=multi-user.target\r
\`\`\`\r
\r
Aktifkan:\r
\r
\`\`\`bash\r
systemctl daemon-reload\r
systemctl enable --now cek-disk.service\r
systemctl status cek-disk.service --no-pager\r
\`\`\`\r
\r
### 4. Membaca log dengan journalctl\r
\r
\`\`\`bash\r
journalctl -u ssh -n 30 --no-pager\r
journalctl -u ssh -f\r
journalctl -p err -b\r
journalctl --since "1 hour ago"\r
journalctl --since "2027-01-05 08:00" --until "2027-01-05 09:00"\r
journalctl -b -1\r
journalctl --disk-usage\r
\`\`\`\r
\r
| Opsi | Fungsi |\r
|---|---|\r
| \`-u unit\` | Log satu layanan |\r
| \`-f\` | Mengikuti log secara langsung |\r
| \`-p err\` | Hanya level error ke atas |\r
| \`-b\` | Log sejak boot saat ini (\`-b -1\` boot sebelumnya) |\r
| \`--since\` / \`--until\` | Rentang waktu |\r
\r
Log file teks:\r
\r
\`\`\`bash\r
tail -f /var/log/auth.log\r
grep "Failed password" /var/log/auth.log\r
\`\`\`\r
\r
### 5. Target boot\r
\r
\`\`\`bash\r
systemctl get-default\r
systemctl list-dependencies multi-user.target\r
\`\`\`\r
\r
## Output yang Diharapkan\r
\r
\`\`\`text\r
$ systemctl status cek-disk.service --no-pager\r
* cek-disk.service - Pencatat pemakaian disk\r
     Loaded: loaded (/etc/systemd/system/cek-disk.service; enabled; preset: enabled)\r
     Active: active (running) since Sat 2027-01-02 09:12:41 WIB; 5s ago\r
   Main PID: 1421 (cek-disk.sh)\r
\`\`\`\r
\r
## Kesalahan Umum\r
\r
- **Lupa \`systemctl daemon-reload\`:** Perubahan file unit tidak terbaca.\r
- **Skrip tidak executable:** Layanan gagal dengan \`status=203/EXEC\`.\r
- **Mengira \`start\` berarti aktif saat boot:** Perlu \`enable\`.\r
- **Terlalu cepat memakai \`kill -9\`:** Proses tidak sempat membersihkan resource.\r
- **Salah menyebut nama unit:** Cek dengan \`systemctl list-units | grep nama\`.\r
\r
## Troubleshooting\r
\r
Jika layanan gagal berjalan:\r
\r
1. \`systemctl status namalayanan --no-pager\` dan baca baris \`Active\` serta log singkatnya.\r
2. \`journalctl -xeu namalayanan\` untuk detail error.\r
3. Uji sintaks konfigurasi bila tersedia (\`nginx -t\`, \`named-checkconf\`).\r
4. Cek port bentrok: \`ss -tulpn | grep :80\`.\r
5. Cek permission dan path pada \`ExecStart\`.\r
\r
## Latihan Praktik\r
\r
1. Hentikan dan nonaktifkan layanan \`ssh\`, buktikan statusnya, lalu aktifkan kembali (lakukan dari konsol VM, bukan dari sesi SSH).\r
2. Buat service \`cek-disk\` seperti contoh dan pastikan hidup otomatis setelah reboot.\r
3. Temukan 10 baris terakhir percobaan login gagal dari \`journalctl\` atau \`auth.log\`.\r
4. Jalankan \`sleep 600 &\`, cari PID-nya, lalu hentikan.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat melihat dan menghentikan proses dengan benar\r
- [ ] Saya paham perbedaan \`start\`, \`enable\`, \`reload\`, dan \`restart\`\r
- [ ] Saya dapat membuat unit service sederhana\r
- [ ] Saya dapat menyaring log dengan \`journalctl\`\r
`,"../content/linux/raid-dan-lvm.md":`---
title: Pengenalan RAID dan LVM
month: 2027-01
order: 3
difficulty: Menengah
duration: 55 menit
prerequisites: Manajemen storage, partisi, mount, dan fstab
summary: Memahami level RAID 0/1/5/10 dan membuat RAID 1 dengan mdadm, serta memakai LVM (PV, VG, LV) untuk membuat, memperbesar, dan memperkecil volume tanpa mengganggu layanan.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan perbedaan RAID 0, 1, 5, dan 10 beserta toleransi kegagalannya.
- Membuat dan memantau array RAID 1 dengan \`mdadm\`.
- Membuat Physical Volume, Volume Group, dan Logical Volume dengan LVM.
- Memperbesar Logical Volume beserta filesystem-nya, dan menambah disk ke Volume Group.

## Prasyarat

- Materi Manajemen Storage, Partisi, Mount, dan fstab.
- VM Debian dengan minimal 3 disk tambahan kosong masing-masing 2 GB (misalnya \`sdb\`, \`sdc\`, \`sdd\`), dan snapshot VM sudah diambil.

## Penjelasan Konsep

**RAID** (*Redundant Array of Independent Disks*) menggabungkan beberapa disk untuk kecepatan, keandalan, atau keduanya.

| Level | Minimal disk | Kapasitas usable | Toleransi gagal | Keterangan |
|---|---|---|---|---|
| RAID 0 | 2 | Total semua disk | 0 disk | Cepat, tanpa redundansi |
| RAID 1 | 2 | Satu disk (mirror) | 1 disk | Data disalin ke semua disk |
| RAID 5 | 3 | N-1 disk | 1 disk | Paritas terdistribusi |
| RAID 10 | 4 | Setengah total | 1 disk per mirror | Gabungan mirror dan stripe |

> [!NOTE]
> RAID bukan pengganti backup. Jika file terhapus atau terkena ransomware, RAID ikut menyalin kesalahan tersebut.

**LVM** (*Logical Volume Manager*) menambah lapisan fleksibel di atas disk fisik:

\`\`\`text
Disk/Partisi --> PV (Physical Volume) --> VG (Volume Group) --> LV (Logical Volume) --> Filesystem
\`\`\`

| Komponen | Perintah | Fungsi |
|---|---|---|
| PV | \`pvcreate\`, \`pvs\` | Menandai disk untuk dipakai LVM |
| VG | \`vgcreate\`, \`vgs\` | Kumpulan PV sebagai satu kolam ruang |
| LV | \`lvcreate\`, \`lvs\` | Volume yang diformat dan di-mount |

Keunggulan LVM: ukuran volume dapat diubah saat sistem berjalan dan disk baru dapat ditambahkan ke kolam yang sama.

## Contoh Praktis

Server \`srv1\` membutuhkan penyimpanan \`/data\` yang bisa membesar seiring pertambahan file. Dua disk dijadikan LVM (VG \`vg_data\`, LV \`lv_web\` 3 GB), lalu setelah penuh, disk ketiga ditambahkan dan LV diperbesar tanpa unmount. Sebagai pembanding, dua disk lain dibuat RAID 1 untuk data penting.

## Perintah dan Konfigurasi

### 1. Memasang alat

\`\`\`bash
apt update
apt install -y mdadm lvm2
\`\`\`

### 2. RAID 1 dengan mdadm

\`\`\`bash
lsblk
mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/sdc /dev/sdd
cat /proc/mdstat
mdadm --detail /dev/md0
mkfs.ext4 /dev/md0
mkdir -p /raid
mount /dev/md0 /raid
\`\`\`

Simpan konfigurasi agar array dikenali saat boot:

\`\`\`bash
mdadm --detail --scan >> /etc/mdadm/mdadm.conf
update-initramfs -u
blkid /dev/md0
\`\`\`

Tambahkan ke \`/etc/fstab\` memakai UUID dari \`blkid\`:

\`\`\`text
UUID=ISI-UUID-MD0  /raid  ext4  defaults,nofail  0  2
\`\`\`

Simulasi kerusakan dan penggantian disk:

\`\`\`bash
mdadm /dev/md0 --fail /dev/sdd
mdadm /dev/md0 --remove /dev/sdd
mdadm /dev/md0 --add /dev/sdd
cat /proc/mdstat
\`\`\`

### 3. Membuat LVM

\`\`\`bash
pvcreate /dev/sdb
vgcreate vg_data /dev/sdb
lvcreate -n lv_web -L 1G vg_data
mkfs.ext4 /dev/vg_data/lv_web
mkdir -p /data
mount /dev/vg_data/lv_web /data
pvs
vgs
lvs
\`\`\`

Baris fstab (path mapper atau UUID):

\`\`\`text
/dev/vg_data/lv_web  /data  ext4  defaults  0  2
\`\`\`

### 4. Memperbesar LV

Jika VG masih punya ruang kosong:

\`\`\`bash
lvextend -L +500M /dev/vg_data/lv_web
resize2fs /dev/vg_data/lv_web
df -h /data
\`\`\`

Perintah ringkas yang memperbesar LV dan filesystem sekaligus:

\`\`\`bash
lvextend -r -L +500M /dev/vg_data/lv_web
\`\`\`

Menambah disk baru ke VG saat ruang habis:

\`\`\`bash
pvcreate /dev/sde
vgextend vg_data /dev/sde
lvextend -r -l +100%FREE /dev/vg_data/lv_web
\`\`\`

> [!WARNING]
> Memperkecil LV berisiko kehilangan data dan butuh unmount serta \`resize2fs\`/\`e2fsck\` lebih dulu. Selalu backup sebelum memperkecil. Memperbesar jauh lebih aman.

### 5. Snapshot LVM (opsional)

\`\`\`bash
lvcreate -s -n snap_web -L 200M /dev/vg_data/lv_web
lvs
lvremove /dev/vg_data/snap_web
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ cat /proc/mdstat
md0 : active raid1 sdd[1] sdc[0]
      2094080 blocks super 1.2 [2/2] [UU]
\`\`\`

\`[UU]\` berarti kedua disk sehat. \`[U_]\` berarti satu disk hilang atau gagal.

\`\`\`text
$ lvs
  LV     VG      Attr       LSize
  lv_web vg_data -wi-ao---- 1.49g
\`\`\`

## Kesalahan Umum

- **Memperbesar LV tanpa \`resize2fs\`:** Ukuran LV bertambah, tetapi filesystem tetap kecil. Gunakan opsi \`-r\`.
- **Tidak menyimpan \`mdadm.conf\`:** Array bisa bernama \`md127\` setelah reboot.
- **Membuat RAID pada disk yang berisi data:** Data hilang.
- **Menganggap RAID sebagai backup:** Penghapusan file ikut tersalin ke semua disk.
- **Lupa \`nofail\` pada fstab RAID:** Boot tersendat bila array tidak aktif.
- **Salah memberi nama VG/LV:** Path \`/dev/vg/lv\` salah ketik membuat perintah gagal.

## Troubleshooting

Jika RAID atau LVM bermasalah:

1. \`cat /proc/mdstat\` dan \`mdadm --detail /dev/md0\` untuk status array.
2. \`lsblk\` untuk memastikan disk terdeteksi dan tidak dipakai ganda.
3. \`pvs\`, \`vgs\`, \`lvs\` untuk memeriksa ketiga lapisan LVM.
4. Jika VG tidak muncul setelah reboot: \`vgchange -ay\`.
5. Jika \`lvextend\` bilang ruang tidak cukup: cek \`vgs\` kolom \`VFree\`, tambah PV bila perlu.

## Latihan Praktik

1. Buat RAID 1 dari dua disk, mount di \`/raid\`, simulasikan satu disk gagal, lalu pulihkan.
2. Buat VG \`vg_data\` dan LV \`lv_web\` 1 GB di \`/data\` dengan fstab permanen.
3. Isi \`/data\` dengan file besar hingga hampir penuh, tambahkan disk baru, lalu perbesar LV tanpa unmount.
4. Jelaskan kapan memilih RAID 5 dibanding RAID 10 untuk server file.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan level RAID 0, 1, 5, dan 10
- [ ] Saya dapat membuat dan memantau RAID 1 dengan mdadm
- [ ] Saya dapat membuat PV, VG, dan LV serta me-mount-nya permanen
- [ ] Saya dapat memperbesar LV dan menambah disk ke VG
`,"../content/linux/setup-vmware-esxi.md":`---
title: Setup VMware ESXi dan Membuat VM Debian
month: 2026-12
order: 2
difficulty: Pemula â†’ Menengah
duration: 50 menit
prerequisites: VMware Workstation sudah terpasang dan paham mode jaringan VM (materi Setup VMware Workstation)
summary: Memasang VMware ESXi 8 sebagai hypervisor Tipe 1 (nested di Workstation), mengatur management network, datastore, virtual switch, port group, lalu membuat VM Debian lewat vSphere Host Client.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan peran ESXi sebagai hypervisor Tipe 1 dan komponen utamanya (datastore, vSwitch, port group).
- Memasang ESXi pada VM nested di VMware Workstation.
- Mengatur management network melalui DCUI dan masuk ke vSphere Host Client lewat browser.
- Membuat datastore, mengunggah ISO, membuat VM Debian, dan mengelola snapshot.

## Prasyarat

- Materi **Setup VMware Workstation** sudah dipahami.
- Host dengan RAM minimal 16 GB (ESXi sendiri memakai 8 GB pada lab ini, sisanya untuk VM di dalamnya).
- File ISO VMware ESXi 8.x dan ISO Debian 12. Unduh ISO ESXi dari portal resmi Broadcom sesuai lisensi yang Anda miliki.

## Penjelasan Konsep

**ESXi** adalah hypervisor Tipe 1 (bare-metal): langsung dipasang di hardware server tanpa sistem operasi host. Pada lomba atau lingkungan produksi, ESXi dipakai untuk menjalankan banyak server virtual dalam satu mesin fisik.

Komponen yang wajib dipahami:

| Komponen | Fungsi |
|---|---|
| **DCUI** | Layar konsol teks ESXi untuk mengatur password root dan management network |
| **VMkernel adapter (\`vmk0\`)** | Antarmuka IP management ESXi |
| **Datastore** | Penyimpanan tempat file VM, ISO, dan snapshot disimpan |
| **Virtual Switch (vSwitch)** | Switch virtual yang menghubungkan VM ke NIC fisik (\`vmnic\`) |
| **Port Group** | Kelompok port pada vSwitch yang dapat diberi VLAN ID |
| **vSphere Host Client** | Antarmuka web untuk mengelola satu host ESXi (\`https://IP-ESXi\`) |

Hubungan jaringannya:

\`\`\`text
VM (vNIC) --> Port Group --> vSwitch --> vmnic (NIC fisik) --> jaringan
\`\`\`

> [!NOTE]
> vCenter Server dipakai untuk mengelola banyak host sekaligus. Untuk persiapan LKS cukup menguasai pengelolaan satu host lewat Host Client.

## Contoh Praktis

Skenario lab:

- ESXi berjalan sebagai VM nested di Workstation dengan hostname \`esxi01\`.
- Management IP: \`192.168.10.5/26\`, gateway \`192.168.10.1\`, terhubung ke \`VMnet1\` (Host-only).
- Di dalam ESXi dibuat VM Debian \`srv1\` yang memakai port group \`LAN-LAB\`.
- Host (laptop) membuka \`https://192.168.10.5\` untuk mengelola ESXi.

## Perintah dan Konfigurasi

### 1. Membuat VM ESXi di Workstation

Buat VM baru dengan **Guest OS: VMware ESXi 8.x** (kategori *Other*), lalu atur:

| Pengaturan | Nilai yang disarankan |
|---|---|
| vCPU | 2 atau lebih |
| RAM | 8 GB |
| Disk 1 (boot dan datastore) | 80 GB |
| Network Adapter | Host-only \`VMnet1\` (tambah NAT bila butuh internet) |
| Virtualization engine | Centang **Virtualize Intel VT-x/EPT or AMD-V/RVI** |

> [!IMPORTANT]
> Opsi **Virtualize Intel VT-x/EPT or AMD-V/RVI** wajib aktif. Tanpa opsi ini ESXi terpasang tetapi VM di dalamnya tidak dapat dinyalakan.

### 2. Instalasi ESXi

1. Boot dari ISO ESXi, pilih **ESXi-8.x Installer**.
2. Terima lisensi (\`F11\`), pilih disk 80 GB sebagai target instalasi.
3. Pilih layout keyboard dan isi **password root**.
4. Tekan \`F11\` untuk memasang, lalu keluarkan ISO dan reboot.

### 3. Mengatur management network lewat DCUI

Setelah boot, tekan \`F2\` dan login sebagai \`root\`, kemudian:

1. **Configure Management Network > IPv4 Configuration**: pilih **Set static IPv4 address**.
2. Isi \`192.168.10.5\`, subnet mask \`255.255.255.192\`, gateway \`192.168.10.1\`.
3. **DNS Configuration**: isi hostname \`esxi01\`.
4. Tekan \`Esc\`, konfirmasi \`Y\` untuk menerapkan perubahan.
5. Gunakan **Test Management Network** untuk menguji gateway.

Dari host, pastikan adapter VMnet1 berada di subnet yang sama, misalnya \`192.168.10.2/26\`, lalu buka di browser:

\`\`\`text
https://192.168.10.5
\`\`\`

Peringatan sertifikat self-signed adalah normal; lanjutkan dan login dengan \`root\`.

### 4. Menambah datastore

Jika disk belum menjadi datastore: **Storage > Datastores > New datastore > Create new VMFS datastore**, beri nama \`datastore1\`, pilih disk, gunakan seluruh ruang.

### 5. Mengunggah ISO Debian

**Storage > datastore1 > Datastore browser > Create directory** \`iso\`, masuk folder tersebut, klik **Upload**, pilih ISO Debian 12.

### 6. Membuat vSwitch dan Port Group

- **Networking > Virtual switches > Add standard virtual switch**: nama \`vSwitch-LAB\`, pilih uplink \`vmnic1\` bila ada adapter kedua.
- **Networking > Port groups > Add port group**: nama \`LAN-LAB\`, VLAN ID \`0\`, virtual switch \`vSwitch-LAB\`.

Secara bawaan ESXi sudah memiliki \`vSwitch0\` dengan port group \`VM Network\` dan \`Management Network\`, sehingga untuk lab sederhana Anda dapat memakai \`VM Network\`.

### 7. Membuat VM Debian

**Virtual Machines > Create / Register VM > Create a new virtual machine**:

| Pengaturan | Nilai |
|---|---|
| Guest OS family / version | Linux / Debian GNU/Linux 12 (64-bit) |
| Storage | \`datastore1\` |
| CPU / Memory | 1 vCPU / 1024 MB |
| Hard disk | 20 GB, Thin provisioned |
| Network adapter | \`LAN-LAB\` atau \`VM Network\` |
| CD/DVD | Datastore ISO file, pilih ISO Debian |

Nyalakan VM, buka konsol (**Console > Launch web console**), lalu lanjutkan instalasi Debian seperti pada materi instalasi Debian.

### 8. Snapshot VM

**Actions > Snapshots > Take snapshot**, isi nama \`bersih-setelah-instal\`. Gunakan **Manage snapshots** untuk restore atau hapus.

### 9. Perintah dasar lewat SSH ke ESXi (opsional)

Aktifkan SSH: **Host > Actions > Services > Enable Secure Shell (SSH)**. Setelah itu:

\`\`\`bash
ssh root@192.168.10.5
esxcli system version get
esxcli network ip interface ipv4 get
esxcli network vswitch standard list
vim-cmd vmsvc/getallvms
\`\`\`

## Output yang Diharapkan

\`\`\`text
   Product: VMware ESXi
   Version: 8.0.x
\`\`\`

\`\`\`text
Name  IPv4 Address  IPv4 Netmask     IPv4 Broadcast  Address Type  Gateway       DHCP DNS
----  ------------  ---------------  --------------  ------------  ------------  --------
vmk0  192.168.10.5  255.255.255.192  192.168.10.63   STATIC        192.168.10.1  false
\`\`\`

Di Host Client, VM \`srv1\` berstatus *Powered on* dan konsol menampilkan installer atau login Debian.

## Kesalahan Umum

- **Lupa mengaktifkan Virtualize VT-x/EPT:** VM di dalam ESXi gagal menyala.
- **RAM ESXi terlalu kecil:** Installer gagal atau host tidak stabil. Gunakan 8 GB untuk lab.
- **Subnet adapter host tidak sama dengan management IP:** Browser tidak bisa membuka Host Client.
- **Port group tidak terhubung ke uplink yang benar:** VM tidak punya konektivitas keluar.
- **Menghapus datastore atau file VM lewat browser tanpa memeriksa:** VM menjadi *orphaned*.

## Troubleshooting

Jika Host Client tidak bisa diakses:

1. Di DCUI, jalankan **Test Management Network** dan pastikan gateway merespons.
2. Cek IP adapter VMnet1 di host dan pastikan satu subnet dengan \`192.168.10.5\`.
3. Ping \`192.168.10.5\` dari host. Jika gagal, periksa firewall host dan koneksi adapter VM ESXi.
4. Pastikan alamat URL memakai \`https://\`, bukan \`http://\`.

Jika VM di dalam ESXi tidak mau menyala, cek ulang opsi virtualisasi pada VM ESXi di Workstation dan pastikan fitur Hyper-V di Windows tidak bentrok.

## Latihan Praktik

1. Pasang ESXi nested dengan IP management \`192.168.10.5/26\` dan hostname \`esxi01\`.
2. Buat port group \`LAN-LAB\` dan VM Debian \`srv1\` yang terhubung ke port group tersebut.
3. Ambil snapshot VM, ubah konfigurasi, lalu kembalikan snapshot dan jelaskan hasilnya.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan ESXi dan VMware Workstation
- [ ] Saya dapat mengatur management network ESXi lewat DCUI
- [ ] Saya dapat membuat datastore, port group, dan VM Debian di Host Client
- [ ] Saya dapat mengambil dan mengembalikan snapshot VM
`,"../content/linux/setup-vmware-workstation.md":`---
title: Setup VMware Workstation untuk Lab Linux dan Network
month: 2026-12
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: PC/laptop dengan CPU mendukung virtualisasi (Intel VT-x atau AMD-V), RAM minimal 8 GB, dan ruang disk kosong minimal 60 GB
summary: Memasang VMware Workstation, mengatur Virtual Network Editor (Bridged, NAT, Host-only), membuat VM Debian, serta memakai snapshot dan clone untuk lab.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi hypervisor Tipe 2 dan perbedaannya dengan hypervisor Tipe 1 (ESXi).
- Memasang VMware Workstation dan memastikan virtualisasi hardware aktif.
- Memilih mode jaringan VM (Bridged, NAT, Host-only, LAN Segment) sesuai kebutuhan topologi.
- Membuat VM Debian Server dengan spesifikasi yang tepat, lalu memakai snapshot dan clone.

## Prasyarat

- Laptop/PC dengan fitur virtualisasi aktif di BIOS/UEFI (**Intel VT-x** atau **AMD-V**).
- RAM minimal 8 GB (disarankan 16 GB bila menjalankan beberapa VM sekaligus).
- File ISO Debian 12 (disarankan \`netinst\` atau DVD-1).
- Installer VMware Workstation. Lisensi dan cara unduh mengikuti kebijakan Broadcom saat ini, jadi periksa portal resmi VMware by Broadcom.

## Penjelasan Konsep

**Hypervisor** adalah perangkat lunak yang membagi sumber daya fisik (CPU, RAM, disk, NIC) menjadi beberapa mesin virtual (VM). Ada dua tipe:

| Tipe | Contoh | Berjalan di atas | Penggunaan |
|---|---|---|---|
| Tipe 1 (bare-metal) | VMware ESXi, Proxmox | Langsung di hardware | Server produksi dan lab server |
| Tipe 2 (hosted) | VMware Workstation, VirtualBox | Sistem operasi host (Windows/Linux) | Lab di laptop peserta |

Untuk latihan ITNSA, Workstation dipakai karena praktis: semua topologi (Debian + router virtual) bisa dijalankan di satu laptop.

VMware Workstation menyediakan **jaringan virtual** lewat *Virtual Network Editor*:

| Mode | VMnet default | Perilaku | Kapan dipakai |
|---|---|---|---|
| Bridged | VMnet0 | VM tampil sebagai perangkat di LAN fisik yang sama dengan host | VM perlu diakses perangkat lain di jaringan fisik |
| NAT | VMnet8 | VM berbagi internet host lewat NAT, jaringannya terpisah | VM butuh internet untuk \`apt\` |
| Host-only | VMnet1 | VM hanya bisa berkomunikasi dengan host dan VM lain di VMnet yang sama | Lab tertutup tanpa internet |
| LAN Segment | per-VM | Segmen privat antar VM tanpa melibatkan host | Topologi multi-VM terisolasi |

> [!NOTE]
> Pada lomba, topologi biasanya tertutup. Biasakan memakai **Host-only atau LAN Segment** untuk jaringan lab, dan tambahkan satu adapter **NAT** hanya saat perlu mengunduh paket.

## Contoh Praktis

Skenario lab Desember:

- VM \`srv1\` (Debian 12) dengan dua adapter: adapter 1 NAT (untuk \`apt\`), adapter 2 Host-only \`VMnet1\` (jaringan lab \`192.168.10.0/26\`).
- Host Windows/Linux Anda berperan sebagai PC client yang melakukan SSH ke \`srv1\`.

## Perintah dan Konfigurasi

### 1. Memastikan virtualisasi aktif

Di Windows, buka **Task Manager > Performance > CPU** dan cek \`Virtualization: Enabled\`. Jika \`Disabled\`, aktifkan Intel VT-x / AMD-V (SVM Mode) di BIOS/UEFI.

Di host Linux:

\`\`\`bash
grep -Ec '(vmx|svm)' /proc/cpuinfo
\`\`\`

Hasil lebih dari \`0\` berarti CPU mendukung virtualisasi.

> [!WARNING]
> Di Windows, fitur **Hyper-V**, **Virtual Machine Platform**, dan **Windows Hypervisor Platform** dapat bentrok dengan VM nested atau menurunkan performa Workstation. Jika VM gagal menyala dengan pesan terkait Hyper-V, nonaktifkan fitur tersebut lalu reboot.

### 2. Instalasi VMware Workstation

1. Jalankan installer sebagai Administrator, lalu ikuti wizard sampai selesai.
2. Reboot jika diminta.
3. Buka Workstation dan pilih mode lisensi sesuai yang Anda miliki.

### 3. Mengatur Virtual Network Editor

Buka **Edit > Virtual Network Editor > Change Settings** (butuh hak Administrator).

1. Pilih \`VMnet1\` (Host-only), centang **Connect a host virtual adapter to this network**.
2. **Matikan** opsi **Use local DHCP service to distribute IP address to VMs** agar tidak bentrok dengan DHCP server lab Anda.
3. Ubah **Subnet IP** menjadi \`192.168.10.0\` dan **Subnet mask** \`255.255.255.192\` sesuai rencana subnetting.
4. Biarkan \`VMnet8\` (NAT) memakai DHCP bawaan untuk akses internet.

### 4. Membuat VM Debian Server

Pilih **File > New Virtual Machine > Custom (advanced)**, lalu isi:

| Pengaturan | Nilai yang disarankan |
|---|---|
| Guest OS | Linux, versi Debian 12.x 64-bit |
| vCPU | 1-2 |
| RAM | 1024-2048 MB |
| Disk | 20 GB, SCSI/NVMe, *Store as a single file* tidak wajib |
| Network Adapter 1 | NAT |
| Network Adapter 2 (tambahkan setelahnya) | Host-only (\`VMnet1\`) |
| CD/DVD | Use ISO image, arahkan ke ISO Debian |

Setelah VM dibuat, tambahkan adapter kedua lewat **VM > Settings > Add > Network Adapter**.

### 5. Snapshot dan Clone

- **Snapshot**: \`VM > Snapshot > Take Snapshot\` sebelum mengubah konfigurasi besar (misalnya firewall atau LVM). Jika konfigurasi rusak, gunakan **Revert to Snapshot**.
- **Clone**: \`VM > Manage > Clone\`, pilih **Create a full clone** untuk membuat server kedua (misalnya \`srv2\`) dari \`srv1\` yang sudah dasar.

> [!TIP]
> Buat snapshot bernama \`bersih-setelah-instal\` tepat setelah Debian selesai dipasang. Snapshot ini menghemat waktu saat Anda ingin mengulang lab dari nol.

### 6. Mengecek nama interface di dalam VM

Adapter virtual default Workstation membuat interface bernama berbeda tergantung tipe NIC:

\`\`\`bash
ip link
\`\`\`

Biasanya terlihat \`ens33\` (NIC e1000) atau \`ens160\` (NIC vmxnet3). Pakai nama yang muncul di VM Anda pada file \`/etc/network/interfaces\`.

## Output yang Diharapkan

\`\`\`text
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN
2: ens33: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
3: ens36: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP
\`\`\`

Dua adapter muncul: satu untuk NAT dan satu untuk Host-only. Dari host, adapter \`VMware Network Adapter VMnet1\` memiliki IP dalam subnet \`192.168.10.0/26\`.

## Kesalahan Umum

- **DHCP bawaan VMnet1 tetap aktif:** VM lab mendapat IP dari VMware, bukan dari DHCP server yang sedang dibangun, sehingga hasil uji menyesatkan.
- **Memakai Bridged di jaringan sekolah:** IP VM bentrok atau diblokir oleh jaringan fisik. Gunakan Host-only atau NAT untuk lab.
- **Alokasi RAM berlebihan:** Total RAM semua VM melebihi RAM host membuat laptop lambat dan VM crash.
- **Mengira nama interface selalu \`ens33\`:** Nama berubah mengikuti tipe NIC dan urutan slot PCI. Selalu cek dengan \`ip link\`.
- **Tidak membuat snapshot:** Konfigurasi yang salah memaksa instal ulang VM.

## Troubleshooting

Jika VM tidak bisa berkomunikasi dengan host:

1. Pastikan adapter VM terhubung (\`Connected\` dan \`Connect at power on\` tercentang pada Settings).
2. Di Windows, cek adapter \`VMware Network Adapter VMnet1\` aktif dan IP-nya sesuai subnet lab.
3. Pastikan IP VM berada dalam subnet yang sama dengan adapter host VMnet1.
4. Cek firewall host; izinkan ICMP atau SSH dari jaringan VMnet1.
5. Jika VMware tidak mau menyala dengan error virtualisasi, periksa kembali BIOS dan fitur Hyper-V.

## Latihan Praktik

1. Atur \`VMnet1\` ke subnet \`192.168.10.0/26\` tanpa DHCP, lalu buktikan dengan \`ipconfig\` atau \`ip address\` di host.
2. Buat VM kosong dengan dua adapter (NAT dan Host-only) dan ambil snapshot sebelum instalasi.
3. Clone VM tersebut sebagai \`srv2\`, lalu jelaskan mengapa clone perlu mengganti hostname dan MAC address.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan perbedaan hypervisor Tipe 1 dan Tipe 2
- [ ] Saya dapat memilih mode jaringan VM yang tepat untuk suatu topologi
- [ ] Saya dapat mengatur Virtual Network Editor tanpa DHCP bawaan
- [ ] Saya dapat membuat snapshot dan clone VM
`,"../content/linux/storage-partisi-mount-fstab.md":`---
title: Manajemen Storage, Partisi, Mount, dan fstab
month: 2027-01
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: Manajemen proses dan systemd, permission Linux, snapshot VM sudah dibuat
summary: Menambah disk baru di Debian, membuat partisi dengan fdisk, membuat filesystem ext4, mount manual dan otomatis lewat /etc/fstab dengan UUID, serta memeriksa pemakaian disk.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengenali perangkat blok (disk dan partisi) dengan \`lsblk\` dan \`blkid\`.
- Membuat partisi dengan \`fdisk\` dan filesystem dengan \`mkfs.ext4\`.
- Melakukan mount manual dan mount otomatis lewat \`/etc/fstab\` memakai UUID.
- Memantau pemakaian disk dan memperbaiki kesalahan fstab yang membuat boot gagal.

## Prasyarat

- Materi Manajemen Proses dan systemd.
- VM Debian dengan satu disk tambahan kosong (VMware: VM > Settings > Add > Hard Disk, 5 GB).
- Snapshot VM sudah diambil sebelum latihan.

## Penjelasan Konsep

Disk di Linux muncul sebagai file perangkat di \`/dev\`. Penamaan umum:

| Nama | Arti |
|---|---|
| \`/dev/sda\`, \`/dev/sdb\` | Disk SCSI/SATA pertama, kedua |
| \`/dev/sda1\` | Partisi pertama pada \`sda\` |
| \`/dev/nvme0n1p1\` | Partisi pertama pada disk NVMe |

Urutan menyiapkan disk baru: **partisi, filesystem, mount**.

| Tahap | Alat | Hasil |
|---|---|---|
| Partisi | \`fdisk\` / \`parted\` | Pembagian ruang disk |
| Filesystem | \`mkfs.ext4\` | Struktur penyimpanan file |
| Mount | \`mount\` / \`fstab\` | Penempatan ke pohon direktori |

File \`/etc/fstab\` berisi daftar filesystem yang di-mount saat boot. Setiap baris memiliki 6 kolom:

\`\`\`text
<device>   <mount point>   <type>   <options>   <dump>   <pass>
\`\`\`

Gunakan **UUID**, bukan \`/dev/sdb1\`, karena nama perangkat dapat berubah antar boot.

## Contoh Praktis

Server \`srv1\` mendapat disk kedua 5 GB. Disk dipakai untuk data web di \`/data\`. Partisi harus ter-mount otomatis setiap boot.

## Perintah dan Konfigurasi

### 1. Mengenali disk

\`\`\`bash
lsblk
lsblk -f
blkid
fdisk -l /dev/sdb
df -hT
\`\`\`

### 2. Membuat partisi dengan fdisk

\`\`\`bash
fdisk /dev/sdb
\`\`\`

Urutan tombol di dalam \`fdisk\`:

| Tombol | Fungsi |
|---|---|
| \`g\` | Membuat tabel partisi GPT baru |
| \`n\` | Partisi baru (Enter untuk nilai bawaan) |
| \`p\` | Menampilkan tabel partisi |
| \`w\` | Menulis perubahan dan keluar |
| \`q\` | Keluar tanpa menyimpan |

Perubahan baru ditulis ke disk setelah \`w\`. Muat ulang tabel bila perlu:

\`\`\`bash
partprobe /dev/sdb
lsblk /dev/sdb
\`\`\`

> [!WARNING]
> Pastikan nama disk benar (\`lsblk\`) sebelum menjalankan \`fdisk\` atau \`mkfs\`. Salah disk berarti data hilang.

### 3. Membuat filesystem

\`\`\`bash
mkfs.ext4 -L DATA /dev/sdb1
blkid /dev/sdb1
\`\`\`

### 4. Mount manual

\`\`\`bash
mkdir -p /data
mount /dev/sdb1 /data
df -hT /data
umount /data
\`\`\`

### 5. Mount otomatis lewat fstab

Ambil UUID:

\`\`\`bash
blkid -s UUID -o value /dev/sdb1
\`\`\`

Tambahkan baris di \`/etc/fstab\` (ganti UUID dengan hasil Anda):

\`\`\`text
UUID=11111111-2222-3333-4444-555555555555  /data  ext4  defaults  0  2
\`\`\`

Uji sebelum reboot:

\`\`\`bash
umount /data
mount -a
df -hT /data
findmnt --verify
\`\`\`

> [!IMPORTANT]
> Selalu jalankan \`mount -a\` setelah mengedit \`fstab\`. Baris yang salah dapat membuat server masuk emergency mode saat boot.

### 6. Opsi mount berguna

| Opsi | Fungsi |
|---|---|
| \`defaults\` | rw, suid, dev, exec, auto, nouser, async |
| \`noexec\` | Melarang eksekusi program dari partisi |
| \`ro\` | Hanya baca |
| \`nofail\` | Boot tidak gagal bila disk tidak ada |

### 7. Swap dan pemakaian disk

\`\`\`bash
free -h
swapon --show
du -sh /var/log
du -h --max-depth=1 /var | sort -h
df -h
\`\`\`

Membuat swap file:

\`\`\`bash
fallocate -l 512M /swapfile
chmod 600 /swapfile
mkswap /swapfile
swapon /swapfile
\`\`\`

Baris fstab untuk swap file:

\`\`\`text
/swapfile  none  swap  sw  0  0
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ lsblk
NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
sda      8:0    0   20G  0 disk
|-sda1   8:1    0   19G  0 part /
sdb      8:16   0    5G  0 disk
\`-sdb1   8:17   0    5G  0 part /data
\`\`\`

\`\`\`text
$ df -hT /data
Filesystem     Type  Size  Used Avail Use% Mounted on
/dev/sdb1      ext4  4.9G   24K  4.6G   1% /data
\`\`\`

## Kesalahan Umum

- **Memakai \`/dev/sdb1\` di fstab:** Nama bisa berubah. Gunakan UUID.
- **Tidak menguji \`mount -a\`:** Baris salah baru ketahuan saat boot gagal.
- **Membuat filesystem pada disk yang salah:** Data lama terhapus.
- **Mount ke direktori yang belum ada:** Muncul \`mount point does not exist\`.
- **Lupa \`chmod 600\` pada swap file:** Muncul peringatan permission tidak aman.
- **Salah kolom \`pass\`:** Root bernilai \`1\`, partisi lain \`2\`, swap dan non-fsck \`0\`.

## Troubleshooting

Jika server masuk emergency mode setelah reboot:

1. Login root lewat konsol, jalankan \`journalctl -xb\` dan cari baris error mount.
2. Periksa \`/etc/fstab\`: UUID salah, titik mount tidak ada, atau tipe filesystem keliru.
3. Beri tanda \`#\` pada baris bermasalah, atau tambahkan \`nofail\`.
4. Jalankan \`systemctl daemon-reload\` lalu \`mount -a\`, kemudian \`reboot\`.

Jika \`umount\` menolak (\`target is busy\`): jalankan \`lsof +f -- /data\` atau \`fuser -vm /data\`, keluar dari direktori tersebut, lalu ulangi.

## Latihan Praktik

1. Tambahkan disk 5 GB, buat satu partisi GPT, format ext4 berlabel \`DATA\`.
2. Mount ke \`/data\` secara permanen memakai UUID dan buktikan setelah \`reboot\`.
3. Buat swap file 512 MB yang aktif otomatis saat boot.
4. Temukan tiga direktori terbesar di \`/var\` dengan \`du\`.

## Checklist Pengetahuan

- [ ] Saya dapat mengenali disk dan partisi dengan \`lsblk\` dan \`blkid\`
- [ ] Saya dapat membuat partisi, filesystem, dan mount manual
- [ ] Saya dapat mengatur fstab dengan UUID dan mengujinya dengan \`mount -a\`
- [ ] Saya dapat memulihkan server yang gagal boot karena fstab
`,"../content/linux/user-group-dan-permission.md":"---\ntitle: Manajemen User, Group, dan Permission File\nmonth: 2026-12\norder: 6\ndifficulty: Pemula\nduration: 45 menit\nprerequisites: Perintah CLI dasar dan filesystem Linux (materi CLI, Filesystem, dan APT)\nsummary: Mengelola user dan group, memahami permission rwx, ownership, SUID/SGID/sticky bit, serta mengatur sudo untuk administrasi server.\n---\n\n## Tujuan Belajar\n\nSetelah mempelajari sub bab ini, peserta diharapkan mampu:\n\n- Membuat, mengubah, mengunci, dan menghapus user serta group.\n- Membaca dan mengatur permission file dengan notasi simbolik dan oktal.\n- Mengubah ownership file dan direktori dengan `chown` dan `chgrp`.\n- Memberi hak administrasi terbatas melalui `sudo`.\n\n## Prasyarat\n\n- Dapat login sebagai `root` atau user dengan hak `sudo`.\n- Memahami struktur direktori Linux dan perintah dasar CLI.\n\n## Penjelasan Konsep\n\nSetiap file di Linux memiliki **pemilik (user)**, **kelompok (group)**, dan **permission** untuk tiga kategori: pemilik (`u`), grup (`g`), dan lainnya (`o`).\n\n| Permission | Simbol | Nilai oktal | Pada file | Pada direktori |\n|---|---|---|---|---|\n| Read | `r` | 4 | Membaca isi | Melihat daftar isi |\n| Write | `w` | 2 | Mengubah isi | Membuat/menghapus file di dalamnya |\n| Execute | `x` | 1 | Menjalankan file | Masuk ke direktori (`cd`) |\n\nContoh `-rwxr-x---` berarti: pemilik `rwx` (7), grup `r-x` (5), lainnya `---` (0), jadi oktal `750`.\n\nInformasi akun disimpan pada:\n\n| File | Isi |\n|---|---|\n| `/etc/passwd` | Daftar user, UID, GID, home, shell |\n| `/etc/shadow` | Hash password (hanya terbaca `root`) |\n| `/etc/group` | Daftar group dan anggotanya |\n| `/etc/sudoers` | Aturan hak `sudo` |\n\n## Contoh Praktis\n\nSkenario server kantor: dibuat group `webdev` dan `guru`. User `budi` dan `sari` masuk `webdev`. Direktori `/srv/proyek` hanya boleh diakses anggota `webdev` (baca, tulis, masuk), sedangkan user lain tidak boleh melihat isinya. User `peserta` diberi hak `sudo`.\n\n## Perintah dan Konfigurasi\n\n### 1. Mengelola user\n\n```bash\nadduser budi\nuseradd -m -s /bin/bash sari\npasswd sari\nusermod -aG sudo peserta\nusermod -L budi\nusermod -U budi\nuserdel -r budi\nid peserta\nlast -n 5\n```\n\n| Perintah | Fungsi |\n|---|---|\n| `adduser` | Membuat user secara interaktif (disarankan di Debian) |\n| `useradd -m -s` | Membuat user non-interaktif dengan home dan shell |\n| `usermod -aG` | Menambah user ke group tambahan (`-a` wajib agar tidak menimpa) |\n| `usermod -L` / `-U` | Mengunci / membuka akun |\n| `userdel -r` | Menghapus user beserta home |\n\n> [!WARNING]\n> `usermod -G grup` tanpa `-a` **menggantikan** seluruh group tambahan user. Selalu gunakan `-aG` saat menambah group.\n\n### 2. Mengelola group\n\n```bash\ngroupadd webdev\ngroupadd guru\nusermod -aG webdev budi\nusermod -aG webdev sari\ngpasswd -d budi webdev\ngetent group webdev\ngroupdel guru\n```\n\n### 3. Membaca dan mengubah permission\n\n```bash\nls -l /srv/proyek\nchmod 750 /srv/proyek\nchmod u+x,g-w,o-rwx skrip.sh\nchmod -R 770 /srv/proyek\n```\n\nNotasi simbolik: `u` (user), `g` (group), `o` (others), `a` (semua); operator `+`, `-`, `=`.\n\n### 4. Mengubah ownership\n\n```bash\nmkdir -p /srv/proyek\nchown root:webdev /srv/proyek\nchown -R budi:webdev /srv/proyek/isi\nchgrp webdev /srv/proyek\n```\n\n### 5. Permission khusus\n\n| Bit | Oktal | Efek | Contoh |\n|---|---|---|---|\n| SUID | 4000 | Program berjalan dengan hak pemilik file | `/usr/bin/passwd` |\n| SGID | 2000 | Pada direktori, file baru mewarisi group direktori | Folder bersama tim |\n| Sticky | 1000 | Hanya pemilik file yang boleh menghapus isi direktori | `/tmp` |\n\nFolder bersama tim agar file baru otomatis memakai group `webdev`:\n\n```bash\nchmod 2770 /srv/proyek\nls -ld /srv/proyek\n```\n\n### 6. umask\n\n`umask` menentukan permission bawaan file baru. Nilai `022` menghasilkan file `644` dan direktori `755`. Nilai `027` menghasilkan file `640` dan direktori `750`.\n\n```bash\numask\numask 027\n```\n\n### 7. sudo\n\nEdit aturan dengan aman:\n\n```bash\nvisudo\n```\n\nContoh baris pada `/etc/sudoers.d/peserta` (buat dengan `visudo -f /etc/sudoers.d/peserta`):\n\n```text\npeserta ALL=(ALL:ALL) ALL\n```\n\nUntuk membatasi hanya perintah tertentu:\n\n```text\nsari ALL=(root) /usr/bin/systemctl restart nginx\n```\n\n> [!TIP]\n> Selalu gunakan `visudo`. Salah ketik pada `/etc/sudoers` bisa mengunci semua akses `sudo` dan baru dapat dipulihkan dari mode root atau recovery.\n\n### 8. Kebijakan password dan masa berlaku akun\n\n```bash\nchage -l sari\nchage -M 90 -W 7 sari\nchage -E 2027-06-30 sari\n```\n\n## Output yang Diharapkan\n\n```text\n$ ls -ld /srv/proyek\ndrwxrws--- 2 root webdev 4096 Dec 19 12:30 /srv/proyek\n```\n\n```text\n$ id sari\nuid=1002(sari) gid=1002(sari) groups=1002(sari),1003(webdev)\n```\n\nHuruf `s` pada posisi eksekusi grup menandakan SGID aktif. User di luar group `webdev` yang menjalankan `ls /srv/proyek` mendapat `Permission denied`.\n\n## Kesalahan Umum\n\n- **Memakai `chmod 777`:** Semua orang dapat mengubah file. Berikan hak seminimal yang diperlukan.\n- **Lupa `-a` pada `usermod -G`:** User kehilangan group lain, termasuk `sudo`.\n- **Permission direktori tanpa `x`:** User tidak bisa `cd` walaupun punya `r`.\n- **User sudah ditambahkan ke group tetapi belum login ulang:** Keanggotaan group baru berlaku setelah sesi baru.\n- **Mengedit `/etc/sudoers` langsung dengan editor biasa:** Risiko sintaks salah dan `sudo` rusak.\n- **`chown -R` pada path yang salah:** Dapat merusak kepemilikan sistem. Periksa path sebelum menjalankan.\n\n## Troubleshooting\n\nJika user tidak bisa mengakses direktori atau file:\n\n1. Jalankan `id namauser` dan pastikan group yang dibutuhkan ada.\n2. Cek `ls -ld` pada direktori tujuan **dan semua direktori induknya** (setiap tingkat butuh `x`).\n3. Cek `namei -l /srv/proyek/isi/file.txt` untuk melihat permission di setiap tingkat path.\n4. Jika user baru ditambahkan ke group, minta login ulang atau jalankan `newgrp webdev`.\n5. Jika `sudo` menolak, cek `sudo -l -U namauser` dan isi `/etc/sudoers.d/`.\n\n## Latihan Praktik\n\n1. Buat group `webdev` dan user `budi` serta `sari` sebagai anggotanya.\n2. Buat `/srv/proyek` dengan pemilik `root`, group `webdev`, permission `2770`. Buktikan `budi` dapat menulis file di dalamnya dan user lain ditolak.\n3. Beri user `peserta` hak `sudo` penuh, dan beri `sari` hak `sudo` hanya untuk `systemctl restart ssh`.\n4. Atur akun `sari` agar password kedaluwarsa tiap 60 hari dan akun berakhir pada 30 Juni 2027.\n\n## Checklist Pengetahuan\n\n- [ ] Saya dapat membaca permission `rwx` dan mengonversinya ke oktal\n- [ ] Saya dapat membuat user dan group serta menambah user ke group dengan benar\n- [ ] Saya dapat mengatur ownership dan SGID pada direktori bersama\n- [ ] Saya dapat mengatur `sudo` dengan aman menggunakan `visudo`\n","../content/linux/web-server-virtual-host.md":`---
title: Web Server Nginx dan Apache dengan Virtual Host
month: 2027-02
order: 3
difficulty: Menengah
duration: 55 menit
prerequisites: DNS BIND9, manajemen layanan systemd, permission Linux
summary: Memasang Nginx dan Apache, membuat beberapa situs dengan name-based virtual host, mengatur document root dan permission, serta menguji dengan curl dan DNS internal.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja HTTP dan konsep virtual host berbasis nama.
- Memasang dan mengonfigurasi Nginx serta Apache.
- Membuat dua situs atau lebih pada satu server dengan document root terpisah.
- Memvalidasi konfigurasi dan menguji dengan \`curl\` dan browser.

## Prasyarat

- Materi DNS BIND9 (record \`www.lks.local\` dan \`web.lks.local\` sudah ada).
- Server Debian \`srv1\` dengan IP statis \`192.168.10.10/26\`.

## Penjelasan Konsep

**Web server** melayani permintaan HTTP pada port **TCP 80** (HTTPS pada **443**). **Virtual host** memungkinkan satu server dan satu IP melayani banyak situs. Server memilih situs berdasarkan header \`Host\` pada permintaan.

| Aspek | Nginx | Apache (apache2) |
|---|---|---|
| Paket | \`nginx\` | \`apache2\` |
| Konfigurasi situs | \`/etc/nginx/sites-available/\` | \`/etc/apache2/sites-available/\` |
| Aktivasi situs | symlink ke \`sites-enabled/\` | \`a2ensite\` |
| Uji sintaks | \`nginx -t\` | \`apache2ctl configtest\` |
| Muat ulang | \`systemctl reload nginx\` | \`systemctl reload apache2\` |
| Log | \`/var/log/nginx/\` | \`/var/log/apache2/\` |
| Document root bawaan | \`/var/www/html\` | \`/var/www/html\` |

> [!IMPORTANT]
> Nginx dan Apache sama-sama memakai port 80. Jalankan **salah satu** pada IP dan port yang sama, atau ubah port salah satunya. Bagian Nginx dan Apache di bawah dipakai sebagai alternatif, bukan untuk dijalankan bersamaan.

## Contoh Praktis

Server \`srv1\` melayani dua situs:

| Situs | Nama | Document root |
|---|---|---|
| Sekolah | \`www.lks.local\` | \`/var/www/sekolah\` |
| Perpustakaan | \`web.lks.local\` | \`/var/www/perpus\` |

Kedua nama sudah mengarah ke \`192.168.10.10\` lewat DNS.

## Perintah dan Konfigurasi

### 1. Menyiapkan document root

\`\`\`bash
mkdir -p /var/www/sekolah /var/www/perpus
echo "<h1>Situs Sekolah</h1>" > /var/www/sekolah/index.html
echo "<h1>Situs Perpustakaan</h1>" > /var/www/perpus/index.html
chown -R www-data:www-data /var/www/sekolah /var/www/perpus
chmod -R 755 /var/www/sekolah /var/www/perpus
\`\`\`

### 2. Opsi A: Nginx

\`\`\`bash
apt update
apt install -y nginx
systemctl enable --now nginx
\`\`\`

Buat \`/etc/nginx/sites-available/sekolah\`:

\`\`\`text
server {
    listen 80;
    server_name www.lks.local;
    root /var/www/sekolah;
    index index.html;
    access_log /var/log/nginx/sekolah.access.log;
    error_log  /var/log/nginx/sekolah.error.log;
    location / {
        try_files $uri $uri/ =404;
    }
}
\`\`\`

Buat \`/etc/nginx/sites-available/perpus\`:

\`\`\`text
server {
    listen 80;
    server_name web.lks.local;
    root /var/www/perpus;
    index index.html;
    access_log /var/log/nginx/perpus.access.log;
    error_log  /var/log/nginx/perpus.error.log;
}
\`\`\`

Aktifkan dan terapkan:

\`\`\`bash
ln -s /etc/nginx/sites-available/sekolah /etc/nginx/sites-enabled/
ln -s /etc/nginx/sites-available/perpus /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
\`\`\`

### 3. Opsi B: Apache

\`\`\`bash
apt update
apt install -y apache2
systemctl enable --now apache2
\`\`\`

Buat \`/etc/apache2/sites-available/sekolah.conf\`:

\`\`\`text
<VirtualHost *:80>
    ServerName www.lks.local
    DocumentRoot /var/www/sekolah
    ErrorLog \${APACHE_LOG_DIR}/sekolah.error.log
    CustomLog \${APACHE_LOG_DIR}/sekolah.access.log combined
    <Directory /var/www/sekolah>
        Require all granted
    </Directory>
</VirtualHost>
\`\`\`

Buat \`/etc/apache2/sites-available/perpus.conf\`:

\`\`\`text
<VirtualHost *:80>
    ServerName web.lks.local
    DocumentRoot /var/www/perpus
    ErrorLog \${APACHE_LOG_DIR}/perpus.error.log
    CustomLog \${APACHE_LOG_DIR}/perpus.access.log combined
    <Directory /var/www/perpus>
        Require all granted
    </Directory>
</VirtualHost>
\`\`\`

Aktifkan dan terapkan:

\`\`\`bash
a2ensite sekolah.conf perpus.conf
a2dissite 000-default.conf
apache2ctl configtest
systemctl reload apache2
\`\`\`

### 4. Pengujian

Dari server atau client yang memakai DNS lab:

\`\`\`bash
curl -s http://www.lks.local
curl -s http://web.lks.local
curl -I http://www.lks.local
curl -s -H "Host: web.lks.local" http://192.168.10.10
ss -tlnp | grep :80
\`\`\`

Jika DNS belum siap, uji dengan header \`Host\` seperti perintah ketiga, atau tambahkan entri sementara di \`/etc/hosts\`.

### 5. Log

\`\`\`bash
tail -f /var/log/nginx/sekolah.access.log
tail -f /var/log/apache2/sekolah.access.log
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ curl -s http://www.lks.local
<h1>Situs Sekolah</h1>

$ curl -s http://web.lks.local
<h1>Situs Perpustakaan</h1>
\`\`\`

\`\`\`text
$ curl -I http://www.lks.local
HTTP/1.1 200 OK
Server: nginx
Content-Type: text/html
\`\`\`

Dua nama berbeda pada IP yang sama menampilkan isi berbeda, tanda virtual host berfungsi.

## Kesalahan Umum

- **Menjalankan Nginx dan Apache pada port 80 bersamaan:** Salah satu gagal start karena port bentrok.
- **Lupa membuat symlink atau \`a2ensite\`:** Situs tidak aktif.
- **Situs \`default\` tidak dinonaktifkan:** Permintaan jatuh ke halaman bawaan.
- **Permission document root salah:** Muncul \`403 Forbidden\`.
- **\`server_name\` atau \`ServerName\` tidak cocok dengan nama yang diakses:** Server menampilkan situs lain.
- **Tidak menjalankan uji sintaks sebelum reload:** Layanan gagal setelah restart.
- **Akses lewat IP langsung:** Menampilkan situs default, bukan virtual host.

## Troubleshooting

Jika situs tidak tampil benar:

1. \`systemctl status nginx\` atau \`apache2\` serta \`nginx -t\` atau \`apache2ctl configtest\`.
2. \`ss -tlnp | grep :80\` untuk melihat proses yang memakai port 80.
3. Baca log error di \`/var/log/nginx/\` atau \`/var/log/apache2/\`.
4. Cek \`ls -l /var/www/\` untuk pemilik dan permission.
5. Uji dengan \`curl -v -H "Host: nama" http://IP\` untuk memisahkan masalah DNS dan web server.
6. Pastikan firewall tidak memblokir TCP 80.

## Latihan Praktik

1. Pasang Nginx dan buat dua virtual host dengan document root berbeda.
2. Ulangi dengan Apache setelah menghentikan dan menonaktifkan Nginx.
3. Tambahkan situs ketiga \`blog.lks.local\` beserta record DNS-nya, lalu buktikan dengan \`curl\`.
4. Sengaja buat \`chmod 000\` pada document root, amati \`403\`, lalu perbaiki.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan virtual host berbasis nama
- [ ] Saya dapat membuat dua situs pada satu server dengan Nginx atau Apache
- [ ] Saya dapat memvalidasi konfigurasi sebelum reload
- [ ] Saya dapat memisahkan masalah DNS dan web server dengan curl
`,"../content/network/_modul.md":`---
title: Network Systems Administration
shortTitle: Network
difficulty: Pemula → Menengah
summary: Penguasaan konsep jaringan, pengalamatan IPv4/subnetting, switching (VLAN, STP, EtherChannel), routing (Static, OSPF), NAT, ACL, dan troubleshooting.
---

- Konsep dasar jaringan, model OSI/TCP-IP, dan media transmisi
- Pengalamatan IPv4, subnetting, dan VLSM
- Dasar Cisco IOS dan akses jarak jauh dengan SSH
- Switching dasar: VLAN, access port, dan trunking 802.1Q
- Inter-VLAN routing (Router-on-a-Stick dan SVI)
- Spanning Tree Protocol (STP/RSTP)
- EtherChannel (LACP dan PAgP)
- Static routing dan default routing
- Dynamic routing OSPF single-area
- NAT/PAT dan Access Control List (ACL)
- Keamanan jaringan dan redundansi gateway (Port Security, HSRP, VPN)
- Troubleshooting dan implementasi jaringan terintegrasi
`,"../content/network/dasar-cisco-ios-cli.md":`---
title: Dasar Cisco IOS: Mode CLI, Password, Banner, dan Simpan Konfigurasi
month: 2026-12
order: 3
difficulty: Pemula
duration: 40 menit
prerequisites: Memahami model OSI/TCP-IP dan memiliki simulator (Packet Tracer, GNS3, atau EVE-NG)
summary: Mengenal mode CLI Cisco IOS, fitur bantuan, pengamanan akses (enable secret, console, VTY), banner, enkripsi password, serta menyimpan dan memulihkan konfigurasi.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Berpindah antar mode CLI Cisco IOS dan memahami fungsi tiap mode.
- Memakai fitur bantuan CLI (\`?\`, tab, singkatan perintah).
- Mengatur hostname, password, banner, dan enkripsi password.
- Menyimpan, memverifikasi, dan menghapus konfigurasi dengan benar.

## Prasyarat

- Memahami model OSI dan perintah diagnosis dasar (materi Model OSI, TCP/IP, dan Media Jaringan).
- Router atau switch Cisco di simulator sudah bisa diakses lewat console.

## Penjelasan Konsep

Cisco IOS memiliki beberapa mode. Perintah yang tersedia bergantung pada mode aktif.

| Mode | Prompt | Cara masuk | Fungsi |
|---|---|---|---|
| User EXEC | \`Router>\` | Default saat login | Pemeriksaan terbatas |
| Privileged EXEC | \`Router#\` | \`enable\` | Semua perintah \`show\`, \`copy\`, \`reload\` |
| Global Configuration | \`Router(config)#\` | \`configure terminal\` | Konfigurasi perangkat |
| Interface Configuration | \`Router(config-if)#\` | \`interface <nama>\` | Konfigurasi interface |
| Line Configuration | \`Router(config-line)#\` | \`line console 0\` / \`line vty 0 4\` | Konfigurasi akses console dan remote |

Perangkat menyimpan dua konfigurasi:

| Konfigurasi | Lokasi | Sifat |
|---|---|---|
| \`running-config\` | RAM | Aktif sekarang, hilang saat reload |
| \`startup-config\` | NVRAM | Dimuat saat perangkat menyala |

Perubahan baru permanen setelah \`running-config\` disalin ke \`startup-config\`.

## Contoh Praktis

Router \`R1\` baru dinyalakan tanpa konfigurasi. Anda diminta memberi nama \`R1\`, mengamankan akses privileged dengan password terenkripsi, mengamankan console, memasang banner peringatan, lalu menyimpan konfigurasi.

## Perintah dan Konfigurasi

### 1. Navigasi mode dan bantuan CLI

\`\`\`text
Router>enable
Router#configure terminal
Router(config)#interface GigabitEthernet0/0
Router(config-if)#exit
Router(config)#end
Router#disable
\`\`\`

| Pintasan | Fungsi |
|---|---|
| \`?\` | Menampilkan perintah yang tersedia |
| \`Tab\` | Melengkapi perintah |
| \`conf t\` | Singkatan \`configure terminal\` |
| \`Ctrl+Z\` | Kembali ke Privileged EXEC |
| \`Ctrl+C\` | Membatalkan input |
| Panah atas | Mengulang perintah sebelumnya |
| \`show ?\` | Daftar opsi \`show\` |

### 2. Konfigurasi dasar dan pengamanan

\`\`\`text
enable
configure terminal
hostname R1
no ip domain-lookup
enable secret GantiPasswordEnable
service password-encryption

line console 0
 password GantiPasswordConsole
 login
 logging synchronous
 exec-timeout 10 0
 exit

banner motd #
Akses hanya untuk administrator berwenang.
#
end
\`\`\`

| Perintah | Fungsi |
|---|---|
| \`hostname\` | Mengganti nama perangkat |
| \`no ip domain-lookup\` | Mencegah router menunggu DNS saat salah ketik perintah |
| \`enable secret\` | Password privileged EXEC (di-hash, lebih aman dari \`enable password\`) |
| \`service password-encryption\` | Mengenkripsi password teks biasa pada konfigurasi (enkripsi lemah, tipe 7) |
| \`login\` | Mewajibkan password pada line |
| \`logging synchronous\` | Mencegah pesan log memotong ketikan |
| \`exec-timeout\` | Memutus sesi idle (menit detik) |

> [!WARNING]
> Ganti seluruh password contoh dengan milik Anda sendiri. Jangan memakai password contoh pada perangkat yang terhubung ke jaringan nyata.

### 3. Memberi deskripsi dan mengaktifkan interface

\`\`\`text
configure terminal
interface GigabitEthernet0/0
 description LAN-KE-SW1
 ip address 192.168.10.1 255.255.255.192
 no shutdown
 end
\`\`\`

### 4. Menyimpan dan mengelola konfigurasi

\`\`\`text
copy running-config startup-config
write memory
show running-config
show startup-config
erase startup-config
reload
\`\`\`

| Perintah | Fungsi |
|---|---|
| \`copy running-config startup-config\` | Menyimpan konfigurasi (sama dengan \`write memory\`) |
| \`erase startup-config\` | Menghapus konfigurasi tersimpan |
| \`reload\` | Memulai ulang perangkat |

Mencadangkan konfigurasi ke server TFTP:

\`\`\`text
copy running-config tftp:
\`\`\`

### 5. Perintah verifikasi penting

\`\`\`text
show version
show running-config
show ip interface brief
show interfaces GigabitEthernet0/0
show ip route
show users
show clock
\`\`\`

Filter keluaran yang panjang:

\`\`\`text
show running-config | section line
show running-config | include hostname
show ip interface brief | exclude unassigned
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES manual up                    up
GigabitEthernet0/1     unassigned      YES unset  administratively down down
\`\`\`

\`\`\`text
R1#show running-config | include hostname|enable
hostname R1
enable secret 5 $1$xxxx$xxxxxxxxxxxxxxxxxxxxxx
\`\`\`

Password \`enable secret\` tampil sebagai hash, bukan teks asli.

## Kesalahan Umum

- **Lupa \`copy running-config startup-config\`:** Semua konfigurasi hilang setelah \`reload\`.
- **Lupa \`no shutdown\`:** Interface tetap \`administratively down\`.
- **Lupa \`login\` pada line:** Password pada line tidak pernah diminta.
- **Memakai \`enable password\`:** Password tersimpan sebagai teks biasa. Gunakan \`enable secret\`.
- **Salah mode:** Perintah konfigurasi interface dijalankan di Global Configuration sehingga muncul \`Invalid input\`.
- **Banner tanpa delimiter yang sama:** Karakter pembuka dan penutup banner harus identik.

## Troubleshooting

Jika perintah ditolak atau konfigurasi tidak berlaku:

1. Periksa prompt untuk memastikan mode yang benar.
2. Gunakan \`?\` setelah sebagian perintah untuk melihat sintaks yang valid.
3. Pesan \`% Incomplete command\` berarti argumen kurang, \`% Invalid input detected\` berarti salah ketik atau salah mode.
4. Bandingkan \`show running-config\` dengan \`show startup-config\` untuk melihat perubahan yang belum disimpan.
5. Jika lupa password enable pada perangkat fisik, gunakan prosedur password recovery melalui ROMMON (sesuai model perangkat).

## Latihan Praktik

1. Ubah hostname router menjadi \`R-LKS01\`, pasang \`enable secret\`, dan buktikan password tidak tampil sebagai teks biasa.
2. Amankan console dengan password dan \`exec-timeout\` 5 menit, lalu uji dengan logout dan login ulang.
3. Pasang banner MOTD, lalu simpan konfigurasi dan lakukan \`reload\`. Buktikan semua pengaturan tetap ada.
4. Gunakan filter \`| section\` dan \`| include\` untuk menampilkan hanya konfigurasi line dan interface aktif.

## Checklist Pengetahuan

- [ ] Saya hafal mode CLI Cisco IOS beserta prompt dan cara masuknya
- [ ] Saya dapat mengatur hostname, enable secret, console, dan banner
- [ ] Saya paham perbedaan \`running-config\` dan \`startup-config\`
- [ ] Saya dapat memakai filter \`show\` untuk verifikasi cepat
`,"../content/network/dasar-ip-subnetting-cisco.md":`---\r
title: Subnetting dan Konfigurasi Dasar Cisco\r
month: 2026-12\r
order: 4\r
summary: Membagi jaringan /24, memberi IP pada router, dan mengaktifkan SSH.\r
---\r
\r
## Tujuan\r
\r
- Menghitung subnet dari sebuah jaringan /24\r
- Memberi IP pada interface router Cisco\r
- Mengakses router lewat SSH\r
\r
## Topologi\r
\r
![Topologi lab dasar](images/topologi-dasar.svg)\r
\r
## Subnetting\r
\r
Jaringan \`192.168.10.0/24\` dibagi menjadi 4 subnet \`/26\` (mask \`255.255.255.192\`). Tiap subnet punya 62 host.\r
\r
| Network | Host pertama | Host terakhir | Broadcast |\r
|---|---|---|---|\r
| 192.168.10.0 | .1 | .62 | .63 |\r
| 192.168.10.64 | .65 | .126 | .127 |\r
| 192.168.10.128 | .129 | .190 | .191 |\r
| 192.168.10.192 | .193 | .254 | .255 |\r
\r
## IP pada router\r
\r
Nama interface bisa berbeda pada tiap tipe router. Cek dengan \`show ip interface brief\`.\r
\r
\`\`\`text\r
enable\r
configure terminal\r
hostname R1\r
interface GigabitEthernet0/0\r
 ip address 192.168.10.1 255.255.255.192\r
 no shutdown\r
 exit\r
\`\`\`\r
\r
## Mengaktifkan SSH\r
\r
Ganti password contoh dengan milik Anda sendiri.\r
\r
\`\`\`text\r
ip domain-name lks.local\r
username admin privilege 15 secret GantiPasswordIni\r
crypto key generate rsa modulus 2048\r
ip ssh version 2\r
line vty 0 4\r
 login local\r
 transport input ssh\r
 end\r
copy running-config startup-config\r
\`\`\`\r
\r
## Verifikasi\r
\r
\`\`\`text\r
show ip interface brief\r
show ip ssh\r
\`\`\`\r
\r
Dari server: \`ssh admin@192.168.10.1\`\r
\r
## Latihan\r
\r
1. Bagi \`172.16.0.0/24\` menjadi 8 subnet. Berapa prefix dan jumlah host tiap subnet?\r
2. Bangun topologi di atas, lalu ping dari PC ke router dan server.\r
`,"../content/network/dhcp-router-dan-relay.md":`---
title: DHCP Server di Router Cisco dan DHCP Relay
month: 2027-02
order: 3
difficulty: Menengah
duration: 45 menit
prerequisites: OSPF atau static routing, Inter-VLAN routing, konsep DHCP (DORA)
summary: Mengonfigurasi DHCP pool di router Cisco, excluded-address, opsi default-router dan DNS, serta DHCP relay dengan ip helper-address agar client di subnet lain dilayani server DHCP Debian.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Mengonfigurasi router Cisco sebagai DHCP server dengan pool, exclusion, gateway, dan DNS.
- Menjelaskan mengapa broadcast DHCP tidak melewati router dan fungsi DHCP relay.
- Mengonfigurasi \`ip helper-address\` agar client dilayani server DHCP di subnet lain.
- Memverifikasi binding DHCP dan memecahkan masalah client yang tidak mendapat IP.

## Prasyarat

- Materi DHCP Server di Debian (proses DORA).
- Routing antar subnet sudah berfungsi (static atau OSPF).

## Penjelasan Konsep

Pesan DHCP Discover berupa **broadcast**, dan router tidak meneruskan broadcast. Ada dua solusi:

| Solusi | Cara kerja | Kapan dipakai |
|---|---|---|
| Router sebagai DHCP server | Pool dibuat langsung di router | Jaringan kecil, tanpa server DHCP |
| DHCP relay | Router mengubah broadcast menjadi unicast ke server DHCP | Server DHCP terpusat di subnet lain |

DHCP relay dikonfigurasi pada **interface yang menghadap client** dengan \`ip helper-address <IP-server>\`. Relay mengisi field \`giaddr\` dengan IP interface tersebut, sehingga server DHCP memilih pool subnet yang sesuai.

## Contoh Praktis

Topologi:

| Perangkat | Peran | Alamat |
|---|---|---|
| \`srv1\` (Debian) | DHCP dan DNS server | 192.168.10.10/26 (VLAN SERVER) |
| \`R1\` | Gateway semua VLAN | Gi0/0.10 \`192.168.10.1\`, Gi0/0.20 \`192.168.10.65\` |
| Client VLAN SISWA | Perlu IP otomatis | Subnet 192.168.10.64/26 |

Skenario A: \`R1\` melayani pool VLAN GURU sendiri. Skenario B: client VLAN SISWA dilayani \`srv1\` lewat relay.

## Perintah dan Konfigurasi

### 1. DHCP server di router

\`\`\`text
configure terminal
ip dhcp excluded-address 192.168.10.1 192.168.10.10
ip dhcp pool GURU
 network 192.168.10.0 255.255.255.192
 default-router 192.168.10.1
 dns-server 192.168.10.10
 domain-name lks.local
 lease 0 2
 end
\`\`\`

| Perintah | Fungsi |
|---|---|
| \`ip dhcp excluded-address\` | Alamat yang tidak boleh dibagikan (gateway dan server) |
| \`network\` | Subnet pool |
| \`default-router\` | Gateway untuk client |
| \`dns-server\` | DNS untuk client |
| \`lease 0 2\` | Lama sewa: 0 hari 2 jam |

> [!IMPORTANT]
> Konfigurasikan \`excluded-address\` **sebelum** pool aktif digunakan. Jika tidak, router dapat membagikan IP gateway atau server ke client dan menyebabkan konflik alamat.

### 2. DHCP relay

Pada interface router yang menghadap client VLAN SISWA:

\`\`\`text
configure terminal
interface GigabitEthernet0/0.20
 ip helper-address 192.168.10.10
 end
\`\`\`

Server Debian harus memiliki deklarasi subnet \`192.168.10.64/26\` pada \`dhcpd.conf\` (lihat materi DHCP Debian) dan rute kembali menuju subnet client.

> [!NOTE]
> \`ip helper-address\` juga meneruskan beberapa layanan UDP lain secara bawaan (misalnya TFTP, DNS, NetBIOS). Batasi dengan \`no ip forward-protocol udp <port>\` bila perlu.

### 3. Client

Client Cisco (PC virtual) atau Debian dengan interface DHCP:

\`\`\`bash
dhclient -v ens33
ip -br address
\`\`\`

### 4. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ip dhcp binding
show ip dhcp pool
show ip dhcp conflict
show ip dhcp server statistics
show running-config interface GigabitEthernet0/0.20
\`\`\`

Menghapus binding atau konflik saat latihan:

\`\`\`text
clear ip dhcp binding *
clear ip dhcp conflict *
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip dhcp binding
IP address       Client-ID/Hardware address   Lease expiration        Type
192.168.10.11    0100.0c29.aabb.cc            Dec 19 2026 02:00 PM    Automatic
\`\`\`

\`\`\`text
R1#show ip dhcp pool
Pool GURU :
 Current index        IP address range                    Leased addresses
 192.168.10.11        192.168.10.1 - 192.168.10.62        1
\`\`\`

Pada skenario relay, log \`srv1\` (\`journalctl -u isc-dhcp-server\`) memperlihatkan permintaan \`via 192.168.10.65\` yang menandakan relay bekerja.

## Kesalahan Umum

- **Lupa \`excluded-address\`:** Gateway atau server dibagikan ke client sehingga terjadi konflik IP.
- **\`ip helper-address\` dipasang di interface yang salah:** Harus di sisi client, bukan di sisi server.
- **Subnet client tidak dideklarasikan di server DHCP:** Server mengabaikan permintaan relay.
- **Server DHCP tidak punya rute kembali ke subnet client:** Offer tidak sampai.
- **Dua DHCP server aktif pada segmen yang sama:** Client menerima IP dari server yang salah.
- **Pool tidak cocok dengan IP interface router:** Router tidak melayani pool tersebut.
- **Lupa menyimpan konfigurasi:** Pool hilang setelah reload.

## Troubleshooting

Jika client tidak mendapat IP:

1. Pastikan client berada di VLAN dan subnet yang benar (\`show vlan brief\`).
2. Pastikan relay ada pada interface yang menghadap client: \`show running-config interface <if>\`.
3. Pastikan router dapat ping server DHCP: \`ping 192.168.10.10\`.
4. Pantau di server: \`tcpdump -ni ens33 port 67 or port 68\`.
5. Cek \`show ip dhcp conflict\` dan \`show ip dhcp pool\` untuk pool yang habis.
6. Pada server Debian, baca \`journalctl -u isc-dhcp-server\` untuk pesan \`no free leases\` atau \`unknown subnet\`.
7. Gunakan \`debug ip dhcp server events\` sebentar saja, lalu matikan dengan \`undebug all\`.

## Latihan Praktik

1. Buat DHCP pool di router untuk VLAN GURU dengan excluded-address untuk gateway dan server.
2. Konfigurasikan relay agar client VLAN SISWA dilayani \`srv1\`, dan buktikan dari log server.
3. Sengaja hapus deklarasi subnet di server Debian, amati kegagalan, lalu perbaiki.
4. Jelaskan perbedaan alur paket DHCP pada skenario router-sebagai-server dan relay.

## Checklist Pengetahuan

- [ ] Saya dapat membuat DHCP pool di router Cisco dengan exclusion dan opsi
- [ ] Saya dapat menjelaskan mengapa relay diperlukan dan di mana dipasang
- [ ] Saya dapat mengonfigurasi ip helper-address dan memverifikasinya
- [ ] Saya dapat memecahkan masalah client yang tidak mendapat IP
`,"../content/network/inter-vlan-routing.md":`---
title: Inter-VLAN Routing: Router-on-a-Stick dan SVI
month: 2027-01
order: 2
difficulty: Menengah
duration: 50 menit
prerequisites: VLAN, access port, dan trunking 802.1Q
summary: Menghubungkan VLAN yang berbeda dengan router-on-a-stick (subinterface dot1Q) dan SVI pada switch Layer 3, serta memverifikasi dan memecahkan masalah routing antar VLAN.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan mengapa VLAN berbeda membutuhkan perangkat Layer 3 untuk berkomunikasi.
- Mengonfigurasi router-on-a-stick dengan subinterface 802.1Q.
- Mengonfigurasi SVI dan mengaktifkan \`ip routing\` pada switch Layer 3.
- Memverifikasi dan memecahkan masalah routing antar VLAN.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Topologi dengan router, switch, dan PC di VLAN 10, 20, dan 30.

## Penjelasan Konsep

Perangkat pada VLAN berbeda berada di subnet berbeda dan domain broadcast berbeda. Agar saling berkomunikasi, paket harus melewati **gateway Layer 3**. Ada dua metode umum:

| Metode | Perangkat | Cara kerja | Kelebihan | Kekurangan |
|---|---|---|---|---|
| Router-on-a-stick | Router + switch Layer 2 | Satu link trunk, satu subinterface per VLAN | Murah, mudah | Satu link menjadi bottleneck |
| SVI | Switch Layer 3 | Interface VLAN virtual sebagai gateway | Cepat (hardware) | Perlu switch Layer 3 |

Rencana alamat:

| VLAN | Subnet | Gateway |
|---|---|---|
| 10 GURU | 192.168.10.0/26 | 192.168.10.1 |
| 20 SISWA | 192.168.10.64/26 | 192.168.10.65 |
| 30 SERVER | 192.168.10.128/26 | 192.168.10.129 |

Gateway setiap VLAN adalah IP subinterface atau SVI untuk VLAN tersebut.

## Contoh Praktis

\`R1\` terhubung ke \`SW1\` lewat \`Gi0/0\` (router) ke \`Gi0/1\` (trunk di switch). PC GURU di VLAN 10 harus dapat ping server di VLAN 30. Pada skenario kedua, \`SW-L3\` menggantikan router dan memakai SVI.

## Perintah dan Konfigurasi

### 1. Router-on-a-stick

Switch: pastikan port ke router adalah trunk.

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,99
 end
\`\`\`

Router:

\`\`\`text
configure terminal
interface GigabitEthernet0/0
 no shutdown
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.192
interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.10.65 255.255.255.192
interface GigabitEthernet0/0.30
 encapsulation dot1Q 30
 ip address 192.168.10.129 255.255.255.192
 end
copy running-config startup-config
\`\`\`

Jika memakai native VLAN pada router, gunakan \`encapsulation dot1Q 99 native\` pada subinterface yang sesuai.

> [!IMPORTANT]
> Interface fisik \`Gi0/0\` tidak diberi IP, tetapi **harus** \`no shutdown\`. Jika tidak, semua subinterface ikut mati.

### 2. SVI pada switch Layer 3

\`\`\`text
configure terminal
ip routing
vlan 10
 name GURU
vlan 20
 name SISWA
vlan 30
 name SERVER
interface vlan 10
 ip address 192.168.10.1 255.255.255.192
 no shutdown
interface vlan 20
 ip address 192.168.10.65 255.255.255.192
 no shutdown
interface vlan 30
 ip address 192.168.10.129 255.255.255.192
 no shutdown
 end
copy running-config startup-config
\`\`\`

SVI akan \`up/up\` bila VLAN tersebut ada dan setidaknya satu port aktif berada di VLAN itu (access atau trunk).

### 3. Pengaturan pada PC dan server

Contoh server Debian di VLAN 30 (\`/etc/network/interfaces\`):

\`\`\`text
auto ens33
iface ens33 inet static
    address 192.168.10.130/26
    gateway 192.168.10.129
\`\`\`

PC GURU: IP \`192.168.10.10\`, mask \`255.255.255.192\`, gateway \`192.168.10.1\`.

### 4. Verifikasi

\`\`\`text
show ip interface brief
show ip route
show vlan brief
show interfaces trunk
show interfaces GigabitEthernet0/0.10
ping 192.168.10.130
\`\`\`

Dari PC (Linux):

\`\`\`bash
ping -c 3 192.168.10.1
ping -c 3 192.168.10.130
traceroute 192.168.10.130
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip route
C    192.168.10.0/26 is directly connected, GigabitEthernet0/0.10
L    192.168.10.1/32 is directly connected, GigabitEthernet0/0.10
C    192.168.10.64/26 is directly connected, GigabitEthernet0/0.20
C    192.168.10.128/26 is directly connected, GigabitEthernet0/0.30
\`\`\`

\`\`\`text
$ traceroute 192.168.10.130
 1  192.168.10.1  1.2 ms
 2  192.168.10.130  2.5 ms
\`\`\`

Satu hop menuju gateway lalu tujuan menandakan paket dirutekan oleh router atau switch Layer 3.

> [!TIP]
> Samakan nomor subinterface dengan VLAN ID (misalnya \`Gi0/0.10\` untuk VLAN 10). Ini memudahkan pembacaan konfigurasi saat troubleshooting.

## Kesalahan Umum

- **Interface fisik router \`shutdown\`:** Semua subinterface down.
- **VLAN ID pada \`encapsulation dot1Q\` tidak cocok dengan VLAN di switch:** Trafik tidak diteruskan.
- **Port switch ke router masih mode access:** Hanya satu VLAN yang lewat.
- **Lupa \`ip routing\` pada switch Layer 3:** SVI naik tetapi tidak merutekan.
- **Gateway PC salah:** Ping dalam subnet berhasil, antar VLAN gagal.
- **VLAN tidak ada di database switch:** SVI tetap down.
- **Allowed VLAN pada trunk tidak mencakup semua VLAN:** VLAN tersebut tidak sampai ke router.

## Troubleshooting

Jika PC di VLAN berbeda tidak bisa saling ping:

1. Ping gateway dari PC. Bila gagal, periksa IP, mask, dan VLAN port PC.
2. \`show ip interface brief\` pada router atau switch Layer 3: subinterface atau SVI harus \`up/up\`.
3. \`show interfaces trunk\` pada switch: VLAN harus ada di daftar allowed dan forwarding.
4. \`show ip route\`: pastikan ada rute connected untuk tiap subnet.
5. Periksa gateway default pada kedua host.
6. Jika ping hanya gagal pertama kali lalu berhasil, itu normal (proses ARP).

## Latihan Praktik

1. Bangun router-on-a-stick untuk VLAN 10, 20, dan 30, lalu buktikan ping antar VLAN dari tiap PC.
2. Ganti router dengan switch Layer 3 yang memakai SVI, lalu ulangi pengujian.
3. Sengaja ubah \`encapsulation dot1Q\` menjadi VLAN yang salah, catat gejalanya, lalu perbaiki.
4. Bandingkan hasil \`traceroute\` pada kedua metode dan jelaskan perbedaan jalurnya.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan mengapa antar VLAN butuh perangkat Layer 3
- [ ] Saya dapat mengonfigurasi router-on-a-stick dengan subinterface dot1Q
- [ ] Saya dapat mengonfigurasi SVI dan mengaktifkan ip routing
- [ ] Saya dapat memverifikasi dan memecahkan masalah routing antar VLAN
`,"../content/network/ipv4-subnetting-dan-vlsm.md":`---
title: Pengalamatan IPv4, Subnetting, dan VLSM
month: 2026-12
order: 2
difficulty: Pemula â†’ Menengah
duration: 50 menit
prerequisites: Memahami model OSI/TCP-IP dan konversi biner dasar
summary: Menguasai struktur alamat IPv4, kelas dan alamat privat, perhitungan subnet dengan block size, serta perancangan VLSM untuk kebutuhan host yang berbeda-beda.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan struktur alamat IPv4, subnet mask, dan notasi prefix.
- Menghitung network address, rentang host, broadcast, dan jumlah host sebuah subnet.
- Membagi satu blok jaringan menjadi beberapa subnet sama besar.
- Merancang pembagian VLSM dari kebutuhan host yang berbeda-beda secara efisien.

## Prasyarat

- Memahami lapisan Network pada model OSI.
- Dapat mengubah angka desimal 0-255 ke biner dan sebaliknya.

## Penjelasan Konsep

Alamat IPv4 terdiri dari **32 bit**, ditulis dalam 4 oktet desimal (contoh \`192.168.10.10\`). Subnet mask menentukan bagian **network** dan bagian **host**. Notasi prefix \`/26\` berarti 26 bit pertama adalah bagian network.

### Alamat privat dan khusus

| Rentang | Prefix | Keterangan |
|---|---|---|
| \`10.0.0.0\` - \`10.255.255.255\` | \`10.0.0.0/8\` | Privat (RFC 1918) |
| \`172.16.0.0\` - \`172.31.255.255\` | \`172.16.0.0/12\` | Privat (RFC 1918) |
| \`192.168.0.0\` - \`192.168.255.255\` | \`192.168.0.0/16\` | Privat (RFC 1918) |
| \`127.0.0.0/8\` | - | Loopback |
| \`169.254.0.0/16\` | - | APIPA (gagal mendapat DHCP) |

### Tabel prefix penting (oktet terakhir)

| Prefix | Subnet mask | Block size | Jumlah host usable |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

Rumus: jumlah host usable = \`2^h - 2\`, dengan \`h\` adalah jumlah bit host. Dikurangi 2 karena alamat pertama adalah **network address** dan alamat terakhir adalah **broadcast**.

### Metode block size

1. Tentukan oktet yang berubah (oktet tempat mask tidak \`255\` dan tidak \`0\`).
2. Block size = \`256 - nilai mask pada oktet tersebut\`.
3. Network address adalah kelipatan block size.
4. Broadcast = network berikutnya dikurangi 1.
5. Host pertama = network + 1, host terakhir = broadcast - 1.

## Contoh Praktis

### Contoh 1: Membagi menjadi 8 subnet sama besar

Blok \`172.16.5.0/24\` dibagi 8 subnet. Dibutuhkan 3 bit tambahan (2^3 = 8), jadi prefix baru \`/27\` (mask \`255.255.255.224\`, block size 32, 30 host).

| Subnet | Network | Host pertama | Host terakhir | Broadcast |
|---|---|---|---|---|
| 1 | 172.16.5.0/27 | .1 | .30 | .31 |
| 2 | 172.16.5.32/27 | .33 | .62 | .63 |
| 3 | 172.16.5.64/27 | .65 | .94 | .95 |
| 4 | 172.16.5.96/27 | .97 | .126 | .127 |
| 5 | 172.16.5.128/27 | .129 | .158 | .159 |
| 6 | 172.16.5.160/27 | .161 | .190 | .191 |
| 7 | 172.16.5.192/27 | .193 | .222 | .223 |
| 8 | 172.16.5.224/27 | .225 | .254 | .255 |

### Contoh 2: Menentukan subnet sebuah host

Host \`192.168.10.77/26\`. Block size 64, kelipatan 64 terdekat di bawah 77 adalah 64. Jadi network \`192.168.10.64\`, broadcast \`192.168.10.127\`, rentang host \`.65\` - \`.126\`.

### Contoh 3: VLSM

**VLSM** (*Variable Length Subnet Mask*) memakai prefix berbeda-beda agar alamat tidak terbuang. Kebutuhan pada blok \`192.168.50.0/24\`:

| Segmen | Kebutuhan host | Prefix yang dipilih |
|---|---|---|
| LAN A | 100 | /25 (126 host) |
| LAN B | 50 | /26 (62 host) |
| LAN C | 25 | /27 (30 host) |
| Link WAN R1-R2 | 2 | /30 (2 host) |

Aturan VLSM: **urutkan dari kebutuhan terbesar ke terkecil**, lalu alokasikan berurutan tanpa tumpang tindih.

| Segmen | Network | Host usable | Broadcast |
|---|---|---|---|
| LAN A | 192.168.50.0/25 | .1 - .126 | .127 |
| LAN B | 192.168.50.128/26 | .129 - .190 | .191 |
| LAN C | 192.168.50.192/27 | .193 - .222 | .223 |
| WAN | 192.168.50.224/30 | .225 - .226 | .227 |

Sisa ruang \`192.168.50.228\` ke atas masih bebas untuk pengembangan.

> [!NOTE]
> Link point-to-point antar router cukup memakai \`/30\` (2 host). Memakai \`/24\` untuk link WAN adalah pemborosan alamat.

## Perintah dan Konfigurasi

Perhitungan dapat diverifikasi di Linux dengan alat bantu (opsional):

\`\`\`bash
apt install -y ipcalc
ipcalc 192.168.10.77/26
\`\`\`

Penerapan alamat hasil VLSM pada interface router Cisco:

\`\`\`text
interface GigabitEthernet0/0
 description LAN-A
 ip address 192.168.50.1 255.255.255.128
 no shutdown
interface GigabitEthernet0/1
 description LAN-B
 ip address 192.168.50.129 255.255.255.192
 no shutdown
interface Serial0/0/0
 description WAN-ke-R2
 ip address 192.168.50.225 255.255.255.252
 no shutdown
\`\`\`

Penerapan pada Debian (\`/etc/network/interfaces\`):

\`\`\`text
auto ens33
iface ens33 inet static
    address 192.168.50.130/26
    gateway 192.168.50.129
\`\`\`

## Output yang Diharapkan

\`\`\`text
$ ipcalc 192.168.10.77/26
Address:   192.168.10.77
Netmask:   255.255.255.192 = 26
Network:   192.168.10.64/26
HostMin:   192.168.10.65
HostMax:   192.168.10.126
Broadcast: 192.168.10.127
Hosts/Net: 62
\`\`\`

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.50.1    YES manual up                    up
GigabitEthernet0/1     192.168.50.129  YES manual up                    up
\`\`\`

> [!TIP]
> Saat ujian, buat tabel alokasi di kertas lebih dulu (network, host usable, broadcast, gateway). Kesalahan hitung di awal akan merambat ke seluruh konfigurasi.

## Kesalahan Umum

- **Lupa mengurangi 2 host:** Subnet /26 hanya 62 host, bukan 64.
- **Mengalokasikan dari yang terkecil lebih dulu pada VLSM:** Menyebabkan blok besar tidak muat atau subnet tumpang tindih.
- **Memberi alamat network atau broadcast ke host:** Contoh \`192.168.50.127/25\` adalah broadcast, tidak dapat dipakai.
- **Salah mask antar perangkat:** Host \`/26\` dan gateway \`/24\` pada segmen yang sama menyebabkan routing tidak konsisten.
- **Memakai gateway di luar subnet:** Gateway harus berada dalam rentang host subnet yang sama.

## Troubleshooting

Jika dua perangkat yang seharusnya satu subnet tidak bisa saling ping:

1. Hitung ulang network address kedua IP dengan mask masing-masing. Keduanya harus sama.
2. Pastikan mask kedua perangkat identik.
3. Pastikan IP tidak sama dengan network atau broadcast address.
4. Cek \`ip -br address\` atau \`show ip interface brief\` untuk memastikan IP yang terpasang sesuai rencana.
5. Cek tabel ARP: \`ip neigh\` atau \`show arp\`.

## Latihan Praktik

1. Bagi \`172.16.0.0/24\` menjadi 8 subnet. Tuliskan prefix, jumlah host, serta network dan broadcast tiap subnet.
2. Tentukan network, broadcast, dan rentang host untuk \`10.10.10.200/28\` dan \`192.168.1.150/27\`.
3. Rancang VLSM dari \`192.168.100.0/24\` dengan kebutuhan: 60, 28, 12, dan dua link WAN (masing-masing 2 host).
4. Terapkan hasil nomor 3 pada router Cisco dan satu server Debian, lalu uji dengan ping.

## Checklist Pengetahuan

- [ ] Saya hafal tabel prefix /24 sampai /30 beserta block size dan jumlah host
- [ ] Saya dapat menentukan network, broadcast, dan rentang host dari IP/prefix
- [ ] Saya dapat membagi satu blok menjadi subnet sama besar
- [ ] Saya dapat merancang VLSM dengan mengurutkan kebutuhan dari terbesar
`,"../content/network/ipv6-dasar-dan-static-route.md":`---
title: Pengenalan IPv6 dan Static Routing IPv6
month: 2027-02
order: 4
difficulty: Menengah
duration: 50 menit
prerequisites: Pengalamatan IPv4, static routing IPv4, dasar Cisco IOS CLI
summary: Memahami format dan jenis alamat IPv6, mengonfigurasi alamat global unicast dan link-local pada router Cisco dan Debian, mengaktifkan ipv6 unicast-routing, serta membuat static route IPv6.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menulis dan menyingkat alamat IPv6 dengan aturan yang benar.
- Membedakan alamat global unicast, link-local, unique local, dan multicast.
- Mengonfigurasi IPv6 pada interface router Cisco dan server Debian.
- Membuat static route dan default route IPv6, lalu memverifikasinya.

## Prasyarat

- Materi Static Route dan Default Route (IPv4).
- Topologi dua atau tiga router dengan satu server Debian.

## Penjelasan Konsep

Alamat **IPv6** berukuran **128 bit**, ditulis dalam 8 kelompok heksadesimal 16 bit dipisah titik dua. Prefix ditulis seperti IPv4 (misalnya \`/64\`).

Aturan penyingkatan:

1. Nol di depan setiap kelompok boleh dihilangkan (\`0db8\` menjadi \`db8\`).
2. Satu urutan kelompok nol berturut-turut boleh diganti \`::\` (**hanya sekali** per alamat).

| Bentuk penuh | Bentuk singkat |
|---|---|
| \`2001:0db8:0000:0000:0000:0000:0000:0001\` | \`2001:db8::1\` |
| \`2001:0db8:0010:0000:0000:0000:0000:0001\` | \`2001:db8:10::1\` |
| \`fe80:0000:0000:0000:0202:b3ff:fe1e:8329\` | \`fe80::202:b3ff:fe1e:8329\` |

| Jenis | Prefix | Keterangan |
|---|---|---|
| Global unicast | \`2000::/3\` | Dapat dirutekan di internet |
| Link-local | \`fe80::/10\` | Hanya pada satu link, dibuat otomatis, dipakai next-hop |
| Unique local | \`fc00::/7\` (praktiknya \`fd00::/8\`) | Setara alamat privat IPv4 |
| Multicast | \`ff00::/8\` | Pengganti broadcast (\`ff02::1\` semua node, \`ff02::2\` semua router) |
| Loopback | \`::1/128\` | Setara \`127.0.0.1\` |

Pada IPv6 **tidak ada broadcast** dan **tidak ada ARP**; fungsi serupa dijalankan oleh **NDP** (*Neighbor Discovery Protocol*) lewat ICMPv6. Subnet LAN standar memakai \`/64\`.

Cara client mendapat alamat: **SLAAC** (otomatis dari Router Advertisement), **DHCPv6**, atau statis. Pada lomba, alamat statis paling sering diminta.

> [!NOTE]
> Router Cisco tidak merutekan IPv6 sebelum perintah \`ipv6 unicast-routing\` diaktifkan, walaupun interface sudah memiliki alamat IPv6.

## Contoh Praktis

Tiga router \`R1 - R2 - R3\` memakai rencana berikut:

| Segmen | Prefix | Alamat |
|---|---|---|
| LAN-A | \`2001:db8:10:a::/64\` | R1 \`::1\`, server \`::10\` |
| Link R1-R2 | \`2001:db8:10:12::/64\` | R1 \`::1\`, R2 \`::2\` |
| Link R2-R3 | \`2001:db8:10:23::/64\` | R2 \`::1\`, R3 \`::2\` |
| LAN-B | \`2001:db8:10:b::/64\` | R3 \`::1\` |

Tujuan: server di LAN-A dapat \`ping\` ke alamat \`R3\` di LAN-B.

## Perintah dan Konfigurasi

### 1. Alamat IPv6 pada router

Pada \`R1\`:

\`\`\`text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 description LAN-A
 ipv6 address 2001:db8:10:a::1/64
 no shutdown
interface GigabitEthernet0/1
 description KE-R2
 ipv6 address 2001:db8:10:12::1/64
 no shutdown
 end
\`\`\`

Pada \`R2\`:

\`\`\`text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:10:12::2/64
 no shutdown
interface GigabitEthernet0/1
 ipv6 address 2001:db8:10:23::1/64
 no shutdown
 end
\`\`\`

Pada \`R3\`:

\`\`\`text
configure terminal
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:10:23::2/64
 no shutdown
interface GigabitEthernet0/1
 ipv6 address 2001:db8:10:b::1/64
 no shutdown
 end
\`\`\`

Untuk menetapkan link-local manual agar mudah dibaca:

\`\`\`text
interface GigabitEthernet0/1
 ipv6 address fe80::1 link-local
\`\`\`

### 2. Static route IPv6

Pada \`R1\`:

\`\`\`text
configure terminal
ipv6 route 2001:db8:10:b::/64 2001:db8:10:12::2
ipv6 route 2001:db8:10:23::/64 2001:db8:10:12::2
end
\`\`\`

Pada \`R2\`:

\`\`\`text
configure terminal
ipv6 route 2001:db8:10:a::/64 2001:db8:10:12::1
ipv6 route 2001:db8:10:b::/64 2001:db8:10:23::2
end
\`\`\`

Pada \`R3\`:

\`\`\`text
configure terminal
ipv6 route 2001:db8:10:a::/64 2001:db8:10:23::1
ipv6 route 2001:db8:10:12::/64 2001:db8:10:23::1
end
\`\`\`

Default route IPv6 (misalnya \`R3\` menuju \`R2\`):

\`\`\`text
configure terminal
ipv6 route ::/0 2001:db8:10:23::1
end
\`\`\`

> [!TIP]
> Bila next-hop berupa alamat link-local, wajib sertakan interface keluar: \`ipv6 route 2001:db8:10:b::/64 GigabitEthernet0/1 fe80::2\`.

### 3. Alamat IPv6 pada Debian

Edit \`/etc/network/interfaces\`, tambahkan stanza IPv6 pada interface yang sama dengan IPv4:

\`\`\`text
iface ens33 inet6 static
    address 2001:db8:10:a::10/64
    gateway 2001:db8:10:a::1
\`\`\`

Terapkan dari konsol VM, lalu verifikasi:

\`\`\`bash
systemctl restart networking
ip -6 address show ens33
ip -6 route
ping -6 -c 3 2001:db8:10:a::1
ping -6 -c 3 2001:db8:10:b::1
\`\`\`

Percobaan sementara tanpa mengubah file:

\`\`\`bash
ip -6 address add 2001:db8:10:a::10/64 dev ens33
ip -6 route add default via 2001:db8:10:a::1
\`\`\`

### 4. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ipv6 interface brief
show ipv6 route
show ipv6 route static
show ipv6 neighbors
ping 2001:db8:10:b::1
traceroute 2001:db8:10:b::1
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ipv6 interface brief
GigabitEthernet0/0     [up/up]
    FE80::C801:1FF:FE2C:8
    2001:DB8:10:A::1
GigabitEthernet0/1     [up/up]
    FE80::C801:1FF:FE2C:1C
    2001:DB8:10:12::1
\`\`\`

\`\`\`text
R1#show ipv6 route static
S   2001:DB8:10:B::/64 [1/0]
     via 2001:DB8:10:12::2
S   2001:DB8:10:23::/64 [1/0]
     via 2001:DB8:10:12::2
\`\`\`

\`\`\`text
$ ping -6 -c 3 2001:db8:10:b::1
3 packets transmitted, 3 received, 0% packet loss
\`\`\`

Setiap interface memiliki dua alamat: satu **link-local** (\`FE80::\`) dan satu **global**.

## Kesalahan Umum

- **Lupa \`ipv6 unicast-routing\`:** Router tidak merutekan IPv6; ping antar LAN gagal.
- **Memakai \`::\` dua kali dalam satu alamat:** Alamat tidak valid.
- **Salah panjang prefix:** LAN selain \`/64\` merusak SLAAC dan NDP.
- **Rute berhenti di satu arah:** Sama seperti IPv4, router tujuan harus punya rute kembali.
- **Next-hop link-local tanpa interface keluar:** Perintah ditolak.
- **Menulis \`ping\` tanpa \`-6\` di Linux untuk nama atau alamat IPv6:** Perintah salah atau memakai IPv4.
- **Lupa menambahkan gateway IPv6 pada server:** Server hanya dapat berkomunikasi di segmennya.
- **Firewall menutup ICMPv6:** NDP gagal sehingga komunikasi putus.

## Troubleshooting

Jika ping IPv6 gagal:

1. \`show ipv6 interface brief\` untuk memeriksa interface \`up/up\` dan alamat benar.
2. Ping gateway terdekat, lalu next-hop, lalu tujuan.
3. \`show ipv6 route\` pada setiap router di jalur, pastikan ada rute dua arah.
4. \`show ipv6 neighbors\` (Cisco) atau \`ip -6 neigh\` (Linux) untuk memeriksa NDP.
5. Pastikan \`ipv6 unicast-routing\` aktif di semua router.
6. Di Linux, \`ip -6 route\` untuk memeriksa default gateway dan \`sysctl net.ipv6.conf.all.disable_ipv6\` bernilai \`0\`.

## Latihan Praktik

1. Singkatkan dan perluas lima alamat IPv6 yang diberikan, lalu jelaskan jenis tiap alamat.
2. Konfigurasikan IPv6 pada topologi tiga router dengan prefix \`2001:db8:10::/48\` dan buktikan ping antar LAN.
3. Tambahkan server Debian dengan alamat IPv6 statis dan buktikan server dapat dijangkau dari LAN-B.
4. Ganti seluruh static route pada \`R3\` dengan satu default route IPv6 dan buktikan konektivitas tetap berjalan.

## Checklist Pengetahuan

- [ ] Saya dapat menyingkat dan memperluas alamat IPv6 dengan benar
- [ ] Saya dapat membedakan global unicast, link-local, unique local, dan multicast
- [ ] Saya dapat mengonfigurasi IPv6 pada router Cisco dan server Debian
- [ ] Saya dapat membuat static route IPv6 dan memverifikasinya
`,"../content/network/model-osi-tcpip-dan-media.md":`---
title: Model OSI, TCP/IP, dan Media Jaringan
month: 2026-12
order: 1
difficulty: Pemula
duration: 40 menit
prerequisites: Tidak ada, ini materi pembuka jalur Network
summary: Memahami 7 lapisan OSI, 4 lapisan TCP/IP, proses enkapsulasi, protokol dan port penting, jenis kabel UTP, serta alat bantu diagnosis dasar.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menyebutkan 7 lapisan OSI beserta fungsi, PDU, dan perangkat yang bekerja di tiap lapisan.
- Memetakan model OSI ke model TCP/IP dan menjelaskan proses enkapsulasi.
- Mengenali protokol dan nomor port yang sering muncul pada soal ITNSA.
- Memilih jenis kabel dan media yang tepat, serta menggunakan perintah diagnosis dasar.

## Prasyarat

- Tidak ada prasyarat khusus.
- Disarankan sudah menyiapkan lab (Packet Tracer/GNS3/EVE-NG) agar bisa mencoba perintah.

## Penjelasan Konsep

**Model OSI** membagi proses komunikasi data menjadi 7 lapisan agar masalah mudah dilokalisasi. Saat troubleshooting, Anda bergerak dari lapisan bawah ke atas: kabel dan link dulu, baru IP, lalu layanan.

| No | Lapisan | PDU | Fungsi singkat | Contoh |
|---|---|---|---|---|
| 7 | Application | Data | Antarmuka layanan ke pengguna | HTTP, DNS, SSH, DHCP |
| 6 | Presentation | Data | Format, enkripsi, kompresi | TLS, JPEG |
| 5 | Session | Data | Membuka dan menutup sesi | NetBIOS, RPC |
| 4 | Transport | Segment / Datagram | Pengiriman andal atau cepat antar proses | TCP, UDP |
| 3 | Network | Packet | Pengalamatan logis dan routing | IP, ICMP, router |
| 2 | Data Link | Frame | Pengalamatan fisik (MAC), switching | Ethernet, switch |
| 1 | Physical | Bit | Sinyal dan media | Kabel, konektor, hub |

**Model TCP/IP** lebih ringkas dan dipakai di praktik:

| TCP/IP | Setara OSI |
|---|---|
| Application | 5-7 |
| Transport | 4 |
| Internet | 3 |
| Network Access | 1-2 |

**Enkapsulasi**: data dari aplikasi dibungkus header demi header saat turun ke bawah (Data â†’ Segment â†’ Packet â†’ Frame â†’ Bit). Penerima melakukan **dekapsulasi** dari bawah ke atas.

**TCP vs UDP**

| Aspek | TCP | UDP |
|---|---|---|
| Koneksi | Connection-oriented (three-way handshake) | Connectionless |
| Keandalan | Ada ACK dan retransmisi | Tanpa jaminan |
| Kecepatan | Lebih lambat | Lebih cepat |
| Contoh | HTTP, HTTPS, SSH | DNS (query), DHCP, TFTP |

### Port dan protokol penting

| Layanan | Protokol | Port |
|---|---|---|
| SSH | TCP | 22 |
| Telnet | TCP | 23 |
| SMTP | TCP | 25 |
| DNS | UDP/TCP | 53 |
| DHCP | UDP | 67 (server), 68 (client) |
| TFTP | UDP | 69 |
| HTTP | TCP | 80 |
| NTP | UDP | 123 |
| SNMP | UDP | 161 |
| HTTPS | TCP | 443 |
| Syslog | UDP | 514 |

### Media jaringan

| Media | Kecepatan umum | Jarak maksimum | Catatan |
|---|---|---|---|
| UTP Cat5e | 1 Gbps | 100 m | Paling umum di lab |
| UTP Cat6 | 1-10 Gbps | 100 m (1G), 55 m (10G) | Lebih tahan crosstalk |
| Fiber multimode | 1-10 Gbps | hingga ratusan meter | Antar gedung dekat |
| Fiber singlemode | 10 Gbps atau lebih | puluhan km | Jarak jauh |

**Susunan kabel UTP (T568B)**: putih-oranye, oranye, putih-hijau, biru, putih-biru, hijau, putih-coklat, coklat.

- **Straight-through**: T568B di kedua ujung. Dipakai untuk perangkat berbeda jenis (PC-switch, router-switch).
- **Crossover**: T568B di satu ujung, T568A di ujung lain. Dipakai untuk perangkat sejenis (switch-switch, PC-PC, router-router). Perangkat modern umumnya mendukung **Auto-MDIX** sehingga kabel straight biasanya cukup.
- **Rollover (console)**: untuk koneksi konsol ke router/switch Cisco.

## Contoh Praktis

Ketika PC mengakses \`http://192.168.10.10\`, prosesnya: aplikasi membuat permintaan HTTP (L7) â†’ TCP menambah port tujuan 80 (L4) â†’ IP menambah alamat sumber/tujuan (L3) â†’ Ethernet menambah MAC sumber/tujuan (L2) â†’ dikirim sebagai bit (L1). Jika tujuan berada di subnet lain, MAC tujuan adalah MAC **gateway**, bukan MAC server.

## Perintah dan Konfigurasi

### Diagnosis di Linux

\`\`\`bash
ip -br address
ip route
ping -c 4 192.168.10.1
traceroute 192.168.20.10
ss -tulpn
ip neigh
\`\`\`

### Diagnosis di Windows

\`\`\`text
ipconfig /all
ping 192.168.10.1
tracert 192.168.20.10
arp -a
netstat -an
\`\`\`

### Diagnosis di Cisco IOS

\`\`\`text
show ip interface brief
show interfaces GigabitEthernet0/0
show arp
show mac address-table
ping 192.168.10.10
traceroute 192.168.20.10
\`\`\`

| Gejala | Lapisan yang dicurigai | Pemeriksaan |
|---|---|---|
| Interface \`down/down\` | 1 | Kabel, port, \`no shutdown\` |
| \`up/up\` tetapi tidak ping | 2-3 | IP, mask, VLAN, gateway |
| Ping IP berhasil, nama gagal | 7 | DNS |
| Ping berhasil, layanan gagal | 4-7 | Port, firewall, service aktif |

## Output yang Diharapkan

\`\`\`text
$ ping -c 4 192.168.10.1
PING 192.168.10.1 (192.168.10.1) 56(84) bytes of data.
64 bytes from 192.168.10.1: icmp_seq=1 ttl=255 time=1.12 ms
...
4 packets transmitted, 4 received, 0% packet loss
\`\`\`

\`\`\`text
R1#show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     192.168.10.1    YES manual up                    up
\`\`\`

> [!TIP]
> Hafalkan urutan troubleshooting: **fisik â†’ link â†’ IP â†’ routing â†’ layanan**. Urutan ini mencegah Anda membuang waktu memeriksa konfigurasi layanan saat kabelnya belum terhubung.

## Kesalahan Umum

- **Mengira switch bekerja di Layer 3:** Switch biasa memakai MAC (L2); routing butuh router atau switch Layer 3.
- **Salah memilih kabel:** Memakai kabel yang tidak sesuai tanpa Auto-MDIX membuat link tidak naik.
- **Menganggap ping berhasil berarti layanan berjalan:** Ping hanya menguji ICMP.
- **Tertukar port TCP/UDP:** DNS memakai UDP dan TCP 53; SSH hanya TCP 22.
- **Mengabaikan status \`up/down\`:** Biasanya masalah di sisi lawan (shutdown, encapsulation, atau kabel).

## Troubleshooting

Jika dua perangkat tidak dapat berkomunikasi:

1. Cek status link dan lampu port (\`show ip interface brief\` atau \`ip link\`).
2. Cek IP, mask, dan gateway pada kedua sisi.
3. Ping gateway, lalu ping tujuan, lalu uji nama domain.
4. Cek tabel ARP/MAC untuk memastikan perangkat saling terlihat.
5. Uji port layanan dengan \`ss -tulpn\` pada server.

## Latihan Praktik

1. Tuliskan tabel enkapsulasi lengkap untuk permintaan SSH dari PC ke server (PDU dan header di tiap lapisan).
2. Tentukan jenis kabel (straight/crossover) untuk: PC-switch, switch-switch, router-PC, router-router.
3. Di Packet Tracer, hubungkan PC, switch, dan router, lalu buktikan setiap lapisan dengan perintah yang sesuai.
4. Sebutkan 3 gejala masalah di L1, L2, dan L3 beserta perintah pemeriksaannya.

## Checklist Pengetahuan

- [ ] Saya hafal 7 lapisan OSI beserta PDU-nya
- [ ] Saya dapat menjelaskan enkapsulasi dan dekapsulasi
- [ ] Saya hafal port layanan penting (22, 53, 67/68, 80, 443)
- [ ] Saya dapat memilih kabel yang tepat dan melakukan troubleshooting berlapis
`,"../content/network/ospf-single-area.md":`---
title: Dynamic Routing OSPF Single-Area
month: 2027-02
order: 2
difficulty: Menengah
duration: 55 menit
prerequisites: Static route dan default route, pengalamatan IPv4 dan VLSM
summary: Memahami cara kerja OSPFv2, membentuk adjacency, mengonfigurasi OSPF single-area 0 dengan router-id, passive-interface, default route propagation, serta memverifikasi dan memecahkan masalah neighbor.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan cara kerja OSPF: neighbor, LSA, LSDB, dan algoritma SPF.
- Mengonfigurasi OSPF single-area dengan perintah \`network\` dan wildcard mask.
- Mengatur router-id, passive-interface, cost, dan propagasi default route.
- Memverifikasi neighbor dan tabel routing, serta memecahkan masalah adjacency.

## Prasyarat

- Materi Static Route dan Default Route.
- Topologi tiga router \`R1 - R2 - R3\` dengan LAN di \`R1\` dan \`R3\`.

## Penjelasan Konsep

**OSPF** (*Open Shortest Path First*) adalah protokol routing **link-state** berstandar terbuka. Setiap router menyebarkan informasi link (LSA), membangun database topologi yang sama (**LSDB**), lalu menghitung jalur terpendek dengan algoritma **SPF (Dijkstra)**.

| Istilah | Keterangan |
|---|---|
| Area 0 | Backbone, semua area lain terhubung ke sini |
| Router ID | Identitas 32-bit router (tampil seperti IPv4) |
| Neighbor | Router di link yang sama dengan parameter cocok |
| Adjacency | Hubungan penuh untuk bertukar LSA (state \`FULL\`) |
| DR/BDR | Router terpilih pada jaringan multi-access (Ethernet) |
| Cost | Metric OSPF, berdasarkan bandwidth: \`100 Mbps / bandwidth\` |
| AD | 110 |

Router ID dipilih dengan urutan: (1) perintah \`router-id\`, (2) IP loopback tertinggi, (3) IP interface aktif tertinggi.

Syarat dua router menjadi neighbor: satu subnet, area ID sama, hello dan dead interval sama (bawaan 10 dan 40 detik pada Ethernet), serta autentikasi yang cocok.

| State | Arti |
|---|---|
| Down / Init | Belum ada atau baru menerima Hello |
| 2-Way | Saling melihat; pada multi-access, non-DR/BDR berhenti di sini |
| ExStart / Exchange / Loading | Pertukaran database |
| Full | Database sinkron |

> [!NOTE]
> Pada link Ethernet, OSPF memilih DR/BDR kecuali interface diatur \`ip ospf network point-to-point\`. Untuk link antar router berdua, mode point-to-point mempercepat konvergensi.

**Wildcard mask** adalah kebalikan subnet mask: \`/26\` (255.255.255.192) menjadi \`0.0.0.63\`, \`/30\` menjadi \`0.0.0.3\`.

## Contoh Praktis

Topologi dari materi sebelumnya, semua dalam area 0:

| Router | Router ID | Jaringan |
|---|---|---|
| R1 | 1.1.1.1 | 192.168.10.0/26, 10.0.12.0/30 |
| R2 | 2.2.2.2 | 10.0.12.0/30, 10.0.23.0/30 |
| R3 | 3.3.3.3 | 10.0.23.0/30, 192.168.20.0/26 |

Static route lama dihapus dan diganti OSPF.

## Perintah dan Konfigurasi

### 1. Menghapus static route (bila ada)

\`\`\`text
configure terminal
no ip route 192.168.20.0 255.255.255.192 10.0.12.2
no ip route 10.0.23.0 255.255.255.252 10.0.12.2
end
\`\`\`

### 2. Konfigurasi OSPF

\`R1\`:

\`\`\`text
configure terminal
router ospf 1
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.63 area 0
 network 10.0.12.0 0.0.0.3 area 0
 passive-interface GigabitEthernet0/0
 end
\`\`\`

\`R2\`:

\`\`\`text
configure terminal
router ospf 1
 router-id 2.2.2.2
 network 10.0.12.0 0.0.0.3 area 0
 network 10.0.23.0 0.0.0.3 area 0
 end
\`\`\`

\`R3\`:

\`\`\`text
configure terminal
router ospf 1
 router-id 3.3.3.3
 network 10.0.23.0 0.0.0.3 area 0
 network 192.168.20.0 0.0.0.63 area 0
 passive-interface GigabitEthernet0/0
 end
\`\`\`

> [!TIP]
> \`passive-interface\` pada interface LAN menghentikan pengiriman Hello ke arah PC, tetapi jaringan LAN tetap diumumkan. Ini praktik baik untuk keamanan dan efisiensi.

Ubah ID setelah proses berjalan dengan \`clear ip ospf process\` (konfirmasi \`yes\`) agar router-id baru dipakai.

### 3. Link point-to-point dan cost (opsional)

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 ip ospf network point-to-point
 ip ospf cost 10
 end
\`\`\`

Atur referensi bandwidth agar link Gigabit tidak bernilai cost sama dengan FastEthernet (lakukan konsisten di semua router):

\`\`\`text
configure terminal
router ospf 1
 auto-cost reference-bandwidth 1000
 end
\`\`\`

### 4. Menyebarkan default route

Pada router tepi yang memiliki default route statis:

\`\`\`text
configure terminal
ip route 0.0.0.0 0.0.0.0 10.0.99.2
router ospf 1
 default-information originate
 end
\`\`\`

### 5. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ip ospf neighbor
show ip route ospf
show ip protocols
show ip ospf interface brief
show ip ospf database
ping 192.168.20.10
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
2.2.2.2           1   FULL/BDR        00:00:33    10.0.12.2       GigabitEthernet0/1
\`\`\`

\`\`\`text
R1#show ip route ospf
      10.0.0.0/8 is variably subnetted, 3 subnets, 2 masks
O        10.0.23.0/30 [110/2] via 10.0.12.2, 00:02:10, GigabitEthernet0/1
O     192.168.20.0/26 [110/3] via 10.0.12.2, 00:01:45, GigabitEthernet0/1
\`\`\`

Kode \`O\` menandakan rute dipelajari dari OSPF, dengan AD 110 dan metric berupa cost total.

## Kesalahan Umum

- **Wildcard mask salah:** Memakai subnet mask pada perintah \`network\`, sehingga interface tidak ikut OSPF.
- **Area berbeda di kedua sisi link:** Neighbor tidak terbentuk.
- **Hello atau dead interval tidak cocok:** Neighbor tidak terbentuk atau putus-putus.
- **Router ID kembar:** Database kacau; periksa dengan \`show ip ospf\`.
- **Lupa passive-interface:** Hello dikirim ke LAN pengguna.
- **Interface \`shutdown\` atau subnet tidak sama:** Adjacency gagal.
- **Reference bandwidth berbeda antar router:** Pemilihan jalur tidak konsisten.
- **Static route lama tetap ada:** AD 1 mengalahkan OSPF (AD 110) sehingga OSPF seolah tidak bekerja.

## Troubleshooting

Jika neighbor tidak terbentuk:

1. \`show ip ospf interface brief\`: pastikan interface ikut OSPF, area benar, dan state tidak \`DOWN\`.
2. \`show ip ospf neighbor\`: jika kosong, periksa konektivitas link dengan \`ping\`.
3. \`show ip ospf interface GigabitEthernet0/1\`: bandingkan Hello/Dead interval dan area kedua sisi.
4. \`show ip protocols\`: periksa router-id dan jaringan yang diumumkan.
5. Jika state macet di \`2-Way\`, itu normal untuk non-DR/BDR pada jaringan multi-access; jika macet di \`ExStart\`, curigai MTU tidak sama.
6. \`debug ip ospf adj\` hanya untuk keadaan darurat; matikan dengan \`undebug all\`.

Jika neighbor \`FULL\` tetapi rute tidak muncul, periksa perintah \`network\` pada router asal dan cek \`show ip ospf database\`.

## Latihan Praktik

1. Ganti seluruh static route pada topologi tiga router dengan OSPF area 0 dan buktikan ping antar LAN.
2. Atur router-id manual dan passive-interface pada LAN, lalu buktikan dengan \`show ip protocols\`.
3. Tambahkan jalur kedua dan ubah \`ip ospf cost\` untuk memaksa lalu lintas lewat jalur tertentu.
4. Sebarkan default route dari \`R1\` dengan \`default-information originate\` dan periksa kode \`O*E2\` di router lain.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan syarat dua router menjadi OSPF neighbor
- [ ] Saya dapat menulis perintah network dengan wildcard mask yang benar
- [ ] Saya dapat mengatur router-id, passive-interface, dan cost
- [ ] Saya dapat memecahkan masalah neighbor yang tidak mencapai state FULL
`,"../content/network/port-security-switch.md":`---
title: Keamanan Port Switch dengan Port Security
month: 2027-01
order: 4
difficulty: Menengah
duration: 40 menit
prerequisites: VLAN, trunking, STP, dan dasar Cisco IOS CLI
summary: Membatasi perangkat yang boleh terhubung ke port switch dengan port security (maximum, sticky MAC, violation mode), serta mengamankan port tidak terpakai dan memulihkan port err-disabled.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan ancaman Layer 2 yang dicegah oleh port security.
- Mengonfigurasi port security dengan maximum MAC, sticky, dan violation mode.
- Memulihkan port yang \`err-disabled\` dan mengatur auto-recovery.
- Menerapkan langkah pengamanan dasar pada port switch yang tidak terpakai.

## Prasyarat

- Materi VLAN, Access Port, dan Trunking 802.1Q.
- Materi STP/RSTP (PortFast dan BPDU Guard).

## Penjelasan Konsep

Secara bawaan, port switch menerima perangkat apa pun. Ini membuka celah seperti **MAC flooding** (tabel MAC dibanjiri hingga switch bertindak seperti hub), pemasangan perangkat liar, dan akses fisik oleh orang tidak berwenang.

**Port security** membatasi alamat MAC yang boleh memakai sebuah port. Fitur ini hanya berlaku pada port **access** (atau trunk statis), bukan pada port dynamic.

| Parameter | Fungsi |
|---|---|
| \`maximum N\` | Jumlah MAC yang diizinkan (bawaan 1) |
| \`mac-address <MAC>\` | Mendaftarkan MAC secara manual (statis) |
| \`mac-address sticky\` | Mempelajari MAC pertama lalu menyimpannya di running-config |
| \`violation\` | Tindakan saat terjadi pelanggaran |

| Mode violation | Frame pelanggar | Log/SNMP | Port dimatikan | Counter |
|---|---|---|---|---|
| \`protect\` | Dibuang | Tidak | Tidak | Tidak |
| \`restrict\` | Dibuang | Ya | Tidak | Ya |
| \`shutdown\` (bawaan) | Dibuang | Ya | Ya (\`err-disabled\`) | Ya |

## Contoh Praktis

Port \`Fa0/1\` sampai \`Fa0/5\` di VLAN GURU hanya boleh dipakai satu PC tetap per port. Jika ada laptop lain dicolok, port harus mati dan tercatat di log. Port \`Fa0/13\` sampai \`Fa0/24\` tidak dipakai dan harus dinonaktifkan.

## Perintah dan Konfigurasi

### 1. Port security dengan sticky MAC

\`\`\`text
configure terminal
interface range FastEthernet0/1 - 5
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security maximum 1
 switchport port-security mac-address sticky
 switchport port-security violation shutdown
 end
copy running-config startup-config
\`\`\`

Untuk port yang memakai IP phone dan PC, atur \`maximum 2\`.

> [!NOTE]
> MAC sticky hanya permanen setelah \`copy running-config startup-config\`. Tanpa itu, MAC yang dipelajari hilang saat reload.

### 2. MAC statis (opsional)

\`\`\`text
configure terminal
interface FastEthernet0/6
 switchport mode access
 switchport port-security
 switchport port-security mac-address 0050.7966.6801
 switchport port-security violation restrict
 end
\`\`\`

### 3. Mengamankan port tidak terpakai

\`\`\`text
configure terminal
interface range FastEthernet0/13 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
 end
\`\`\`

### 4. Memulihkan port err-disabled

Perbaiki penyebabnya (cabut perangkat liar), lalu:

\`\`\`text
configure terminal
interface FastEthernet0/1
 shutdown
 no shutdown
 end
\`\`\`

Auto-recovery (opsional):

\`\`\`text
configure terminal
errdisable recovery cause psecure-violation
errdisable recovery interval 300
end
\`\`\`

### 5. Verifikasi

\`\`\`text
show port-security
show port-security interface FastEthernet0/1
show port-security address
show interfaces status err-disabled
show running-config interface FastEthernet0/1
\`\`\`

> [!TIP]
> Untuk mengosongkan MAC sticky yang tersimpan: \`clear port-security sticky interface FastEthernet0/1\`, lalu simpan konfigurasi bila perlu.

## Output yang Diharapkan

\`\`\`text
SW1#show port-security interface FastEthernet0/1
Port Security              : Enabled
Port Status                : Secure-up
Violation Mode             : Shutdown
Maximum MAC Addresses      : 1
Total MAC Addresses        : 1
Sticky MAC Addresses       : 1
Last Source Address:Vlan   : 0050.7966.6801:10
Security Violation Count   : 0
\`\`\`

Setelah ada pelanggaran dengan mode \`shutdown\`:

\`\`\`text
Port Status                : Secure-shutdown
%PM-4-ERR_DISABLE: psecure-violation error detected on Fa0/1, putting Fa0/1 in err-disable state
\`\`\`

## Kesalahan Umum

- **Port masih mode dynamic:** Perintah port security ditolak. Tetapkan \`switchport mode access\`.
- **Lupa menyimpan konfigurasi dengan sticky:** MAC hilang setelah reload.
- **\`maximum\` terlalu kecil:** Perangkat sah ikut terblokir.
- **Memulihkan port tanpa mencabut perangkat penyebab:** Port kembali \`err-disabled\`.
- **Mengaktifkan di port trunk tanpa perencanaan:** Terjadi pelanggaran karena banyak MAC.
- **Lupa \`no shutdown\` setelah \`shutdown\`:** Port tetap mati.

## Troubleshooting

Jika perangkat sah tidak bisa terhubung:

1. \`show interfaces status\` untuk melihat apakah port \`err-disabled\`.
2. \`show port-security interface <port>\` untuk membaca status dan MAC terakhir.
3. \`show port-security address\` untuk memastikan MAC yang terdaftar.
4. Bandingkan MAC perangkat dengan MAC terdaftar. Bersihkan sticky bila perangkat diganti.
5. Pulihkan port dengan \`shutdown\` lalu \`no shutdown\`.

## Latihan Praktik

1. Aktifkan port security sticky dengan \`maximum 1\` pada \`Fa0/1\` sampai \`Fa0/5\`, buktikan dengan \`show port-security address\`.
2. Ganti PC dengan perangkat lain pada \`Fa0/1\`, amati \`err-disabled\`, lalu pulihkan.
3. Ubah mode violation menjadi \`restrict\` dan bandingkan perilakunya.
4. Nonaktifkan semua port tidak terpakai dan pindahkan ke VLAN 999.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan ancaman yang dicegah port security
- [ ] Saya dapat mengonfigurasi maximum, sticky, dan violation mode
- [ ] Saya dapat memulihkan port err-disabled
- [ ] Saya dapat mengamankan port yang tidak terpakai
`,"../content/network/static-dan-default-route.md":`---
title: Static Route dan Default Route
month: 2027-02
order: 1
difficulty: Menengah
duration: 45 menit
prerequisites: Pengalamatan IPv4 dan VLSM, dasar Cisco IOS CLI, Inter-VLAN routing
summary: Memahami tabel routing, membuat static route, default route, dan floating static route pada router Cisco, serta menghubungkan server Debian ke jaringan multi-router.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Membaca tabel routing dan menjelaskan kode rute (C, L, S, O).
- Mengonfigurasi static route dengan next-hop atau exit interface.
- Mengonfigurasi default route dan floating static route sebagai jalur cadangan.
- Memverifikasi dan memecahkan masalah routing statis.

## Prasyarat

- Materi Pengalamatan IPv4, Subnetting, dan VLSM.
- Materi Inter-VLAN Routing.
- Topologi dengan minimal 3 router yang dihubungkan link point-to-point.

## Penjelasan Konsep

Router meneruskan paket berdasarkan **tabel routing**. Router otomatis mengenal jaringan yang terhubung langsung (kode \`C\` dan \`L\`). Jaringan lain harus dipelajari lewat **static route** (ditulis manual) atau **dynamic routing** (misalnya OSPF).

| Jenis rute | Kode | Keterangan |
|---|---|---|
| Connected | \`C\` | Jaringan pada interface yang aktif |
| Local | \`L\` | IP interface router sendiri (/32) |
| Static | \`S\` | Ditulis administrator |
| Default static | \`S*\` | Rute ke \`0.0.0.0/0\` |
| OSPF | \`O\` | Dipelajari dari OSPF |

Router memilih rute berdasarkan urutan: **prefix terpanjang** (longest match), lalu **administrative distance (AD)** terkecil, lalu metric.

| Sumber rute | AD |
|---|---|
| Connected | 0 |
| Static | 1 |
| EIGRP | 90 |
| OSPF | 110 |
| RIP | 120 |

**Floating static route** adalah static route dengan AD lebih besar (misalnya 200) sehingga hanya dipakai saat rute utama hilang.

## Contoh Praktis

Tiga router berurutan \`R1 - R2 - R3\`:

| Link | Subnet | Sisi kiri | Sisi kanan |
|---|---|---|---|
| R1-R2 | 10.0.12.0/30 | R1 \`.1\` | R2 \`.2\` |
| R2-R3 | 10.0.23.0/30 | R2 \`.1\` | R3 \`.2\` |

| LAN | Subnet | Gateway |
|---|---|---|
| LAN-A (di R1) | 192.168.10.0/26 | 192.168.10.1 |
| LAN-B (di R3) | 192.168.20.0/26 | 192.168.20.1 |

Tujuan: host di LAN-A dan LAN-B saling ping. R2 tidak memiliki LAN sendiri.

## Perintah dan Konfigurasi

### 1. Static route

Pada \`R1\` (menuju LAN-B dan link R2-R3 lewat R2):

\`\`\`text
configure terminal
ip route 192.168.20.0 255.255.255.192 10.0.12.2
ip route 10.0.23.0 255.255.255.252 10.0.12.2
end
\`\`\`

Pada \`R2\` (menuju kedua LAN):

\`\`\`text
configure terminal
ip route 192.168.10.0 255.255.255.192 10.0.12.1
ip route 192.168.20.0 255.255.255.192 10.0.23.2
end
\`\`\`

Pada \`R3\`:

\`\`\`text
configure terminal
ip route 192.168.10.0 255.255.255.192 10.0.23.1
ip route 10.0.12.0 255.255.255.252 10.0.23.1
end
\`\`\`

> [!NOTE]
> Pada link Ethernet, gunakan **next-hop IP** (atau next-hop bersama exit interface). Static route yang hanya memakai exit interface pada Ethernet memicu ARP untuk setiap tujuan dan tidak disarankan.

### 2. Default route

Untuk router tepi yang hanya punya satu jalan keluar (misalnya \`R1\` mengarah ke \`R2\`):

\`\`\`text
configure terminal
ip route 0.0.0.0 0.0.0.0 10.0.12.2
end
\`\`\`

### 3. Floating static route

Contoh \`R1\` memiliki jalur cadangan lewat link lain \`10.0.13.2\`:

\`\`\`text
configure terminal
ip route 192.168.20.0 255.255.255.192 10.0.12.2
ip route 192.168.20.0 255.255.255.192 10.0.13.2 200
end
\`\`\`

Rute dengan AD 200 baru masuk tabel routing saat rute AD 1 hilang.

### 4. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show ip route
show ip route static
show ip route 192.168.20.0
show running-config | include ip route
ping 192.168.20.10
traceroute 192.168.20.10
\`\`\`

### 5. Server Debian pada jaringan routing

Server di LAN-A memakai gateway router:

\`\`\`text
auto ens33
iface ens33 inet static
    address 192.168.10.10/26
    gateway 192.168.10.1
\`\`\`

Rute tambahan di Linux (sementara dan permanen):

\`\`\`bash
ip route add 192.168.20.0/26 via 192.168.10.1
ip route
\`\`\`

Baris permanen di \`/etc/network/interfaces\` di bawah interface terkait:

\`\`\`text
    up ip route add 192.168.20.0/26 via 192.168.10.1
\`\`\`

## Output yang Diharapkan

\`\`\`text
R1#show ip route
Gateway of last resort is not set

      10.0.0.0/8 is variably subnetted, 3 subnets, 2 masks
C        10.0.12.0/30 is directly connected, GigabitEthernet0/1
L        10.0.12.1/32 is directly connected, GigabitEthernet0/1
S        10.0.23.0/30 [1/0] via 10.0.12.2
      192.168.10.0/26 is subnetted, 1 subnets
C        192.168.10.0 is directly connected, GigabitEthernet0/0
S     192.168.20.0/26 [1/0] via 10.0.12.2
\`\`\`

\`\`\`text
$ traceroute 192.168.20.10
 1  192.168.10.1
 2  10.0.12.2
 3  10.0.23.2
 4  192.168.20.10
\`\`\`

## Kesalahan Umum

- **Rute hanya satu arah:** Ping terkirim tetapi balasan tidak kembali karena router tujuan tidak punya rute kembali.
- **Salah next-hop atau mask:** Rute muncul tetapi paket tidak sampai.
- **Next-hop tidak terjangkau:** Rute tidak masuk tabel routing.
- **Lupa rute ke link point-to-point jauh:** Ping ke interface router jauh gagal.
- **Default route di tempat yang salah:** Terjadi routing loop.
- **Lupa menyimpan konfigurasi:** Rute hilang setelah reload.
- **Server tidak memiliki gateway atau gateway salah:** Server hanya dapat berkomunikasi di segmennya.

## Troubleshooting

Jika dua LAN tidak dapat saling ping:

1. Ping gateway lokal, lalu next-hop, lalu tujuan secara bertahap.
2. \`show ip route\` pada tiap router di jalur, pastikan ada rute ke kedua arah.
3. \`traceroute\` untuk melihat hop terakhir yang merespons.
4. \`show ip interface brief\` untuk memastikan interface \`up/up\`.
5. Periksa gateway default pada host.
6. Ingat: setiap router di jalur harus tahu cara menuju tujuan **dan** cara kembali ke sumber.

## Latihan Praktik

1. Bangun topologi tiga router dan konfigurasikan static route agar LAN-A dan LAN-B saling ping.
2. Ganti seluruh rute di \`R1\` dengan satu default route menuju \`R2\` dan buktikan konektivitas tetap berjalan.
3. Tambahkan jalur cadangan dengan floating static route, putuskan link utama, dan amati perubahan tabel routing.
4. Tambahkan server Debian di LAN-A dan buktikan server dapat diakses dari LAN-B.

## Checklist Pengetahuan

- [ ] Saya dapat membaca tabel routing dan arti kode rute
- [ ] Saya dapat membuat static route dan default route dengan next-hop
- [ ] Saya dapat membuat floating static route dengan AD lebih besar
- [ ] Saya dapat memecahkan masalah routing satu arah
`,"../content/network/stp-rstp-dan-etherchannel.md":`---
title: Spanning Tree Protocol (STP/RSTP) dan EtherChannel
month: 2027-01
order: 3
difficulty: Menengah
duration: 60 menit
prerequisites: VLAN, trunking 802.1Q, dan Inter-VLAN routing
summary: Memahami pencegahan loop Layer 2 dengan STP/RSTP (root bridge, port role, PortFast, BPDU Guard) dan menggabungkan link fisik dengan EtherChannel LACP/PAgP.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan mengapa loop Layer 2 berbahaya dan bagaimana STP mencegahnya.
- Menentukan root bridge, port role, dan port state, serta mengatur prioritas bridge.
- Mengaktifkan Rapid PVST+, PortFast, dan BPDU Guard.
- Mengonfigurasi EtherChannel dengan LACP dan memverifikasinya.

## Prasyarat

- Materi VLAN dan Trunking 802.1Q.
- Topologi dengan minimal 3 switch yang saling terhubung membentuk segitiga.

## Penjelasan Konsep

Pada jaringan switch dengan link redundan, frame broadcast dapat berputar tanpa henti (**broadcast storm**) dan tabel MAC menjadi tidak stabil. **STP** (IEEE 802.1D) memblokir sebagian link secara logis sehingga topologi menjadi pohon tanpa loop, tetapi link cadangan siap dipakai saat link utama gagal.

### Proses STP

1. Pilih satu **root bridge**: switch dengan **Bridge ID** terkecil (prioritas lalu MAC address). Prioritas bawaan \`32768\` ditambah VLAN ID.
2. Setiap switch non-root memilih satu **root port** (jalur dengan biaya terkecil ke root).
3. Setiap segmen memilih satu **designated port**.
4. Sisanya menjadi **alternate/blocked port**.

| Kecepatan link | Biaya STP (klasik) |
|---|---|
| 10 Mbps | 100 |
| 100 Mbps | 19 |
| 1 Gbps | 4 |
| 10 Gbps | 2 |

### Varian STP

| Mode | Standar | Konvergensi | Keterangan |
|---|---|---|---|
| PVST+ | 802.1D | 30-50 detik | Bawaan Cisco, satu instance per VLAN |
| Rapid PVST+ | 802.1w | Beberapa detik | Disarankan untuk lomba |
| MST | 802.1s | Cepat | Menggabungkan VLAN ke beberapa instance |

Port role pada RSTP: root, designated, alternate, backup. Port state: discarding, learning, forwarding.

### EtherChannel

**EtherChannel** menggabungkan beberapa link fisik menjadi satu link logis (\`Port-channel\`). Bandwidth bertambah, redundan, dan STP memperlakukannya sebagai satu link sehingga tidak ada port yang diblokir.

| Protokol | Standar | Mode |
|---|---|---|
| LACP | IEEE 802.3ad | \`active\`, \`passive\` |
| PAgP | Cisco | \`desirable\`, \`auto\` |
| Statis | - | \`on\` |

Kombinasi yang membentuk channel: \`active-active\`, \`active-passive\`, \`desirable-desirable\`, \`desirable-auto\`, dan \`on-on\`. Kombinasi \`passive-passive\` atau \`auto-auto\` tidak akan membentuk channel.

## Contoh Praktis

Tiga switch \`SW1\`, \`SW2\`, \`SW3\` membentuk segitiga. \`SW1\` harus menjadi root bridge VLAN 10, 20, 30, dan \`SW2\` menjadi root cadangan. Link \`SW1\`-\`SW2\` memakai dua kabel (\`Gi0/1\` dan \`Gi0/2\`) yang digabung menjadi \`Port-channel1\`. Port PC harus langsung forwarding dan terlindung dari switch liar.

## Perintah dan Konfigurasi

### 1. Mengaktifkan Rapid PVST+

Lakukan di semua switch:

\`\`\`text
configure terminal
spanning-tree mode rapid-pvst
end
\`\`\`

### 2. Menentukan root bridge

Cara otomatis (prioritas diatur ke 24576 atau lebih rendah):

\`\`\`text
configure terminal
spanning-tree vlan 10,20,30 root primary
end
\`\`\`

Pada root cadangan:

\`\`\`text
configure terminal
spanning-tree vlan 10,20,30 root secondary
end
\`\`\`

Cara manual:

\`\`\`text
configure terminal
spanning-tree vlan 10 priority 4096
end
\`\`\`

Prioritas harus kelipatan 4096.

### 3. PortFast dan BPDU Guard

Hanya untuk port yang terhubung ke PC atau server:

\`\`\`text
configure terminal
interface range FastEthernet0/1 - 12
 spanning-tree portfast
 spanning-tree bpduguard enable
 end
\`\`\`

Atau aktifkan global untuk semua port access:

\`\`\`text
configure terminal
spanning-tree portfast default
spanning-tree portfast bpduguard default
end
\`\`\`

> [!WARNING]
> Jangan aktifkan PortFast pada port yang terhubung ke switch lain. BPDU Guard akan mematikan port (\`err-disabled\`) jika menerima BPDU. Pulihkan dengan \`shutdown\` lalu \`no shutdown\`.

### 4. EtherChannel dengan LACP

Lakukan di kedua sisi (contoh \`SW1\`, lalu samakan di \`SW2\`):

\`\`\`text
configure terminal
interface range GigabitEthernet0/1 - 2
 channel-group 1 mode active
exit
interface Port-channel1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30,99
 end
\`\`\`

Sisi lawan memakai \`mode active\` atau \`mode passive\`.

Untuk PAgP, ganti dengan \`channel-protocol pagp\` dan mode \`desirable\` atau \`auto\`.

> [!IMPORTANT]
> Semua anggota channel harus memiliki konfigurasi identik: kecepatan, duplex, mode switchport, native VLAN, dan allowed VLAN. Konfigurasi yang berbeda membuat port ditangguhkan (\`s\`).

### 5. Verifikasi

\`\`\`text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
show etherchannel summary
show interfaces port-channel 1
show interfaces status err-disabled
\`\`\`

## Output yang Diharapkan

\`\`\`text
SW1#show spanning-tree vlan 10
VLAN0010
  Spanning tree enabled protocol rstp
  Root ID    Priority    24586
             This bridge is the root

Interface        Role Sts Cost      Prio.Nbr Type
Gi0/1            Desg FWD 4         128.25   P2p
Gi0/2            Desg FWD 4         128.26   P2p
\`\`\`

\`\`\`text
SW1#show etherchannel summary
Group  Port-channel  Protocol    Ports
------+-------------+-----------+----------------------------------------------
1      Po1(SU)         LACP      Gi0/1(P)    Gi0/2(P)
\`\`\`

\`SU\` berarti Layer 2 dan in use. \`P\` berarti anggota bundled di port-channel. Huruf \`D\` (down) atau \`s\` (suspended) menandakan masalah.

## Kesalahan Umum

- **Root bridge tidak direncanakan:** Switch tua atau berkinerja rendah terpilih sebagai root karena MAC terkecil.
- **Prioritas bukan kelipatan 4096:** Perintah ditolak.
- **Mode tidak kompatibel (\`auto-auto\`, \`passive-passive\`):** Channel tidak terbentuk.
- **Konfigurasi anggota channel berbeda:** Port suspended.
- **Mengonfigurasi \`Port-channel\` tetapi lupa memasukkan interface ke \`channel-group\`:** Tidak ada bundling.
- **PortFast pada link antar switch:** Risiko loop sementara.
- **Mencampur protokol LACP dan PAgP di dua sisi:** Channel gagal.

## Troubleshooting

Jika terjadi loop atau jaringan lambat:

1. Cari lampu port berkedip cepat dan CPU switch tinggi (\`show processes cpu\`).
2. \`show spanning-tree\` untuk memeriksa root bridge dan port yang diblokir.
3. \`show mac address-table\` jika alamat MAC berpindah-pindah port.

Jika EtherChannel tidak naik:

1. \`show etherchannel summary\` dan lihat flag port.
2. \`show running-config interface Gi0/1\` pada kedua sisi dan bandingkan.
3. Pastikan mode kompatibel dan protokol sama.
4. Pastikan kecepatan dan duplex sama.
5. Matikan dan nyalakan kembali anggota dengan \`shutdown\` lalu \`no shutdown\` setelah memperbaiki.

## Latihan Praktik

1. Bangun tiga switch segitiga dengan Rapid PVST+. Jadikan \`SW1\` root primary dan \`SW2\` root secondary, lalu buktikan dengan \`show spanning-tree root\`.
2. Putuskan link utama dan amati perpindahan port role.
3. Aktifkan PortFast dan BPDU Guard di port PC, lalu sambungkan switch liar untuk mengamati \`err-disabled\`.
4. Gabungkan dua link \`SW1\`-\`SW2\` dengan LACP sebagai trunk dan buktikan dengan \`show etherchannel summary\`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan bagaimana STP memilih root bridge dan port role
- [ ] Saya dapat mengatur root primary dan secondary dengan Rapid PVST+
- [ ] Saya dapat mengaktifkan PortFast dan BPDU Guard dengan aman
- [ ] Saya dapat membentuk EtherChannel LACP dan memverifikasinya
`,"../content/network/vlan-access-port-dan-trunking.md":`---
title: VLAN, Access Port, dan Trunking 802.1Q
month: 2027-01
order: 1
difficulty: Menengah
duration: 50 menit
prerequisites: Dasar Cisco IOS CLI, subnetting dan VLSM, cara kerja switch Layer 2
summary: Memahami konsep VLAN, membuat VLAN dan access port, mengatur trunk 802.1Q antar switch dengan native VLAN, serta memverifikasi dan memecahkan masalah VLAN.
---

## Tujuan Belajar

Setelah mempelajari sub bab ini, peserta diharapkan mampu:

- Menjelaskan fungsi VLAN dan manfaat segmentasi Layer 2.
- Membuat VLAN, memberi nama, dan menetapkan access port.
- Mengonfigurasi trunk 802.1Q antar switch dan mengatur allowed VLAN serta native VLAN.
- Memverifikasi dan memecahkan masalah VLAN dan trunk.

## Prasyarat

- Materi Dasar Cisco IOS CLI dan Pengalamatan IPv4 serta VLSM.
- Simulator dengan minimal 2 switch dan 4 PC.

## Penjelasan Konsep

**VLAN** (*Virtual LAN*) membagi satu switch fisik menjadi beberapa domain broadcast logis. Perangkat di VLAN berbeda tidak dapat berkomunikasi langsung di Layer 2; diperlukan perangkat Layer 3 (lihat materi Inter-VLAN Routing).

Manfaat VLAN: mengurangi broadcast, meningkatkan keamanan, dan memudahkan pengelolaan berdasarkan fungsi (bukan lokasi fisik).

| Jenis port | Fungsi | Tag VLAN |
|---|---|---|
| Access | Terhubung ke PC atau server, satu VLAN | Tanpa tag |
| Trunk | Terhubung antar switch atau ke router, membawa banyak VLAN | Tag 802.1Q |

**802.1Q** menyisipkan 4 byte tag ke frame Ethernet yang berisi VLAN ID (1-4094). Frame dari **native VLAN** dikirim tanpa tag (bawaan VLAN 1).

| Rentang VLAN | Keterangan |
|---|---|
| 1 | Default, tidak dapat dihapus |
| 2-1001 | Normal range |
| 1002-1005 | Cadangan (FDDI/Token Ring) |
| 1006-4094 | Extended range |

> [!NOTE]
> Praktik baik: pindahkan semua port yang tidak dipakai ke VLAN khusus dan matikan (\`shutdown\`), serta ubah native VLAN ke VLAN yang tidak dipakai pengguna.

## Contoh Praktis

Dua switch \`SW1\` dan \`SW2\` terhubung lewat port trunk \`Gi0/1\`. Rencana VLAN:

| VLAN | Nama | Subnet | Port |
|---|---|---|---|
| 10 | GURU | 192.168.10.0/26 | Fa0/1 - Fa0/5 |
| 20 | SISWA | 192.168.10.64/26 | Fa0/6 - Fa0/10 |
| 30 | SERVER | 192.168.10.128/26 | Fa0/11 - Fa0/12 |
| 99 | NATIVE | - | Native VLAN trunk |

PC di VLAN yang sama pada switch berbeda harus saling ping, sedangkan antar VLAN belum bisa sebelum ada routing.

## Perintah dan Konfigurasi

### 1. Membuat VLAN

\`\`\`text
enable
configure terminal
vlan 10
 name GURU
vlan 20
 name SISWA
vlan 30
 name SERVER
vlan 99
 name NATIVE
 exit
\`\`\`

### 2. Access port

\`\`\`text
interface range FastEthernet0/1 - 5
 switchport mode access
 switchport access vlan 10
interface range FastEthernet0/6 - 10
 switchport mode access
 switchport access vlan 20
interface range FastEthernet0/11 - 12
 switchport mode access
 switchport access vlan 30
 end
\`\`\`

### 3. Trunk 802.1Q

Lakukan di kedua switch:

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk native vlan 99
 switchport trunk allowed vlan 10,20,30,99
 end
\`\`\`

Pada switch Layer 3 atau model yang mendukung beberapa enkapsulasi, tambahkan \`switchport trunk encapsulation dot1q\` sebelum \`switchport mode trunk\`.

### 4. Menonaktifkan DTP dan mengamankan port kosong

\`\`\`text
configure terminal
interface GigabitEthernet0/1
 switchport nonegotiate
interface range FastEthernet0/13 - 24
 switchport mode access
 switchport access vlan 999
 shutdown
 end
\`\`\`

> [!WARNING]
> Kedua ujung trunk harus memakai native VLAN yang sama. Jika berbeda, muncul pesan \`CDP native VLAN mismatch\` dan trafik dapat bocor antar VLAN.

### 5. Menyimpan dan verifikasi

\`\`\`text
copy running-config startup-config
show vlan brief
show interfaces trunk
show interfaces GigabitEthernet0/1 switchport
show mac address-table
\`\`\`

### 6. Mengatur IP manajemen switch

\`\`\`text
configure terminal
interface vlan 30
 ip address 192.168.10.130 255.255.255.192
 no shutdown
exit
ip default-gateway 192.168.10.129
end
\`\`\`

## Output yang Diharapkan

\`\`\`text
SW1#show vlan brief
VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Fa0/13, Fa0/14, Fa0/15 ...
10   GURU                             active    Fa0/1, Fa0/2, Fa0/3, Fa0/4, Fa0/5
20   SISWA                            active    Fa0/6, Fa0/7, Fa0/8, Fa0/9, Fa0/10
30   SERVER                           active    Fa0/11, Fa0/12
99   NATIVE                           active
\`\`\`

\`\`\`text
SW1#show interfaces trunk
Port        Mode         Encapsulation  Status        Native vlan
Gi0/1       on           802.1q         trunking      99

Port        Vlans allowed on trunk
Gi0/1       10,20,30,99
\`\`\`

## Kesalahan Umum

- **VLAN belum dibuat sebelum dipasang ke port:** Pada beberapa perangkat, VLAN dibuat otomatis tetapi tanpa nama; periksa dengan \`show vlan brief\`.
- **Mengatur trunk hanya di satu sisi:** Link tidak membawa VLAN, PC antar switch tidak bisa saling ping.
- **Allowed VLAN tidak mencakup VLAN yang dipakai:** Trafik VLAN tersebut tidak melewati trunk.
- **Native VLAN berbeda di dua ujung:** Peringatan mismatch dan kebocoran VLAN.
- **Lupa \`copy running-config startup-config\`:** Konfigurasi hilang setelah reload.
- **Port PC dibiarkan mode dynamic:** Berisiko menjadi trunk tak sengaja. Tetapkan \`switchport mode access\`.
- **Menambah VLAN ke allowed list dengan \`allowed vlan 40\`:** Perintah ini **mengganti** daftar. Gunakan \`allowed vlan add 40\`.

## Troubleshooting

Jika PC di VLAN yang sama tidak dapat saling ping:

1. \`show vlan brief\` pada kedua switch: pastikan port berada di VLAN yang benar.
2. \`show interfaces trunk\`: pastikan trunk aktif dan VLAN termasuk allowed dan tidak ter-prune.
3. Pastikan IP dan mask PC satu subnet.
4. \`show mac address-table vlan 10\` untuk melihat apakah MAC PC terpelajari.
5. \`show interfaces status\` untuk mencari port \`err-disabled\` atau \`notconnect\`.
6. Cek native VLAN dan \`show cdp neighbors\` bila ada pesan mismatch.

## Latihan Praktik

1. Bangun topologi 2 switch dengan VLAN 10, 20, dan 30, lalu pasang PC pada masing-masing VLAN di kedua switch.
2. Konfigurasikan trunk dengan native VLAN 99 dan allowed VLAN terbatas, buktikan dengan \`show interfaces trunk\`.
3. Buktikan PC satu VLAN beda switch saling ping, sedangkan antar VLAN gagal.
4. Pindahkan semua port tidak terpakai ke VLAN 999 dan matikan, lalu tunjukkan hasilnya di \`show interfaces status\`.

## Checklist Pengetahuan

- [ ] Saya dapat menjelaskan fungsi VLAN dan perbedaan access serta trunk
- [ ] Saya dapat membuat VLAN dan menetapkan access port
- [ ] Saya dapat mengonfigurasi trunk 802.1Q dengan native dan allowed VLAN
- [ ] Saya dapat memverifikasi dan memecahkan masalah VLAN
`,"../content/troubleshooting/_modul.md":`---\r
title: Troubleshooting\r
shortTitle: Troubleshooting\r
difficulty: Pemula\r
summary: Pengantar pendekatan terstruktur untuk mengumpulkan gejala, melokalisasi gangguan, memeriksa bukti, dan memverifikasi pemulihan sistem maupun jaringan.\r
---\r
\r
- Pengantar metodologi troubleshooting sistem dan jaringan\r
`,"../content/troubleshooting/pengantar-troubleshooting-sistem-jaringan.md":`---\r
title: Pengantar Troubleshooting Sistem dan Jaringan\r
month: 2027-06\r
order: 1\r
difficulty: Pemula\r
duration: 40 menit\r
prerequisites: Memahami perintah dasar Debian, alamat IP, dan konsep jaringan dasar\r
summary: Mengenal alur troubleshooting yang sistematis, pemeriksaan berlapis, penggunaan bukti baca-saja, dan pencatatan hasil sebelum mengubah konfigurasi.\r
---\r
\r
## Tujuan Belajar\r
\r
Setelah mempelajari sub bab ini, peserta mampu:\r
\r
- Menjelaskan tahapan troubleshooting dari gejala hingga verifikasi pemulihan.\r
- Mengelompokkan gangguan berdasarkan lapisan jaringan atau komponen sistem.\r
- Memilih pemeriksaan baca-saja yang sesuai sebelum mengubah konfigurasi.\r
- Mencatat temuan, hipotesis, tindakan, dan hasil secara ringkas.\r
\r
## Prasyarat\r
\r
- Mengenal perintah CLI dasar Debian dan status layanan \`systemd\`.\r
- Memahami alamat IP, gateway, DNS, interface, dan konsep dasar OSI/TCP-IP.\r
- Mengetahui perintah verifikasi dasar Cisco IOS.\r
\r
## Penjelasan Konsep\r
\r
Troubleshooting adalah proses mencari penyebab gangguan berdasarkan bukti, bukan menebak konfigurasi lalu mengubah banyak hal sekaligus. Mulailah dengan mendefinisikan masalah yang dapat diamati: layanan apa yang gagal, siapa yang terdampak, kapan masalah dimulai, dan apakah gangguan terjadi terus-menerus atau sesekali.\r
\r
Alur dasar yang dapat digunakan:\r
\r
1. **Tentukan dampak dan ruang lingkup:** satu client, satu VLAN, satu server, atau seluruh jaringan.\r
2. **Kumpulkan gejala dan kondisi awal:** catat pesan error, waktu kejadian, perubahan terakhir, dan perangkat yang masih berfungsi.\r
3. **Periksa dari lapisan terendah yang relevan:** koneksi fisik/link, interface dan IP, routing, DNS, lalu layanan/aplikasi.\r
4. **Buat hipotesis yang bisa diuji:** pilih pemeriksaan yang dapat membuktikan atau menolak satu kemungkinan.\r
5. **Ubah satu hal pada satu waktu:** minta persetujuan bila perubahan berdampak, catat nilai awal, dan siapkan cara mengembalikan perubahan.\r
6. **Verifikasi dari sisi yang terdampak:** pastikan layanan pulih, uji ulang alur yang gagal, dan dokumentasikan hasilnya.\r
\r
> [!IMPORTANT]\r
> Pada tahap pengumpulan bukti, utamakan perintah baca-saja. Jangan menjalankan perintah yang mengubah konfigurasi atau menghapus data sebelum dampak dan rencana pemulihannya dipahami.\r
\r
## Contoh Praktis\r
\r
Client tidak dapat mengakses situs internal melalui nama \`portal.lab\`. Server terlihat hidup, tetapi penyebabnya belum diketahui. Jangan langsung mengganti DNS atau me-restart semua perangkat. Catat client yang terdampak, alamat server yang diharapkan, hasil resolusi nama, konektivitas IP, status web server, dan perubahan terakhir.\r
\r
## Perintah dan Konfigurasi\r
\r
### Pemeriksaan awal Debian\r
\r
Perintah berikut mengumpulkan informasi tanpa mengubah konfigurasi:\r
\r
\`\`\`bash\r
ip -br link\r
ip -br address\r
ip route\r
getent hosts portal.lab\r
ss -tulpn\r
systemctl status nginx --no-pager\r
journalctl -u nginx -n 30 --no-pager\r
\`\`\`\r
\r
Pilih pemeriksaan sesuai gejala. Contohnya, \`ip route\` membantu memeriksa gateway, \`getent hosts\` menunjukkan hasil resolusi nama yang digunakan sistem, dan \`journalctl\` menampilkan log layanan.\r
\r
### Pemeriksaan awal Cisco IOS\r
\r
\`\`\`text\r
show ip interface brief\r
show ip route\r
show interfaces status\r
show vlan brief\r
\`\`\`\r
\r
Hasil perintah perlu dibaca dalam konteks topologi dan kondisi normal yang diharapkan. Satu keluaran saja biasanya belum cukup untuk memastikan akar masalah.\r
\r
### Catatan investigasi\r
\r
| Waktu | Gejala dan dampak | Pemeriksaan/bukti | Hipotesis | Tindakan dan verifikasi |\r
|---|---|---|---|---|\r
| Catat waktu | Apa yang gagal dan siapa yang terdampak | Perintah atau pesan yang diamati | Kemungkinan yang akan diuji | Isi setelah tindakan disetujui |\r
\r
## Output yang Diharapkan\r
\r
- Peserta memiliki urutan pemeriksaan yang dimulai dari gejala dan bukti.\r
- Gangguan dapat dikelompokkan sebagai masalah link, IP/routing, DNS, layanan, atau aplikasi.\r
- Catatan investigasi memisahkan fakta yang diamati dari hipotesis.\r
- Sebelum perubahan dilakukan, kondisi awal dan rencana verifikasi/pemulihan sudah diketahui.\r
\r
## Kesalahan Umum\r
\r
- **Mengubah banyak konfigurasi sekaligus:** penyebab sebenarnya menjadi sulit ditemukan dan perubahan yang membantu tidak dapat diidentifikasi.\r
- **Menganggap ping gagal selalu berarti server mati:** ICMP dapat dibatasi, sementara layanan tertentu tetap berjalan.\r
- **Langsung me-restart layanan:** bukti awal bisa hilang dan gangguan sementara dapat tertutup tanpa akar masalah diketahui.\r
- **Tidak mencatat kondisi awal:** perubahan tidak dapat dibandingkan atau dikembalikan dengan yakin.\r
- **Mengambil kesimpulan dari satu perintah:** pemeriksaan perlu saling mendukung dan sesuai dengan ruang lingkup gangguan.\r
\r
## Troubleshooting\r
\r
Jika hasil pemeriksaan belum cukup untuk menentukan penyebab:\r
\r
1. Persempit ruang lingkup dengan membandingkan satu client/perangkat yang gagal dan satu yang berfungsi.\r
2. Catat output, waktu, alamat sumber/tujuan, dan pesan error yang tepat.\r
3. Lanjutkan ke lapisan berikutnya hanya setelah lapisan yang lebih rendah menunjukkan kondisi yang diharapkan.\r
4. Minta bantuan atau hentikan perubahan jika tindakan berisiko memutus akses atau menghilangkan data.\r
\r
## Latihan Praktik\r
\r
1. Gunakan skenario: satu client tidak dapat membuka \`portal.lab\`, sedangkan client lain berhasil.\r
2. Susun daftar pemeriksaan baca-saja untuk client, jalur IP, DNS, dan status layanan web.\r
3. Isi tabel investigasi dengan minimal tiga fakta yang perlu dikumpulkan dan dua hipotesis yang dapat diuji.\r
4. Jelaskan cara memverifikasi pemulihan tanpa mengubah lebih dari satu hal pada satu waktu.\r
\r
## Checklist Pengetahuan\r
\r
- [ ] Saya dapat memisahkan gejala, fakta, dan hipotesis.\r
- [ ] Saya dapat memilih pemeriksaan awal Debian atau Cisco IOS yang bersifat baca-saja.\r
- [ ] Saya memahami urutan pemeriksaan dari link/IP hingga layanan.\r
- [ ] Saya selalu menyiapkan verifikasi dan rencana pemulihan sebelum mengubah konfigurasi.\r
`}),gs=Object.assign({"../content/labs/_template.md":`---
title: Lab XX: Judul Praktikum
track: linux
month: 2027-01
order: 1
difficulty: Pemula
duration: 45 menit
tools: VirtualBox/VMware, ISO Debian 12, Terminal SSH
summary: Ringkasan singkat tujuan praktikum yang akan dikerjakan di lab.
---

## Tujuan Lab

- Peserta mampu menyiapkan lingkungan dan menyelesaikan konfigurasi sesuai requirement.
- Peserta mampu memverifikasi hasil kerja menggunakan perintah diagnostik.

## Alat yang Dibutuhkan

- Perangkat 1
- Perangkat 2

## Topologi dan Lingkungan

Jelaskan detail IP, hostname, dan hubungan antar perangkat pada lab ini.

## Soal Praktik

Tuliskan tugas yang harus diselesaikan peserta secara mandiri. Jangan menuliskan urutan konfigurasi atau perintah.

- Tugas konfigurasi 1.
- Tugas konfigurasi 2.
- Tugas verifikasi 1.

## Hasil yang Diharapkan

Jelaskan kondisi akhir yang menandakan lab berhasil.

## Kriteria Penilaian

- [ ] Kriteria 1
- [ ] Kriteria 2
`,"../content/labs/lab-01-setup-dasar-debian-ssh.md":"---\ntitle: Lab 01: Setup Dasar Debian Server, IP Statis, dan SSH\ntrack: linux\nmonth: 2026-12\norder: 1\ndifficulty: Pemula\nduration: 45 menit\ntools: VirtualBox / VMware, Debian 12 Server, Terminal Client (SSH)\nsummary: Praktik membangun server Debian awal dengan hostname sesuai ketentuan, IP statis /26, user non-root, dan akses SSH yang terverifikasi.\n---\n\n## Tujuan Lab\n\nPada akhir praktikum ini, peserta harus menyelesaikan konfigurasi dasar server Debian tanpa akses desktop GUI sehingga siap dikelola secara remote menggunakan SSH.\n\n## Alat yang Dibutuhkan\n\n- 1 unit Virtual Machine **Debian 12 Server** (mode network Bridge atau Host-Only/Internal Network yang terhubung ke PC client/simulator)\n- 1 unit **PC Client / Host** dengan aplikasi terminal (`ssh`)\n- Akses repositori Debian (ISO DVD atau mirror internet) untuk instalasi paket `openssh-server`\n\n## Topologi dan Lingkungan\n\n| Perangkat | Interface | IP Address | Prefix / Mask | Gateway |\n|---|---|---|---|---|\n| `R1` (Simulasi Gateway) | `Gi0/0` | `192.168.10.1` | `/26` (`255.255.255.192`) | — |\n| `srv1` (Debian Server) | `ens33` | `192.168.10.10` | `/26` (`255.255.255.192`) | `192.168.10.1` |\n| `PC-Client` | `eth0` | `192.168.10.20` | `/26` (`255.255.255.192`) | `192.168.10.1` |\n\n## Soal Praktik\n\nKerjakan konfigurasi server Debian sesuai data pada tabel topologi secara mandiri. Peserta bebas menentukan cara dan urutan kerja yang digunakan.\n\n- Ubah identitas server menjadi `srv1`.\n- Buat akun administrasi non-root dengan nama `peserta`.\n- Konfigurasikan alamat IP statis `192.168.10.10/26` pada interface VM, dengan gateway `192.168.10.1`.\n- Pastikan alamat IP dan konfigurasi jaringan tetap aktif setelah server reboot.\n- Pasang dan aktifkan layanan SSH server agar dapat digunakan untuk administrasi remote.\n- Pastikan SSH dapat menerima koneksi pada port TCP `22`.\n- Verifikasi konektivitas dan akses login jarak jauh dari PC Client.\n\n## Hasil yang Diharapkan\n\n- Perintah `hostname` menghasilkan `srv1`.\n- Interface `ens33` berstatus `UP` dan memiliki alamat `192.168.10.10/26` dengan `brd 192.168.10.63`.\n- Default route mengarah ke `192.168.10.1`.\n- Layanan `ssh` berstatus `active` pada port TCP `22`.\n- `PC-Client` berhasil melakukan ping dan masuk ke shell Debian menggunakan `ssh peserta@192.168.10.10`.\n\n## Kriteria Penilaian\n\n- [ ] Hostname server terbaca tepat `srv1` secara permanen setelah reboot\n- [ ] Alamat IP statis `192.168.10.10/26` dan gateway `192.168.10.1` aktif dan bertahan setelah reboot\n- [ ] Akun `peserta` berhasil login jarak jauh melalui SSH dari PC Client\n- [ ] Layanan `ssh` aktif (`enabled` dan `active`) serta terverifikasi pada port `22`\n","../content/labs/lab-02-subnetting-dan-ssh-cisco.md":"---\ntitle: Lab 02: Subnetting /26 dan Konfigurasi SSH Router Cisco\ntrack: network\nmonth: 2026-12\norder: 2\ndifficulty: Pemula\nduration: 45 menit\ntools: Cisco Packet Tracer / GNS3 / EVE-NG, Router Cisco IOS, Switch Layer 2\nsummary: Praktik merancang alokasi subnet /26 dari blok 192.168.10.0/24, mengonfigurasi interface router Cisco, dan mengamankan akses remote lewat SSHv2.\n---\n\n## Tujuan Lab\n\nPeserta mampu menerjemahkan tabel rencana subnetting menjadi konfigurasi nyata pada router Cisco IOS, menguji konektivitas antar host dalam segmen, dan mengelola router melalui SSH versi 2.\n\n## Alat yang Dibutuhkan\n\n- Simulator jaringan **Cisco Packet Tracer** atau **GNS3 / EVE-NG**\n- 1 unit Router Cisco (`R1`), 1 unit Switch (`SW1`), 1 server/PC (`srv1`), 1 PC Client (`PC-Client`)\n- Kabel straight-through UTP (virtual)\n\n## Topologi dan Lingkungan\n\n![Topologi lab dasar](images/topologi-dasar.svg)\n\nBlok jaringan awal `192.168.10.0/24` dipecah menjadi 4 subnet `/26`. Lab ini menggunakan **Subnet 1 (`192.168.10.0/26`)**:\n\n| Perangkat | Port | IP Address | Subnet Mask | Default Gateway |\n|---|---|---|---|---|\n| `R1` | `Gi0/0` | `192.168.10.1` | `255.255.255.192` | — |\n| `SW1` | Port akses default | (Layer 2 pass-through) | — | — |\n| `srv1` | `NIC` | `192.168.10.10` | `255.255.255.192` | `192.168.10.1` |\n| `PC-Client` | `NIC` | `192.168.10.20` | `255.255.255.192` | `192.168.10.1` |\n\n## Soal Praktik\n\nKerjakan seluruh konfigurasi pada topologi secara mandiri. Peserta bebas menentukan cara dan urutan kerja yang digunakan.\n\n- Terapkan pembagian subnet `/26` secara konsisten pada router, server, dan PC client sesuai tabel topologi.\n- Konfigurasikan identitas dan interface gateway router `R1` sebagai `192.168.10.1/26`.\n- Aktifkan akses administrasi remote router melalui SSH versi 2.\n- Buat proteksi akses privileged EXEC dan akun lokal administrator.\n- Konfigurasikan alamat IP statis pada `srv1` dan `PC-Client`.\n- Pastikan konfigurasi tetap tersimpan dan aktif setelah router di-`reload`.\n- Verifikasi konektivitas antar seluruh perangkat dan akses SSH ke router.\n\n## Hasil yang Diharapkan\n\n- Interface `GigabitEthernet0/0` pada `R1` berstatus `up/up` dengan IP `192.168.10.1/26`.\n- Router melaporkan bahwa remote login hanya tersedia melalui SSH versi 2.\n- `PC-Client` dapat melakukan ping ke `srv1` (`192.168.10.10`) dan ke gateway `R1` (`192.168.10.1`).\n- Login jarak jauh menggunakan akun lokal `admin` berhasil dan masuk ke mode administrasi sesuai password yang ditetapkan peserta.\n- Konfigurasi tersimpan di NVRAM (`startup-config`) sehingga tetap ada saat `reload`.\n\n## Kriteria Penilaian\n\n- [ ] Pembagian subnet `/26` diterapkan konsisten pada `R1`, `srv1`, dan `PC-Client`\n- [ ] Interface `R1` aktif (`up/up`) dan ping antar seluruh perangkat berhasil 100%\n- [ ] Router hanya menerima remote login lewat SSHv2 (bukan Telnet) menggunakan user `admin`\n- [ ] Konfigurasi tersimpan di `startup-config` dan tetap aktif setelah `reload`\n"}),_s=e=>e.replace(/^\uFEFF/,``).replace(/\r\n/g,`
`),vs=e=>_s(e).replace(/<!--[\s\S]*?-->/g,``);function ys(e){let t=_s(e),n=t.match(/^---\n([\s\S]*?)\n---\n?/);if(!n)return{meta:{},body:t};let r={};for(let e of n[1].split(`
`)){let t=e.indexOf(`:`);t>0&&(r[e.slice(0,t).trim()]=e.slice(t+1).trim())}return{meta:r,body:t.slice(n[0].length)}}var bs=Object.entries(hs).map(([e,t])=>{let[n,r]=e.split(`/`).slice(-2);return{module:n,slug:r.replace(/\.(md|txt)$/,``),...ys(t)}}),j=[`linux`,`network`,`troubleshooting`,`devops`].map(e=>{let t=bs.find(t=>t.module===e&&t.slug===`_modul`),n=(t?.body||``).split(`
`).filter(e=>e.startsWith(`- `)).map(e=>e.slice(2).trim()),r=bs.filter(t=>t.module===e&&!t.slug.startsWith(`_`)).map(t=>({module:e,slug:t.slug,title:t.meta.title||t.slug.replace(/-/g,` `),month:t.meta.month||``,order:Number(t.meta.order)||999,difficulty:t.meta.difficulty||`Pemula`,duration:t.meta.duration||`25 menit`,prerequisites:t.meta.prerequisites||``,summary:t.meta.summary||``,body:t.body})).sort((e,t)=>(e.month||`9999-99`).localeCompare(t.month||`9999-99`)||e.order-t.order||e.title.localeCompare(t.title));return{id:e,title:t?.meta.title||e,shortTitle:t?.meta.shortTitle||t?.meta.title||e,difficulty:t?.meta.difficulty||`Pemula → Menengah`,summary:t?.meta.summary||``,syllabus:n,lessons:r}}),xs=Object.entries(gs).map(([e,t])=>{let n=e.split(`/`).pop().replace(/\.(md|txt)$/,``),{meta:r,body:i}=ys(t);return{slug:n,title:r.title||n.replace(/-/g,` `),track:r.track||`linux`,month:r.month||``,order:Number(r.order)||999,difficulty:r.difficulty||`Pemula`,duration:r.duration||`45 menit`,tools:r.tools||``,summary:r.summary||``,body:i}}).filter(e=>!e.slug.startsWith(`_`)).sort((e,t)=>(e.month||`9999-99`).localeCompare(t.month||`9999-99`)||e.order-t.order||e.title.localeCompare(t.title)),Ss=[`Januari`,`Februari`,`Maret`,`April`,`Mei`,`Juni`,`Juli`,`Agustus`,`September`,`Oktober`,`November`,`Desember`],Cs=e=>{if(!e)return`Tanpa jadwal`;let[t,n]=e.split(`-`);return Ss[Number(n)-1]?`${Ss[Number(n)-1]} ${t}`:`Tanpa jadwal`},ws=vs(Object.values(ps)[0]||``).split(/^## /m).slice(1).map((e,t)=>{let[n,...r]=e.split(/^### /m),[i,a=``]=n.split(`
`)[0].split(`|`).map(e=>e.trim()),o={id:i,phase:`Bulan ${t+1}`,title:a,tingkat:``,level:``,tujuan:``,linux:[],network:[],troubleshooting:[],devops:[],praktik:[],output:``};for(let e of r){let[t,...n]=e.split(`
`),r=t.trim().toLowerCase();r===`tingkat`?o.tingkat=n.map(e=>e.trim()).filter(Boolean).join(` `):r===`level`?o.level=n.map(e=>e.trim()).filter(Boolean).join(` `):r===`output`||r===`tujuan`?o[r]=n.map(e=>e.trim()).filter(Boolean).join(` `):(r===`network`||r===`linux`||r===`troubleshooting`||r===`devops`||r===`praktik`)&&(o[r]=n.filter(e=>e.startsWith(`- `)).map(e=>e.slice(2).trim()))}return o}),Ts=vs(Object.values(ms)[0]||``).split(`
`).filter(e=>e.startsWith(`- `)).map((e,t)=>{let n=e.slice(2).trim(),r=n.indexOf(`|`);return r>0?{id:n.slice(0,r).trim(),label:n.slice(r+1).trim()}:{id:`comp-${t+1}`,label:n}});function Es(e,t){let[n,r]=v.useState(()=>{try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}});return v.useEffect(()=>{try{localStorage.setItem(e,JSON.stringify(n))}catch{}},[e,n]),[n,r,e=>r(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])]}var ec=`itnsa-recent-activity`;function tc(){try{let e=localStorage.getItem(ec),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function nc(e){try{let t=tc().filter(t=>t.id!==e.id||t.action!==e.action),n=[{...e,at:new Date().toISOString()},...t].slice(0,6);return localStorage.setItem(ec,JSON.stringify(n)),n}catch{return[]}}function rc(e){if(!e)return``;let t=Math.floor((Date.now()-new Date(e).getTime())/6e4);if(t<1)return`Baru saja`;if(t<60)return`${t} menit lalu`;let n=Math.floor(t/60);return n<24?`${n} jam lalu`:`${Math.floor(n/24)} hari lalu`}function ic({lab:e,isDone:t}){return A.jsxs(O,{className:`card exercise-card ${t?`is-done`:``}`,to:`/lab/${e.slug}`,children:[A.jsxs(`div`,{className:`exercise-card-head`,children:[A.jsxs(`span`,{className:`module-badge module-badge-${e.track}`,children:[A.jsx(is,{size:13,"aria-hidden":`true`}),e.track===`network`?`Network Lab`:`Linux Lab`]}),A.jsxs(`div`,{className:`exercise-meta-right`,children:[A.jsx(`span`,{className:`month-pill`,children:Cs(e.month)}),t&&A.jsxs(`span`,{className:`done-pill`,children:[A.jsx(ha,{size:12,"aria-hidden":`true`}),` Lulus`]})]})]}),A.jsx(`h3`,{children:e.title}),e.summary&&A.jsx(`p`,{className:`muted`,children:e.summary}),A.jsxs(`div`,{className:`exercise-card-foot`,children:[A.jsxs(`span`,{className:`meta-chip`,children:[A.jsx(Ca,{size:12,"aria-hidden":`true`}),` `,e.duration]}),A.jsx(`span`,{className:`meta-chip`,children:e.difficulty}),A.jsxs(`span`,{className:`exercise-cta`,children:[`Kerjakan soal lab `,A.jsx(da,{size:14,"aria-hidden":`true`})]})]})]})}function ac({label:e,current:t=0,total:n=0,showPercent:r=!0}){let i=Math.min(100,Math.round(t/(n>0?n:1)*100)),a=n>0&&t>=n;return A.jsxs(`div`,{className:`progress-indicator`,children:[e&&A.jsxs(`div`,{className:`progress-indicator-head`,children:[A.jsx(`span`,{children:e}),A.jsxs(`span`,{className:`progress-indicator-val ${a?`is-complete`:``}`,children:[t,`/`,n,r?` (${i}%)`:``]})]}),A.jsx(`div`,{className:`progress-track`,role:`progressbar`,"aria-valuenow":i,"aria-valuemin":0,"aria-valuemax":100,"aria-label":e||`Progres belajar`,children:A.jsx(`div`,{className:`progress-fill ${a?`is-complete`:``}`,style:{width:`${i}%`}})})]})}var oc={linux:To,network:po,troubleshooting:is,devops:eo};function sc(){let[e]=Es(`itnsa-done-lessons`,[]),[t]=Es(`itnsa-done-labs`,[]),[n]=Es(`itsna-training-progress-v1`,[]),r=new Date,i=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}`,a=Math.max(0,ws.findIndex(e=>e.id===i)),o=ws[a]||ws[0],s=[`linux`,`network`].map(e=>j.find(t=>t.id===e)).filter(Boolean),c=j.flatMap(e=>e.lessons),l=c.filter(t=>e.includes(`${t.module}/${t.slug}`)).length,u=xs.filter(e=>t.includes(e.slug)).length,d=Ts.filter(e=>n.includes(e.id)).length,f=xs.find(e=>!t.includes(e.slug))||xs[0],p=tc();return A.jsxs(`div`,{className:`shell page`,children:[A.jsxs(`section`,{className:`dashboard-header`,children:[A.jsxs(`div`,{className:`dashboard-header-main`,children:[A.jsx(`span`,{className:`eyebrow`,children:`Persiapan LKS ITNSA · Target Kabupaten Mei 2027`}),A.jsx(`h1`,{children:`Persiapan LKS ITNSA 2027`}),A.jsx(`p`,{className:`lead`,children:`Kuasai Linux dan Network untuk Kabupaten, lalu lanjutkan pengantar Troubleshooting dan DevOps di Provinsi.`})]}),o&&A.jsxs(`div`,{className:`card roadmap-focus-card`,children:[A.jsxs(`div`,{className:`roadmap-focus-top`,children:[A.jsx(`span`,{className:`roadmap-focus-kicker`,children:`Roadmap berjalan`}),A.jsx(`span`,{className:`roadmap-focus-level`,children:o.tingkat})]}),A.jsxs(`div`,{className:`roadmap-focus-content`,children:[A.jsxs(`span`,{className:`roadmap-focus-period`,children:[A.jsx(pa,{size:14,"aria-hidden":`true`}),Cs(o.id)]}),A.jsx(`h2`,{children:o.title}),A.jsx(`p`,{children:o.tujuan})]}),A.jsxs(`div`,{className:`roadmap-focus-bottom`,children:[A.jsxs(`div`,{className:`roadmap-focus-position`,children:[A.jsxs(`span`,{children:[`Bulan `,a+1,` dari `,ws.length]}),A.jsx(`div`,{className:`roadmap-focus-track`,"aria-hidden":`true`,children:A.jsx(`span`,{style:{width:`${(a+1)/ws.length*100}%`}})})]}),A.jsxs(O,{className:`btn primary roadmap-focus-action`,to:`/roadmap`,children:[`Lihat roadmap`,A.jsx(da,{size:15,"aria-hidden":`true`})]})]})]}),A.jsxs(`div`,{className:`summary-strip`,"aria-label":`Ringkasan progres belajar`,children:[A.jsxs(`div`,{className:`summary-item`,children:[A.jsx(`span`,{className:`summary-label`,children:`Materi selesai`}),A.jsxs(`strong`,{children:[l,` / `,c.length]}),A.jsx(`small`,{className:`muted`,children:`sub bab selesai`})]}),A.jsxs(`div`,{className:`summary-item`,children:[A.jsx(`span`,{className:`summary-label`,children:`Latihan lulus`}),A.jsxs(`strong`,{children:[u,` / `,xs.length]}),A.jsx(`small`,{className:`muted`,children:`lab lulus uji`})]}),A.jsxs(`div`,{className:`summary-item`,children:[A.jsx(`span`,{className:`summary-label`,children:`Kompetensi`}),A.jsxs(`strong`,{children:[d,` / `,Ts.length]}),A.jsx(`small`,{className:`muted`,children:`kompetensi siap`})]}),A.jsxs(`div`,{className:`summary-item`,children:[A.jsx(`span`,{className:`summary-label`,children:`Tahap saat ini`}),A.jsx(`strong`,{children:o?o.tingkat:`-`}),A.jsx(`small`,{className:`muted`,children:o?`${Cs(o.id)} · ${o.phase}`:``})]})]})]}),A.jsxs(`section`,{className:`section-block next-lab-section`,"aria-labelledby":`next-lab-heading`,children:[A.jsxs(`div`,{className:`section-top`,children:[A.jsxs(`div`,{children:[A.jsx(`h2`,{id:`next-lab-heading`,children:`Latihan terdekat`}),A.jsx(`p`,{className:`muted`,children:`Uji materi yang sedang dipelajari dengan praktik terarah.`})]}),A.jsxs(O,{className:`text-link`,to:`/lab`,children:[`Semua latihan `,A.jsx(da,{size:15,"aria-hidden":`true`})]})]}),f&&A.jsxs(`div`,{className:`card next-lab-card`,children:[A.jsx(`span`,{className:`eyebrow`,children:`Rekomendasi berikutnya`}),A.jsx(`h3`,{children:f.title}),A.jsx(`p`,{className:`muted`,children:f.summary}),A.jsxs(`div`,{className:`continue-meta`,children:[A.jsxs(`span`,{className:`meta-chip`,children:[A.jsx(Ca,{size:13,"aria-hidden":`true`}),` `,f.duration]}),A.jsx(`span`,{className:`meta-chip`,children:f.difficulty})]}),A.jsx(`div`,{className:`continue-actions`,children:A.jsxs(O,{className:`btn secondary`,to:`/lab/${f.slug}`,children:[A.jsx(is,{size:15,"aria-hidden":`true`}),` Kerjakan latihan`]})})]})]}),A.jsxs(`section`,{className:`section-block`,"aria-labelledby":`tracks-heading`,children:[A.jsxs(`div`,{className:`section-top`,children:[A.jsxs(`div`,{children:[A.jsx(`h2`,{id:`tracks-heading`,children:`Jalur Pembelajaran Utama`}),A.jsx(`p`,{className:`muted`,children:`Dua modul inti tingkat Kabupaten berjalan paralel hingga Mei 2027. Pengantar modul Provinsi tersedia setelahnya.`})]}),A.jsxs(O,{className:`text-link`,to:`/materi`,children:[`Buka semua materi `,A.jsx(da,{size:15,"aria-hidden":`true`})]})]}),A.jsx(`div`,{className:`module-grid`,children:s.map(t=>{let n=oc[t.id]||To,r=t.lessons.filter(n=>e.includes(`${t.id}/${n.slug}`)).length,i=t.lessons.filter(n=>!e.includes(`${t.id}/${n.slug}`)),a=i.length>0?i.slice(0,3):t.lessons.slice(0,3),o=i[0]||t.lessons[0];return A.jsxs(`section`,{className:`card module-card`,children:[A.jsxs(`div`,{className:`module-card-head`,children:[A.jsxs(`span`,{className:`module-badge module-badge-${t.id}`,children:[A.jsx(n,{size:15,"aria-hidden":`true`}),t.shortTitle]}),A.jsx(`span`,{className:`meta-chip`,children:t.difficulty})]}),A.jsx(`h3`,{children:t.title}),A.jsx(`p`,{className:`muted`,children:t.summary}),A.jsx(ac,{label:`${t.syllabus.length} topik kurikulum · ${t.lessons.length} sub bab tersedia`,current:r,total:t.lessons.length}),t.lessons.length>0&&A.jsx(`ol`,{className:`lesson-preview-list`,children:a.map(n=>{let r=t.lessons.findIndex(e=>e.slug===n.slug),i=e.includes(`${t.id}/${n.slug}`);return A.jsx(`li`,{children:A.jsxs(O,{to:`/materi/${t.id}/${n.slug}`,children:[A.jsxs(`span`,{className:`lesson-num`,children:[`0`,r+1]}),A.jsx(`span`,{className:`lesson-name`,children:n.title}),i&&A.jsx(ha,{size:14,className:`done-icon`,"aria-label":`Selesai`})]})},n.slug)})}),t.lessons.length>a.length&&A.jsxs(O,{className:`module-more-link`,to:`/materi`,children:[`Lihat semua `,t.lessons.length,` materi`,A.jsx(da,{size:14,"aria-hidden":`true`})]}),A.jsx(`div`,{className:`module-card-foot`,children:A.jsxs(O,{className:`btn primary`,to:o?`/materi/${t.id}/${o.slug}`:`/materi`,children:[o?r>0?`Lanjutkan jalur ini`:`Mulai belajar`:`Lihat silabus`,A.jsx(da,{size:15,"aria-hidden":`true`})]})})]},t.id)})})]}),A.jsxs(`section`,{className:`section-block`,"aria-labelledby":`roadmap-overview-heading`,children:[A.jsxs(`div`,{className:`section-top`,children:[A.jsxs(`div`,{children:[A.jsx(`h2`,{id:`roadmap-overview-heading`,children:`Ringkasan Roadmap (Des 2026 – Jun 2027)`}),A.jsx(`p`,{className:`muted`,children:`Posisi belajarmu pada tahap Kabupaten dan pengantar tahap Provinsi dalam roadmap 7 bulan.`})]}),A.jsxs(O,{className:`text-link`,to:`/roadmap`,children:[`Detail roadmap `,A.jsx(da,{size:15,"aria-hidden":`true`})]})]}),A.jsx(`div`,{className:`roadmap-strip`,children:ws.map((e,t)=>{let n=o?.id===e.id;return A.jsxs(O,{to:`/roadmap`,className:`roadmap-step ${n?`is-current`:``} ${t<a?`is-past`:``}`,children:[A.jsxs(`div`,{className:`roadmap-step-top`,children:[A.jsxs(`span`,{className:`roadmap-step-month`,children:[A.jsx(pa,{size:12,"aria-hidden":`true`}),` `,Cs(e.id)]}),n&&A.jsx(`span`,{className:`current-pill`,children:`Aktif`})]}),A.jsxs(`span`,{className:`roadmap-step-info`,children:[A.jsx(`strong`,{children:e.title}),A.jsxs(`small`,{className:`muted`,children:[e.tingkat?`Tahap ${e.tingkat} · `:``,e.phase]})]})]},e.id)})})]}),A.jsxs(`section`,{className:`section-block dashboard-bottom-grid`,children:[A.jsxs(`div`,{children:[A.jsxs(`div`,{className:`section-top`,children:[A.jsxs(`div`,{children:[A.jsx(`h2`,{children:`Latihan Tersedia`}),A.jsx(`p`,{className:`muted`,children:`Uji kemampuan konfigurasi langsung di VM dan simulator jaringan.`})]}),A.jsxs(O,{className:`text-link`,to:`/lab`,children:[`Semua latihan `,A.jsx(da,{size:15,"aria-hidden":`true`})]})]}),A.jsx(`div`,{className:`lab-stack`,children:xs.slice(0,2).map(e=>A.jsx(ic,{lab:e,isDone:t.includes(e.slug)},e.slug))})]}),A.jsxs(`div`,{children:[A.jsx(`div`,{className:`section-top`,children:A.jsxs(`div`,{children:[A.jsx(`h2`,{children:`Aktivitas Belajar Terbaru`}),A.jsx(`p`,{className:`muted`,children:`Catatan materi, lab, dan kompetensi terakhir di perangkat ini.`})]})}),A.jsx(`div`,{className:`card activity-card`,children:p.length>0?A.jsx(`ul`,{className:`activity-list`,children:p.map((e,t)=>A.jsx(`li`,{children:A.jsxs(O,{to:e.path||`/`,children:[A.jsx(`span`,{className:`activity-icon`,"aria-hidden":`true`,children:A.jsx(ho,{size:14})}),A.jsxs(`span`,{className:`activity-info`,children:[A.jsxs(`strong`,{children:[e.action,`: `,e.title]}),A.jsx(`small`,{className:`muted`,children:rc(e.at)})]})]})},`${e.id}-${e.action}-${t}`))}):A.jsxs(`div`,{className:`activity-empty`,children:[A.jsx(`p`,{className:`muted`,children:`Belum ada aktivitas belajar tercatat. Buka salah satu materi atau latihan untuk mulai merekam progresmu.`}),A.jsxs(O,{className:`text-link`,to:`/materi`,children:[`Mulai dari Modul 1 `,A.jsx(da,{size:14,"aria-hidden":`true`})]})]})})]})]})]})}function cc({items:e=[]}){return e.length?A.jsx(`nav`,{className:`breadcrumbs`,"aria-label":`Breadcrumb`,children:e.map((t,n)=>{let r=n===e.length-1;return A.jsxs(v.Fragment,{children:[n>0&&A.jsx(ya,{size:13,className:`crumb-sep`,"aria-hidden":`true`}),t.to&&!r?A.jsx(O,{to:t.to,children:t.label}):A.jsx(`span`,{"aria-current":r?`page`:void 0,children:t.label})]},`${t.label}-${n}`)})}):null}function lc({storageKey:e,items:t=[],onToggleItem:n}){let[r,,i]=Es(e,[]);return A.jsx(`div`,{className:`checklist`,children:t.map(e=>{let t=r.includes(e.id);return A.jsxs(`label`,{className:`check-item ${t?`checked`:``}`,children:[A.jsx(`input`,{type:`checkbox`,checked:t,onChange:()=>function(e){i(e.id),n&&n(e,!r.includes(e.id))}(e)}),A.jsx(`span`,{children:e.label})]},e.id)})})}var uc=`itsna-training-progress-v1`;function dc(){let[e]=Es(uc,[]),t=Ts.filter(t=>e.includes(t.id)).length;return A.jsxs(`section`,{className:`card progress-area`,"aria-labelledby":`tracker-heading`,children:[A.jsx(`div`,{className:`progress-top`,children:A.jsxs(`div`,{children:[A.jsxs(`strong`,{id:`tracker-heading`,children:[A.jsx(xa,{size:18,"aria-hidden":`true`}),` Checklist Kompetensi Lomba`]}),A.jsx(`p`,{className:`muted small`,children:`Centang kompetensi setelah peserta mampu menyelesaikan konfigurasi di lab secara mandiri dari soal yang diberikan.`})]})}),A.jsx(ac,{label:`Kesiapan Kompetensi Inti`,current:t,total:Ts.length}),A.jsx(lc,{storageKey:uc,items:Ts,onToggleItem:function(e,t){t&&nc({type:`competency`,id:e.id,title:e.label,action:`Menguasai kompetensi`,path:`/roadmap`})}})]})}function fc({item:e,filter:t=`all`,isCurrent:n=!1}){let[r]=Es(`itnsa-done-lessons`,[]),[i]=Es(`itnsa-done-labs`,[]),a=j.filter(e=>t===`all`||t===e.id).filter(t=>(e[t.id]||[]).length>0||t.lessons.some(t=>t.month===e.id)),o=a.flatMap(t=>t.lessons.filter(t=>t.month===e.id)),s=xs.filter(n=>n.month===e.id&&(t===`all`||t===n.track)),c=o.filter(e=>r.includes(`${e.module}/${e.slug}`)).length+s.filter(e=>i.includes(e.slug)).length,l=o.length+s.length,u=l>0&&c===l?`Selesai`:n?`Sedang berjalan`:l>0?`${c}/${l} selesai`:`Terjadwal`,d=l>0&&c===l?`status-done`:n?`status-current`:`status-planned`;return A.jsxs(`article`,{className:`card roadmap-month-card ${n?`is-current`:``}`,children:[A.jsxs(`div`,{className:`roadmap-month-head`,children:[A.jsxs(`div`,{children:[A.jsxs(`span`,{className:`month-index`,children:[e.tingkat&&`Tahap ${e.tingkat} · `,e.phase,` · `,Cs(e.id)]}),A.jsx(`h3`,{children:e.title})]}),A.jsx(`span`,{className:`roadmap-status ${d}`,children:u})]}),e.tujuan&&A.jsx(`p`,{className:`roadmap-objective`,children:e.tujuan}),A.jsx(`div`,{className:`track-cols`,children:a.map(t=>{let n=e[t.id]||[],i=t.lessons.filter(t=>t.month===e.id);return A.jsxs(`div`,{className:`track-col`,children:[A.jsxs(`h4`,{children:[A.jsx(`span`,{className:`mod-dot mod-dot-${t.id}`,"aria-hidden":`true`}),t.title]}),A.jsx(`ul`,{children:n.map(e=>A.jsx(`li`,{children:e},e))}),i.length>0&&A.jsx(`div`,{className:`linked-lessons`,children:i.map(e=>{let n=r.includes(`${t.id}/${e.slug}`);return A.jsxs(O,{className:`material-link ${n?`is-done`:``}`,to:`/materi/${t.id}/${e.slug}`,children:[A.jsxs(`span`,{children:[n&&A.jsx(ha,{size:13,"aria-label":`Selesai`}),e.title]}),A.jsx(da,{size:14,"aria-hidden":`true`})]},e.slug)})})]},t.id)})}),(e.praktik.length>0||s.length>0)&&A.jsxs(`div`,{className:`roadmap-practice-box`,children:[A.jsx(`strong`,{children:`Tugas Praktik`}),e.praktik.length>0&&A.jsx(`ul`,{children:e.praktik.map(e=>A.jsx(`li`,{children:e},e))}),s.length>0&&A.jsx(`div`,{className:`roadmap-lab-links`,children:s.map(e=>{let t=i.includes(e.slug);return A.jsxs(O,{className:`material-link ${t?`is-done`:``}`,to:`/lab/${e.slug}`,children:[A.jsxs(`span`,{children:[t?A.jsx(ha,{size:13,"aria-hidden":`true`}):A.jsx(is,{size:13,"aria-hidden":`true`}),e.title]}),A.jsx(da,{size:14,"aria-hidden":`true`})]},e.slug)})})]}),e.output&&A.jsxs(`div`,{className:`deliverable`,children:[A.jsx(`strong`,{children:`Kompetensi yang Diharapkan`}),A.jsx(`p`,{children:e.output})]})]})}var pc=(e=``)=>{let t=e.toLowerCase();return t.includes(`lanjutan`)?`advanced`:t.includes(`menengah`)?`intermediate`:`beginner`};function mc({module:e,topics:t,side:n}){return A.jsxs(`article`,{className:`roadmap-map-module roadmap-map-side-${n} roadmap-map-module-${e.id}`,children:[A.jsxs(`h3`,{children:[A.jsx(`span`,{className:`mod-dot mod-dot-${e.id}`,"aria-hidden":`true`}),e.title]}),A.jsx(`ul`,{children:t.map(e=>A.jsx(`li`,{children:e},e))})]})}function hc({item:e,modules:t}){let[n,...r]=t.filter(t=>(e[t.id]||[]).length>0);return A.jsxs(`article`,{className:`roadmap-map-row`,children:[n&&A.jsx(mc,{module:n,topics:e[n.id],side:`left`}),A.jsxs(`div`,{className:`roadmap-map-center`,children:[A.jsx(`span`,{className:`roadmap-map-level roadmap-map-level-${pc(e.level)}`,children:e.level}),A.jsxs(`div`,{className:`roadmap-map-node roadmap-map-node-${pc(e.level)} roadmap-map-stage-${e.tingkat.toLowerCase()}`,children:[A.jsxs(`small`,{children:[e.phase,` · `,Cs(e.id)]}),A.jsx(`strong`,{children:e.title})]})]}),r.length>0&&A.jsx(`div`,{className:`roadmap-map-right-stack`,children:r.map(t=>A.jsx(mc,{module:t,topics:e[t.id],side:`right`},t.id))})]})}function gc({items:e,modules:t}){let n=e.filter(e=>e.tingkat===`Kabupaten`),r=e.filter(e=>e.tingkat===`Provinsi`),i=n[n.length-1]?.output;return A.jsxs(`section`,{className:`card roadmap-map-card`,"aria-labelledby":`roadmap-map-heading`,children:[A.jsxs(`div`,{className:`roadmap-map-heading`,children:[A.jsxs(`div`,{children:[A.jsx(`h2`,{id:`roadmap-map-heading`,children:`Peta Jalur Belajar`}),A.jsx(`p`,{className:`muted`,children:`Ikuti node dari atas ke bawah. Cabang menunjukkan modul dan topik pada setiap fase.`})]}),A.jsx(`div`,{className:`roadmap-map-legend`,"aria-label":`Legenda tingkat materi`,children:[[`beginner`,`Pemula`],[`intermediate`,`Menengah`],[`advanced`,`Lanjutan`]].map(([e,t])=>A.jsx(`span`,{className:`roadmap-map-legend-item roadmap-map-legend-${e}`,children:t},e))})]}),A.jsxs(`div`,{className:`roadmap-map-flow`,children:[A.jsx(`div`,{className:`roadmap-map-root`,children:`Persiapan LKS ITNSA 2027`}),n.map(e=>A.jsx(hc,{item:e,modules:t},e.id)),A.jsxs(`div`,{className:`roadmap-map-goal`,children:[A.jsx(ns,{size:20,"aria-hidden":`true`}),A.jsxs(`div`,{children:[A.jsx(`small`,{children:`GOAL · TINGKAT KABUPATEN`}),A.jsx(`strong`,{children:`Juara LKS ITNSA tingkat Kabupaten`}),i&&A.jsx(`p`,{children:i})]})]}),r.length>0&&A.jsx(`div`,{className:`roadmap-map-transition`,children:`Lanjut ke tahap Provinsi`}),r.map(e=>A.jsx(hc,{item:e,modules:t},e.id))]})]})}function _c(){let[e,t]=v.useState(`all`),[n]=Es(`itnsa-done-lessons`,[]),[r]=Es(`itnsa-done-labs`,[]),i=new Date,a=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}`,o=j.reduce((e,t)=>e+t.lessons.length,0),s=j.reduce((e,t)=>e+t.lessons.filter(e=>n.includes(`${t.id}/${e.slug}`)).length,0),c=xs.filter(e=>r.includes(e.slug)).length;return A.jsxs(`div`,{className:`shell page roadmap-page`,children:[A.jsx(cc,{items:[{label:`Beranda`,to:`/`},{label:`Roadmap`}]}),A.jsxs(`div`,{className:`page-header`,children:[A.jsx(`span`,{className:`eyebrow`,children:`Roadmap 7 Bulan · Kabupaten lalu Provinsi · Sumber: roadmap.md`}),A.jsx(`h1`,{children:`Roadmap Persiapan LKS 2027`}),A.jsx(`p`,{className:`lead`,children:`Perjalanan belajar dari Desember 2026 hingga Juni 2027. Tahap Kabupaten berfokus pada dua modul inti, Linux dan Network; tahap Provinsi dimulai setelahnya dengan pengantar Troubleshooting dan DevOps.`})]}),A.jsxs(`div`,{className:`card roadmap-banner`,children:[A.jsxs(`div`,{className:`roadmap-banner-info`,children:[A.jsx(`strong`,{children:`Target Tahap Kabupaten: Berjuang Meraih Juara — Mei 2027`}),A.jsx(`p`,{children:`Dua modul inti: Linux System Administration dan Network Systems Administration. Tahap Provinsi berlanjut setelah target Kabupaten.`}),A.jsxs(`div`,{className:`roadmap-window`,children:[A.jsx(pa,{size:14,"aria-hidden":`true`}),A.jsx(`span`,{children:`Periode Roadmap: Desember 2026 – Juni 2027`})]})]}),A.jsx(`div`,{className:`roadmap-banner-progress`,children:A.jsx(ac,{label:`Materi & Lab Tersedia Selesai`,current:s+c,total:o+xs.length})})]}),A.jsx(gc,{items:ws,modules:j}),A.jsxs(`section`,{className:`roadmap-details`,"aria-labelledby":`roadmap-details-heading`,children:[A.jsx(`div`,{className:`section-top`,children:A.jsxs(`div`,{children:[A.jsx(`h2`,{id:`roadmap-details-heading`,children:`Rincian Materi per Bulan`}),A.jsx(`p`,{className:`muted`,children:`Pilih modul untuk melihat topik, materi tertulis, dan praktik terjadwal.`})]})}),A.jsxs(`div`,{className:`filters`,role:`tablist`,"aria-label":`Filter modul roadmap`,children:[A.jsx(`button`,{type:`button`,className:e===`all`?`active`:``,onClick:()=>t(`all`),children:`Semua Modul`}),j.map(n=>A.jsx(`button`,{type:`button`,className:e===n.id?`active`:``,onClick:()=>t(n.id),children:n.title},n.id))]}),A.jsx(`div`,{className:`roadmap-list`,children:ws.map(t=>A.jsx(fc,{item:t,filter:e,isCurrent:t.id===a},t.id))})]}),A.jsx(dc,{}),A.jsxs(`p`,{className:`roadmap-note`,children:[A.jsx(yo,{size:16,"aria-hidden":`true`}),`Mei 2027 adalah target juara tahap Kabupaten; materi pengantar Provinsi tersedia untuk tahap sesudahnya. Jadwal resmi lomba mengikuti pengumuman penyelenggara LKS.`]})]})}function vc({moduleId:e,moduleNumber:t,index:n,lesson:r,isDone:i}){return A.jsxs(O,{className:`lesson-card ${i?`is-done`:``}`,to:`/materi/${e}/${r.slug}`,children:[A.jsxs(`span`,{className:`lesson-num`,children:[t,`.`,n+1]}),A.jsxs(`span`,{className:`lesson-info`,children:[A.jsx(`strong`,{children:r.title}),r.summary&&A.jsx(`small`,{children:r.summary})]}),A.jsxs(`span`,{className:`lesson-meta`,children:[A.jsxs(`span`,{className:`meta-chip`,children:[A.jsx(Ca,{size:12,"aria-hidden":`true`}),` `,r.duration]}),A.jsx(`span`,{className:`month-pill`,children:Cs(r.month)}),i?A.jsxs(`span`,{className:`done-pill`,children:[A.jsx(ha,{size:12,"aria-hidden":`true`}),` Selesai`]}):A.jsx(da,{size:15,className:`lesson-arrow`,"aria-hidden":`true`})]})]})}function yc(e,t){let n=t||{};return(e[e.length-1]===``?[...e,``]:e).join((n.padRight?` `:``)+`,`+(n.padLeft===!1?``:` `)).trim()}var bc=/^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,xc=/^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,Sc={};function Cc(e,t){return((t||Sc).jsx?xc:bc).test(e)}var wc=/[ \t\n\f\r]/g;function Tc(e){return e.replace(wc,``)===``}var Ec=class{constructor(e,t,n){this.normal=t,this.property=e,n&&(this.space=n)}};Ec.prototype.normal={},Ec.prototype.property={},Ec.prototype.space=void 0;function el(e,t){let n={},r={};for(let t of e)Object.assign(n,t.property),Object.assign(r,t.normal);return new Ec(n,r,t)}function tl(e){return e.toLowerCase()}var nl=class{constructor(e,t){this.attribute=t,this.property=e}};nl.prototype.attribute=``,nl.prototype.booleanish=!1,nl.prototype.boolean=!1,nl.prototype.commaOrSpaceSeparated=!1,nl.prototype.commaSeparated=!1,nl.prototype.defined=!1,nl.prototype.mustUseProperty=!1,nl.prototype.number=!1,nl.prototype.overloadedBoolean=!1,nl.prototype.property=``,nl.prototype.spaceSeparated=!1,nl.prototype.space=void 0;var rl=s({boolean:()=>M,booleanish:()=>al,commaOrSpaceSeparated:()=>F,commaSeparated:()=>sl,number:()=>N,overloadedBoolean:()=>ol,spaceSeparated:()=>P}),il=0,M=cl(),al=cl(),ol=cl(),N=cl(),P=cl(),sl=cl(),F=cl();function cl(){return 2**++il}var ll=Object.keys(rl),ul=class extends nl{constructor(e,t,n,r){let i=-1;if(super(e,t),dl(this,`space`,r),typeof n==`number`)for(;++i<ll.length;){let e=ll[i];dl(this,ll[i],(n&rl[e])===rl[e])}}};ul.prototype.defined=!0;function dl(e,t,n){n&&(e[t]=n)}function fl(e){let t={},n={};for(let[r,i]of Object.entries(e.properties)){let a=new ul(r,e.transform(e.attributes||{},r),i,e.space);e.mustUseProperty&&e.mustUseProperty.includes(r)&&(a.mustUseProperty=!0),t[r]=a,n[tl(r)]=r,n[tl(a.attribute)]=r}return new Ec(t,n,e.space)}var pl=fl({properties:{ariaActiveDescendant:null,ariaAtomic:al,ariaAutoComplete:null,ariaBusy:al,ariaChecked:al,ariaColCount:N,ariaColIndex:N,ariaColSpan:N,ariaControls:P,ariaCurrent:null,ariaDescribedBy:P,ariaDetails:null,ariaDisabled:al,ariaDropEffect:P,ariaErrorMessage:null,ariaExpanded:al,ariaFlowTo:P,ariaGrabbed:al,ariaHasPopup:null,ariaHidden:al,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:P,ariaLevel:N,ariaLive:null,ariaModal:al,ariaMultiLine:al,ariaMultiSelectable:al,ariaOrientation:null,ariaOwns:P,ariaPlaceholder:null,ariaPosInSet:N,ariaPressed:al,ariaReadOnly:al,ariaRelevant:null,ariaRequired:al,ariaRoleDescription:P,ariaRowCount:N,ariaRowIndex:N,ariaRowSpan:N,ariaSelected:al,ariaSetSize:N,ariaSort:null,ariaValueMax:N,ariaValueMin:N,ariaValueNow:N,ariaValueText:null,role:null},transform(e,t){return t===`role`?t:`aria-`+t.slice(4).toLowerCase()}});function ml(e,t){return t in e?e[t]:t}function hl(e,t){return ml(e,t.toLowerCase())}var gl=fl({attributes:{acceptcharset:`accept-charset`,classname:`class`,htmlfor:`for`,httpequiv:`http-equiv`},mustUseProperty:[`checked`,`multiple`,`muted`,`selected`],properties:{abbr:null,accept:sl,acceptCharset:P,accessKey:P,action:null,allow:null,allowFullScreen:M,allowPaymentRequest:M,allowUserMedia:M,alpha:M,alt:null,as:null,async:M,autoCapitalize:null,autoComplete:P,autoFocus:M,autoPlay:M,blocking:P,capture:null,charSet:null,checked:M,cite:null,className:P,closedBy:null,colorSpace:null,cols:N,colSpan:N,command:null,commandFor:null,content:null,contentEditable:al,controls:M,controlsList:P,coords:N|sl,crossOrigin:null,data:null,dateTime:null,decoding:null,default:M,defer:M,dir:null,dirName:null,disabled:M,download:ol,draggable:al,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:M,formTarget:null,headers:P,height:N,hidden:ol,high:N,href:null,hrefLang:null,htmlFor:P,httpEquiv:P,id:null,imageSizes:null,imageSrcSet:null,inert:M,inputMode:null,integrity:null,is:null,isMap:M,itemId:null,itemProp:P,itemRef:P,itemScope:M,itemType:P,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:M,low:N,manifest:null,max:null,maxLength:N,media:null,method:null,min:null,minLength:N,multiple:M,muted:M,name:null,nonce:null,noModule:M,noValidate:M,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:M,optimum:N,pattern:null,ping:P,placeholder:null,playsInline:M,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:M,referrerPolicy:null,rel:P,required:M,reversed:M,rows:N,rowSpan:N,sandbox:P,scope:null,scoped:M,seamless:M,selected:M,shadowRootClonable:M,shadowRootCustomElementRegistry:M,shadowRootDelegatesFocus:M,shadowRootMode:null,shadowRootSerializable:M,shape:null,size:N,sizes:null,slot:null,span:N,spellCheck:al,src:null,srcDoc:null,srcLang:null,srcSet:null,start:N,step:null,style:null,tabIndex:N,target:null,title:null,translate:null,type:null,typeMustMatch:M,useMap:null,value:al,width:N,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:P,axis:null,background:null,bgColor:null,border:N,borderColor:null,bottomMargin:N,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:M,declare:M,event:null,face:null,frame:null,frameBorder:null,hSpace:N,leftMargin:N,link:null,longDesc:null,lowSrc:null,marginHeight:N,marginWidth:N,noResize:M,noHref:M,noShade:M,noWrap:M,object:null,profile:null,prompt:null,rev:null,rightMargin:N,rules:null,scheme:null,scrolling:al,standby:null,summary:null,text:null,topMargin:N,valueType:null,version:null,vAlign:null,vLink:null,vSpace:N,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:M,disablePictureInPicture:M,disableRemotePlayback:M,exportParts:sl,part:P,prefix:null,property:null,results:N,security:null,unselectable:null},space:`html`,transform:hl}),_l=fl({attributes:{accentHeight:`accent-height`,alignmentBaseline:`alignment-baseline`,arabicForm:`arabic-form`,baselineShift:`baseline-shift`,capHeight:`cap-height`,className:`class`,clipPath:`clip-path`,clipRule:`clip-rule`,colorInterpolation:`color-interpolation`,colorInterpolationFilters:`color-interpolation-filters`,colorProfile:`color-profile`,colorRendering:`color-rendering`,crossOrigin:`crossorigin`,dataType:`datatype`,dominantBaseline:`dominant-baseline`,enableBackground:`enable-background`,fillOpacity:`fill-opacity`,fillRule:`fill-rule`,floodColor:`flood-color`,floodOpacity:`flood-opacity`,fontFamily:`font-family`,fontSize:`font-size`,fontSizeAdjust:`font-size-adjust`,fontStretch:`font-stretch`,fontStyle:`font-style`,fontVariant:`font-variant`,fontWeight:`font-weight`,glyphName:`glyph-name`,glyphOrientationHorizontal:`glyph-orientation-horizontal`,glyphOrientationVertical:`glyph-orientation-vertical`,hrefLang:`hreflang`,horizAdvX:`horiz-adv-x`,horizOriginX:`horiz-origin-x`,horizOriginY:`horiz-origin-y`,imageRendering:`image-rendering`,letterSpacing:`letter-spacing`,lightingColor:`lighting-color`,markerEnd:`marker-end`,markerMid:`marker-mid`,markerStart:`marker-start`,maskType:`mask-type`,navDown:`nav-down`,navDownLeft:`nav-down-left`,navDownRight:`nav-down-right`,navLeft:`nav-left`,navNext:`nav-next`,navPrev:`nav-prev`,navRight:`nav-right`,navUp:`nav-up`,navUpLeft:`nav-up-left`,navUpRight:`nav-up-right`,onAbort:`onabort`,onActivate:`onactivate`,onAfterPrint:`onafterprint`,onBeforePrint:`onbeforeprint`,onBegin:`onbegin`,onCancel:`oncancel`,onCanPlay:`oncanplay`,onCanPlayThrough:`oncanplaythrough`,onChange:`onchange`,onClick:`onclick`,onClose:`onclose`,onCopy:`oncopy`,onCueChange:`oncuechange`,onCut:`oncut`,onDblClick:`ondblclick`,onDrag:`ondrag`,onDragEnd:`ondragend`,onDragEnter:`ondragenter`,onDragExit:`ondragexit`,onDragLeave:`ondragleave`,onDragOver:`ondragover`,onDragStart:`ondragstart`,onDrop:`ondrop`,onDurationChange:`ondurationchange`,onEmptied:`onemptied`,onEnd:`onend`,onEnded:`onended`,onError:`onerror`,onFocus:`onfocus`,onFocusIn:`onfocusin`,onFocusOut:`onfocusout`,onHashChange:`onhashchange`,onInput:`oninput`,onInvalid:`oninvalid`,onKeyDown:`onkeydown`,onKeyPress:`onkeypress`,onKeyUp:`onkeyup`,onLoad:`onload`,onLoadedData:`onloadeddata`,onLoadedMetadata:`onloadedmetadata`,onLoadStart:`onloadstart`,onMessage:`onmessage`,onMouseDown:`onmousedown`,onMouseEnter:`onmouseenter`,onMouseLeave:`onmouseleave`,onMouseMove:`onmousemove`,onMouseOut:`onmouseout`,onMouseOver:`onmouseover`,onMouseUp:`onmouseup`,onMouseWheel:`onmousewheel`,onOffline:`onoffline`,onOnline:`ononline`,onPageHide:`onpagehide`,onPageShow:`onpageshow`,onPaste:`onpaste`,onPause:`onpause`,onPlay:`onplay`,onPlaying:`onplaying`,onPopState:`onpopstate`,onProgress:`onprogress`,onRateChange:`onratechange`,onRepeat:`onrepeat`,onReset:`onreset`,onResize:`onresize`,onScroll:`onscroll`,onSeeked:`onseeked`,onSeeking:`onseeking`,onSelect:`onselect`,onShow:`onshow`,onStalled:`onstalled`,onStorage:`onstorage`,onSubmit:`onsubmit`,onSuspend:`onsuspend`,onTimeUpdate:`ontimeupdate`,onToggle:`ontoggle`,onUnload:`onunload`,onVolumeChange:`onvolumechange`,onWaiting:`onwaiting`,onZoom:`onzoom`,overlinePosition:`overline-position`,overlineThickness:`overline-thickness`,paintOrder:`paint-order`,panose1:`panose-1`,pointerEvents:`pointer-events`,referrerPolicy:`referrerpolicy`,renderingIntent:`rendering-intent`,shapeRendering:`shape-rendering`,stopColor:`stop-color`,stopOpacity:`stop-opacity`,strikethroughPosition:`strikethrough-position`,strikethroughThickness:`strikethrough-thickness`,strokeDashArray:`stroke-dasharray`,strokeDashOffset:`stroke-dashoffset`,strokeLineCap:`stroke-linecap`,strokeLineJoin:`stroke-linejoin`,strokeMiterLimit:`stroke-miterlimit`,strokeOpacity:`stroke-opacity`,strokeWidth:`stroke-width`,tabIndex:`tabindex`,textAnchor:`text-anchor`,textDecoration:`text-decoration`,textRendering:`text-rendering`,transformOrigin:`transform-origin`,typeOf:`typeof`,underlinePosition:`underline-position`,underlineThickness:`underline-thickness`,unicodeBidi:`unicode-bidi`,unicodeRange:`unicode-range`,unitsPerEm:`units-per-em`,vAlphabetic:`v-alphabetic`,vHanging:`v-hanging`,vIdeographic:`v-ideographic`,vMathematical:`v-mathematical`,vectorEffect:`vector-effect`,vertAdvY:`vert-adv-y`,vertOriginX:`vert-origin-x`,vertOriginY:`vert-origin-y`,wordSpacing:`word-spacing`,writingMode:`writing-mode`,xHeight:`x-height`,playbackOrder:`playbackorder`,timelineBegin:`timelinebegin`},properties:{about:F,accentHeight:N,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:N,amplitude:N,arabicForm:null,ascent:N,attributeName:null,attributeType:null,azimuth:N,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:N,by:null,calcMode:null,capHeight:N,className:P,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:N,diffuseConstant:N,direction:null,display:null,dur:null,divisor:N,dominantBaseline:null,download:M,dx:null,dy:null,edgeMode:null,editable:null,elevation:N,enableBackground:null,end:null,event:null,exponent:N,externalResourcesRequired:null,fill:null,fillOpacity:N,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:sl,g2:sl,glyphName:sl,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:N,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:N,horizOriginX:N,horizOriginY:N,id:null,ideographic:N,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:N,k:N,k1:N,k2:N,k3:N,k4:N,kernelMatrix:F,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:N,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:N,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:N,overlineThickness:N,paintOrder:null,panose1:null,path:null,pathLength:N,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:P,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:N,pointsAtY:N,pointsAtZ:N,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:F,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:F,rev:F,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:F,requiredFeatures:F,requiredFonts:F,requiredFormats:F,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:N,specularExponent:N,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:N,strikethroughThickness:N,string:null,stroke:null,strokeDashArray:F,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:N,strokeOpacity:N,strokeWidth:null,style:null,surfaceScale:N,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:F,tabIndex:N,tableValues:null,target:null,targetX:N,targetY:N,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:F,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:N,underlineThickness:N,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:N,values:null,vAlphabetic:N,vMathematical:N,vectorEffect:null,vHanging:N,vIdeographic:N,version:null,vertAdvY:N,vertOriginX:N,vertOriginY:N,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:N,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:`svg`,transform:ml}),vl=fl({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:`xlink`,transform(e,t){return`xlink:`+t.slice(5).toLowerCase()}}),yl=fl({attributes:{xmlnsxlink:`xmlns:xlink`},properties:{xmlnsXLink:null,xmlns:null},space:`xmlns`,transform:hl}),bl=fl({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:`xml`,transform(e,t){return`xml:`+t.slice(3).toLowerCase()}}),xl={classId:`classID`,dataType:`datatype`,itemId:`itemID`,strokeDashArray:`strokeDasharray`,strokeDashOffset:`strokeDashoffset`,strokeLineCap:`strokeLinecap`,strokeLineJoin:`strokeLinejoin`,strokeMiterLimit:`strokeMiterlimit`,typeOf:`typeof`,xLinkActuate:`xlinkActuate`,xLinkArcRole:`xlinkArcrole`,xLinkHref:`xlinkHref`,xLinkRole:`xlinkRole`,xLinkShow:`xlinkShow`,xLinkTitle:`xlinkTitle`,xLinkType:`xlinkType`,xmlnsXLink:`xmlnsXlink`},Sl=/[A-Z]/g,Cl=/-[a-z]/g,wl=/^data[-\w.:]+$/i;function Tl(e,t){let n=tl(t),r=t,i=nl;if(n in e.normal)return e.property[e.normal[n]];if(n.length>4&&n.slice(0,4)===`data`&&wl.test(t)){if(t.charAt(4)===`-`){let e=t.slice(5).replace(Cl,eu);r=`data`+e.charAt(0).toUpperCase()+e.slice(1)}else{let e=t.slice(4);if(!Cl.test(e)){let n=e.replace(Sl,El);n.charAt(0)!==`-`&&(n=`-`+n),t=`data`+n}}i=ul}return new i(r,t)}function El(e){return`-`+e.toLowerCase()}function eu(e){return e.charAt(1).toUpperCase()}var tu=el([pl,gl,vl,yl,bl],`html`),nu=el([pl,_l,vl,yl,bl],`svg`),ru=/\/\*(?:[^*]|\*(?!\/))*\*\//g,iu=/\n/g,au=/^\s*/,I=/^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,L=/^:\s*/,ou=/^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/,su=/^[;\s]*/,cu=`
`,lu=`/`,uu=`*`,du=``,fu=`comment`,pu=`declaration`;function mu(e,t){if(typeof e!=`string`)throw TypeError(`First argument must be a string`);if(!e)return[];t||={};var n=1,r=1;function i(e){var t=e.match(iu);t&&(n+=t.length);var i=e.lastIndexOf(cu);r=~i?e.length-i:r+e.length}function a(){var e={line:n,column:r};return function(t){return t.position=new o(e),l(),t}}function o(e){this.start=e,this.end={line:n,column:r},this.source=t.source}o.prototype.content=e;function s(i){var a=Error(t.source+`:`+n+`:`+r+`: `+i);if(a.reason=i,a.filename=t.source,a.line=n,a.column=r,a.source=e,!t.silent)throw a}function c(t){var n=t.exec(e);if(n){var r=n[0];return i(r),e=e.slice(r.length),n}}function l(){c(au)}function u(e){for(var t;t=d();)e.push(t);return e}function d(){var t=a();if(lu==e.charAt(0)&&uu==e.charAt(1)){for(var n=2;du!=e.charAt(n)&&(uu!=e.charAt(n)||lu!=e.charAt(n+1));)++n;if(n+=2,du===e.charAt(n-1))return s(`End of comment missing`);var o=e.slice(2,n-2);return r+=2,i(o),e=e.slice(n),r+=2,t({type:fu,comment:o})}}function f(){var e=a(),t=c(I);if(t){if(d(),!c(L))return s(`property missing ':'`);var n=c(ou),r=e({type:pu,property:t[0].replace(ru,du).trim(),value:n?n[0].replace(ru,du).trim():du});return c(su),r}}return l(),function(){var e=[];u(e);for(var t;t=f();)e.push(t),u(e);return e}()}function hu(e,t){let n=null;if(!e||typeof e!=`string`)return n;let r=mu(e),i=typeof t==`function`;return r.forEach(e=>{if(e.type!==`declaration`)return;let{property:r,value:a}=e;i?t(r,a,e):a&&(n??={},n[r]=a)}),n}var gu=vu(`end`),_u=vu(`start`);function vu(e){return function(t){let n=t&&t.position&&t.position[e]||{};if(typeof n.line==`number`&&n.line>0&&typeof n.column==`number`&&n.column>0)return{line:n.line,column:n.column,offset:typeof n.offset==`number`&&n.offset>-1?n.offset:void 0}}}function yu(e){return!e||typeof e!=`object`?``:`position`in e||`type`in e?xu(e.position):`start`in e||`end`in e?xu(e):`line`in e||`column`in e?bu(e):``}function bu(e){return Su(e&&e.line)+`:`+Su(e&&e.column)}function xu(e){return bu(e&&e.start)+`-`+bu(e&&e.end)}function Su(e){return e&&typeof e==`number`?e:1}var Cu=class extends Error{constructor(e,t,n){super(),typeof t==`string`&&(n=t,t=void 0);let r=``,i={},a=!1;if(t&&(i=`line`in t&&`column`in t||`start`in t&&`end`in t?{place:t}:`type`in t?{ancestors:[t],place:t.position}:{...t}),typeof e==`string`?r=e:!i.cause&&e&&(a=!0,r=e.message,i.cause=e),!i.ruleId&&!i.source&&typeof n==`string`){let e=n.indexOf(`:`);e===-1?i.ruleId=n:(i.source=n.slice(0,e),i.ruleId=n.slice(e+1))}if(!i.place&&i.ancestors){let e=i.ancestors[i.ancestors.length-1];e&&(i.place=e.position)}let o=i.place&&`start`in i.place?i.place.start:i.place;this.ancestors=i.ancestors||void 0,this.cause=i.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file=``,this.message=r,this.line=o?o.line:void 0,this.name=yu(i.place)||`1:1`,this.place=i.place||void 0,this.reason=this.message,this.ruleId=i.ruleId||void 0,this.source=i.source||void 0,this.stack=a&&i.cause&&typeof i.cause.stack==`string`?i.cause.stack:``,this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};Object.defineProperties(Cu.prototype,{file:{configurable:!0,enumerable:!0,value:``,writable:!0},name:{configurable:!0,enumerable:!0,value:``,writable:!0},reason:{configurable:!0,enumerable:!0,value:``,writable:!0},message:{configurable:!0,enumerable:!0,value:``,writable:!0},stack:{configurable:!0,enumerable:!0,value:``,writable:!0},column:{configurable:!0,enumerable:!0,writable:!0},line:{configurable:!0,enumerable:!0,writable:!0},ancestors:{configurable:!0,enumerable:!0,writable:!0},cause:{configurable:!0,enumerable:!0,writable:!0},fatal:{configurable:!0,enumerable:!0,writable:!0},place:{configurable:!0,enumerable:!0,writable:!0},ruleId:{configurable:!0,enumerable:!0,writable:!0},source:{configurable:!0,enumerable:!0,writable:!0}});var wu={}.hasOwnProperty,Tu=new Map,Eu=/[A-Z]/g,ed=/-([a-z])/g,td=new Set([`table`,`tbody`,`thead`,`tfoot`,`tr`]),nd=new Set([`td`,`th`]),rd=`https://github.com/syntax-tree/hast-util-to-jsx-runtime`;function id(e,t){if(!t||t.Fragment===void 0)throw TypeError("Expected `Fragment` in options");let n=t.filePath||void 0,r;if(t.development){if(typeof t.jsxDEV!=`function`)throw TypeError("Expected `jsxDEV` in options when `development: true`");r=function(e,t){return function(n,r,i,a){let o=Array.isArray(i.children),s=_u(n);return t(r,i,a,o,{columnNumber:s?s.column-1:void 0,fileName:e,lineNumber:s?s.line:void 0},void 0)}}(n,t.jsxDEV)}else{if(typeof t.jsx!=`function`)throw TypeError("Expected `jsx` in production options");if(typeof t.jsxs!=`function`)throw TypeError("Expected `jsxs` in production options");r=function(e,t,n){return function(e,r,i,a){let o=Array.isArray(i.children)?n:t;return a?o(r,i,a):o(r,i)}}(n,t.jsx,t.jsxs)}let i={Fragment:t.Fragment,ancestors:[],components:t.components||{},create:r,elementAttributeNameCase:t.elementAttributeNameCase||`react`,evaluater:t.createEvaluater?t.createEvaluater():void 0,filePath:n,ignoreInvalidStyle:t.ignoreInvalidStyle||!1,passKeys:t.passKeys!==!1,passNode:t.passNode||!1,schema:t.space===`svg`?nu:tu,stylePropertyNameCase:t.stylePropertyNameCase||`dom`,tableCellAlignToStyle:t.tableCellAlignToStyle!==!1},a=ad(i,e,void 0);return a&&typeof a!=`string`?a:i.create(e,i.Fragment,{children:a||void 0},void 0)}function ad(e,t,n){if(t.type===`element`)return od(e,t,n);if(t.type===`mdxFlowExpression`||t.type===`mdxTextExpression`)return sd(e,t);if(t.type===`mdxJsxFlowElement`||t.type===`mdxJsxTextElement`)return cd(e,t,n);if(t.type===`mdxjsEsm`)return function(e,t){if(t.data&&t.data.estree&&e.evaluater)return e.evaluater.evaluateProgram(t.data.estree);_d(e,t.position)}(e,t);if(t.type===`root`)return function(e,t,n){let r={};return ud(r,pd(e,t)),e.create(t,e.Fragment,r,n)}(e,t,n);if(t.type===`text`)return t.value}function od(e,t,n){let r=e.schema,i=r;t.tagName.toLowerCase()===`svg`&&r.space===`html`&&(i=nu,e.schema=i),e.ancestors.push(t);let a=gd(e,t.tagName,!1),o=dd(e,t),s=pd(e,t);return td.has(t.tagName)&&(s=s.filter(function(e){return typeof e!=`string`||!(typeof e==`object`?e.type===`text`&&Tc(e.value):Tc(e))})),ld(e,o,a,t),ud(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function sd(e,t){if(t.data&&t.data.estree&&e.evaluater){let n=t.data.estree.body[0];return n.type,e.evaluater.evaluateExpression(n.expression)}_d(e,t.position)}function cd(e,t,n){let r=e.schema,i=r;t.name===`svg`&&r.space===`html`&&(i=nu,e.schema=i),e.ancestors.push(t);let a=t.name===null?e.Fragment:gd(e,t.name,!0),o=fd(e,t),s=pd(e,t);return ld(e,o,a,t),ud(o,s),e.ancestors.pop(),e.schema=r,e.create(t,a,o,n)}function ld(e,t,n,r){typeof n!=`string`&&n!==e.Fragment&&e.passNode&&(t.node=r)}function ud(e,t){if(t.length>0){let n=t.length>1?t:t[0];n&&(e.children=n)}}function dd(e,t){let n={},r,i;for(i in t.properties)if(i!==`children`&&wu.call(t.properties,i)){let a=md(e,i,t.properties[i]);if(a){let[i,o]=a;e.tableCellAlignToStyle&&i===`align`&&typeof o==`string`&&nd.has(t.tagName)?r=o:n[i]=o}}if(r){let t=n.style||={};t[e.stylePropertyNameCase===`css`?`text-align`:`textAlign`]=r}return n}function fd(e,t){let n={};for(let r of t.attributes)if(r.type===`mdxJsxExpressionAttribute`){if(r.data&&r.data.estree&&e.evaluater){let t=r.data.estree.body[0];t.type;let i=t.expression;i.type;let a=i.properties[0];a.type,Object.assign(n,e.evaluater.evaluateExpression(a.argument))}else _d(e,t.position)}else{let{name:i}=r,a;if(r.value&&typeof r.value==`object`){if(r.value.data&&r.value.data.estree&&e.evaluater){let t=r.value.data.estree.body[0];t.type,a=e.evaluater.evaluateExpression(t.expression)}else _d(e,t.position)}else a=r.value===null||r.value;n[i]=a}return n}function pd(e,t){let n=[],r=-1,i=e.passKeys?new Map:Tu;for(;++r<t.children.length;){let a=t.children[r],o;if(e.passKeys){let e=a.type===`element`?a.tagName:a.type===`mdxJsxFlowElement`||a.type===`mdxJsxTextElement`?a.name:void 0;if(e){let t=i.get(e)||0;o=e+`-`+t,i.set(e,t+1)}}let s=ad(e,a,o);s!==void 0&&n.push(s)}return n}function md(e,t,n){if(n==null||typeof n==`number`&&Number.isNaN(n))return;let r=Tl(e.schema,t);return Array.isArray(n)&&(n=r.commaSeparated?yc(n):n.join(` `).trim()),r.property===`style`?[`style`,typeof n==`object`?e.stylePropertyNameCase===`dom`?n:vd(n):hd(e,String(n))]:[e.elementAttributeNameCase===`react`&&r.space?xl[r.property]||r.property:r.attribute,n]}function hd(e,t){let n={};try{hu(t,function(t,r){if(t&&r){let i=t;i.slice(0,2)!==`--`&&(i=i.toLowerCase(),e.stylePropertyNameCase===`dom`&&(i.slice(0,4)===`-ms-`&&(i=i.slice(1)),i=i.replace(ed,xd))),n[i]=r}})}catch(t){if(e.ignoreInvalidStyle)return{};let n=t,r=new Cu("Cannot parse `style` attribute",{ancestors:e.ancestors,cause:n,ruleId:`style`,source:`hast-util-to-jsx-runtime`});throw r.file=e.filePath||void 0,r.url=rd+`#cannot-parse-style-attribute`,r}return n}function gd(e,t,n){let r;if(!n)r={type:`Literal`,value:t};else if(t.includes(`.`)){let e=t.split(`.`),n=-1,i;for(;++n<e.length;){let t=Cc(e[n])?{type:`Identifier`,name:e[n]}:{type:`Literal`,value:e[n]};i=i?{type:`MemberExpression`,object:i,property:t,computed:!!(n&&t.type===`Literal`),optional:!1}:t}r=i}else r=Cc(t)&&!/^[a-z]/.test(t)?{type:`Identifier`,name:t}:{type:`Literal`,value:t};if(r.type===`Literal`){let t=r.value;return wu.call(e.components,t)?e.components[t]:t}if(e.evaluater)return e.evaluater.evaluateExpression(r);_d(e)}function _d(e,t){let n=new Cu("Cannot handle MDX estrees without `createEvaluater`",{ancestors:e.ancestors,place:t,ruleId:`mdx-estree`,source:`hast-util-to-jsx-runtime`});throw n.file=e.filePath||void 0,n.url=rd+`#cannot-handle-mdx-estrees-without-createevaluater`,n}function vd(e){let t={},n;for(n in e)wu.call(e,n)&&(t[yd(n)]=e[n]);return t}function yd(e){if(e.slice(0,2)===`--`)return e;let t=e.replace(Eu,bd);return t.slice(0,3)===`ms-`&&(t=`-`+t),t}function bd(e){return`-`+e.toLowerCase()}function xd(e,t){return t.toUpperCase()}var Sd={action:[`form`],cite:[`blockquote`,`del`,`ins`,`q`],data:[`object`],formAction:[`button`,`input`],href:[`a`,`area`,`base`,`link`],icon:[`menuitem`],itemId:null,manifest:[`html`],ping:[`a`,`area`],poster:[`video`],src:[`audio`,`embed`,`iframe`,`img`,`input`,`script`,`source`,`track`,`video`]},Cd={};function wd(e,t){let n=t||Cd;return Td(e,typeof n.includeImageAlt!=`boolean`||n.includeImageAlt,typeof n.includeHtml!=`boolean`||n.includeHtml)}function Td(e,t,n){if(e&&typeof e==`object`){if(`value`in e)return e.type===`html`&&!n?``:e.value;if(t&&`alt`in e&&e.alt)return e.alt;if(`children`in e)return Ed(e.children,t,n)}return Array.isArray(e)?Ed(e,t,n):``}function Ed(e,t,n){let r=[],i=-1;for(;++i<e.length;)r[i]=Td(e[i],t,n);return r.join(``)}var ef=document.createElement(`i`);function tf(e){let t=`&`+e+`;`;ef.innerHTML=t;let n=ef.textContent;return n.charCodeAt(n.length-1)===59&&e!==`semi`?!1:n!==t&&n}function nf(e,t,n,r){let i=e.length,a=0,o;if(t=t<0?-t>i?0:i+t:t>i?i:t,n=n>0?n:0,r.length<1e4)(o=Array.from(r)).unshift(t,n),e.splice(...o);else for(n&&e.splice(t,n);a<r.length;)(o=r.slice(a,a+1e4)).unshift(t,0),e.splice(...o),a+=1e4,t+=1e4}function rf(e,t){return e.length>0?(nf(e,e.length,0,t),e):t}var af={}.hasOwnProperty;function of(e){let t={},n=-1;for(;++n<e.length;)sf(t,e[n]);return t}function sf(e,t){let n;for(n in t){let r=(af.call(e,n)?e[n]:void 0)||(e[n]={}),i=t[n],a;if(i)for(a in i){af.call(r,a)||(r[a]=[]);let e=i[a];cf(r[a],Array.isArray(e)?e:e?[e]:[])}}}function cf(e,t){let n=-1,r=[];for(;++n<t.length;)(t[n].add===`after`?e:r).push(t[n]);nf(e,0,0,r)}function lf(e,t){let n=Number.parseInt(e,t);return n<9||n===11||n>13&&n<32||n>126&&n<160||n>55295&&n<57344||n>64975&&n<65008||(n&65535)==65535||(n&65535)==65534||n>1114111?`�`:String.fromCodePoint(n)}function uf(e){return e.replace(/[\t\n\r ]+/g,` `).replace(/^ | $/g,``).toLowerCase().toUpperCase()}var df=bf(/[A-Za-z]/),ff=bf(/[\dA-Za-z]/),pf=bf(/[#-'*+\--9=?A-Z^-~]/);function mf(e){return e!==null&&(e<32||e===127)}var hf=bf(/\d/),gf=bf(/[\dA-Fa-f]/),_f=bf(/[!-/:-@[-`{-~]/);function R(e){return e!==null&&e<-2}function z(e){return e!==null&&(e<0||e===32)}function B(e){return e===-2||e===-1||e===32}var vf=bf(/\p{P}|\p{S}/u),yf=bf(/\s/);function bf(e){return function(t){return t!==null&&t>-1&&e.test(String.fromCharCode(t))}}function xf(e){let t=[],n=-1,r=0,i=0;for(;++n<e.length;){let a=e.charCodeAt(n),o=``;if(a===37&&ff(e.charCodeAt(n+1))&&ff(e.charCodeAt(n+2)))i=2;else if(a<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(a))||(o=String.fromCharCode(a));else if(a>55295&&a<57344){let t=e.charCodeAt(n+1);a<56320&&t>56319&&t<57344?(o=String.fromCharCode(a,t),i=1):o=`�`}else o=String.fromCharCode(a);o&&=(t.push(e.slice(r,n),encodeURIComponent(o)),r=n+i+1,``),i&&=(n+=i,0)}return t.join(``)+e.slice(r)}function V(e,t,n,r){let i=r?r-1:1/0,a=0;return function(r){return B(r)?(e.enter(n),o(r)):t(r)};function o(r){return B(r)&&a++<i?(e.consume(r),o):(e.exit(n),t(r))}}function Sf(e,t,n,r,i,a){let o=0;return function(t){return a>0&&B(t)?(e.enter(r),s(t)):c(t)};function s(t){return B(t)&&o<a?(e.consume(t),o++,s):(e.exit(r),c(t))}function c(e){return o>=i?t(e):n(e)}}var Cf={tokenize:function(e){let t=e.attempt(this.parser.constructs.contentInitial,function(n){if(n===null)e.consume(n);else return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),V(e,t,`linePrefix`)},function(t){return e.enter(`paragraph`),r(t)}),n;return t;function r(t){let r=e.enter(`chunkText`,{contentType:`text`,previous:n});return n&&(n.next=r),n=r,i(t)}function i(t){if(t===null)e.exit(`chunkText`),e.exit(`paragraph`),e.consume(t);else return R(t)?(e.consume(t),e.exit(`chunkText`),r):(e.consume(t),i)}}},wf=class{constructor(){this.index=new Map,this.map=[]}add(e,t,n){Tf(this,e,t,n,!1)}addBefore(e,t,n){Tf(this,e,t,n,!0)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function Tf(e,t,n,r,i){if(n===0&&r.length===0)return;let a=e.index.get(t);if(a){a[1]+=n,i?(r.push(...a[2]),a[2]=r):a[2].push(...r);return}let o=[t,n,r];e.map.push(o),e.index.set(t,o)}var Ef={tokenize:function(e){let t=this,n=[],r=0,i,a,o;return s;function s(i){if(r<n.length){let a=n[r];return t.containerState=a[1],e.attempt(a[0].continuation,c,l)(i)}return l(i)}function c(e){if(r++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,i&&v();let n=t.events.length,a=n,o;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){o=t.events[a][1].end;break}_(r);let s=n;for(;s<t.events.length;)t.events[s][1].end={...o},s++;let c=new wf;return c.add(a+1,0,t.events.slice(n)),c.add(n,s-n,[]),c.consume(t.events),l(e)}return s(e)}function l(a){if(r===n.length){if(!i)return f(a);if(i.currentConstruct&&i.currentConstruct.concrete)return m(a);t.interrupt=!(!i.currentConstruct||i._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(ep,u,d)(a)}function u(e){return i&&v(),_(r),f(e)}function d(e){return t.parser.lazy[t.now().line]=r!==n.length,o=t.now().offset,m(e)}function f(n){return t.containerState={},e.attempt(ep,p,m)(n)}function p(e){return r++,n.push([t.currentConstruct,t.containerState]),f(e)}function m(n){if(n===null)i&&v(),_(0),e.consume(n);else return i||=t.parser.flow(t.now()),e.enter(`chunkFlow`,{_tokenizer:i,contentType:`flow`,previous:a}),h(n)}function h(n){if(n===null)g(e.exit(`chunkFlow`),!0),_(0),e.consume(n);else return R(n)?(e.consume(n),g(e.exit(`chunkFlow`)),r=0,t.interrupt=void 0,s):(e.consume(n),h)}function g(e,n){let s=t.sliceStream(e);if(n&&s.push(null),e.previous=a,a&&(a.next=e),a=e,i.defineSkip(e.start),i.write(s),t.parser.lazy[e.start.line]){let e=i.events.length;for(;e--;)if(i.events[e][1].start.offset<o&&(!i.events[e][1].end||i.events[e][1].end.offset>o))return;let n=t.events.length,a=n,s,c;for(;a--;)if(t.events[a][0]===`exit`&&t.events[a][1].type===`chunkFlow`){if(s){c=t.events[a][1].end;break}s=!0}for(_(r),e=n;e<t.events.length;)t.events[e][1].end={...c},e++;let l=new wf;l.add(a+1,0,t.events.slice(n)),l.add(n,e-n,[]),l.consume(t.events)}}function _(r){let i=n.length;for(;i-->r;){let r=n[i];t.containerState=r[1],r[0].exit.call(t,e)}n.length=r}function v(){i.write([null]),a=void 0,i=void 0,t.containerState._closeFlow=void 0}}},ep={tokenize:function(e,t,n){return V(e,e.attempt(this.parser.constructs.document,t,n),`linePrefix`,this.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)}};function tp(e){if(e===null||z(e)||yf(e))return 1;if(vf(e))return 2}function np(e,t,n){let r=[],i=-1;for(;++i<e.length;){let a=e[i].resolveAll;a&&!r.includes(a)&&(t=a(t,n),r.push(a))}return t}var rp={name:`attention`,resolveAll:function(e,t){let n=-1,r;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`attentionSequence`&&e[n][1]._close){let i=n;for(;i--;)if(e[i][0]===`exit`&&e[i][1].type===`attentionSequence`&&e[i][1]._open&&t.sliceSerialize(e[i][1]).charCodeAt(0)===t.sliceSerialize(e[n][1]).charCodeAt(0)){if((e[i][1]._close||e[n][1]._open)&&(e[n][1].end.offset-e[n][1].start.offset)%3&&!((e[i][1].end.offset-e[i][1].start.offset+e[n][1].end.offset-e[n][1].start.offset)%3))continue;let a=e[i][1].end.offset-e[i][1].start.offset>1&&e[n][1].end.offset-e[n][1].start.offset>1?2:1,o={...e[i][1].end},s={...e[n][1].start};ip(o,-a),ip(s,a);let c={type:a>1?`strongSequence`:`emphasisSequence`,start:o,end:{...e[i][1].end}},l={type:a>1?`strongSequence`:`emphasisSequence`,start:{...e[n][1].start},end:s},u={type:a>1?`strongText`:`emphasisText`,start:{...e[i][1].end},end:{...e[n][1].start}},d={type:a>1?`strong`:`emphasis`,start:{...c.start},end:{...l.end}};e[i][1].end={...c.start},e[n][1].start={...l.end},r=[],e[i][1].end.offset-e[i][1].start.offset&&(r=rf(r,[[`enter`,e[i][1],t],[`exit`,e[i][1],t]])),r=rf(r,[[`enter`,d,t],[`enter`,c,t],[`exit`,c,t],[`enter`,u,t]]),r=rf(r,np(t.parser.constructs.insideSpan.null,e.slice(i+1,n),t)),r=rf(r,[[`exit`,u,t],[`enter`,l,t],[`exit`,l,t],[`exit`,d,t]]);let f=0;e[n][1].end.offset-e[n][1].start.offset&&(f=2,r=rf(r,[[`enter`,e[n][1],t],[`exit`,e[n][1],t]])),nf(e,i-1,n-i+3,r),n=i+r.length-f-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`attentionSequence`&&(e[n][1].type=`data`);return e},tokenize:function(e,t){let n=this.parser.constructs.attentionMarkers.null,r=this.previous,i=tp(r),a;return function(t){return a=t,e.enter(`attentionSequence`),o(t)};function o(s){if(s===a)return e.consume(s),o;let c=e.exit(`attentionSequence`),l=tp(s),u=!l||l===2&&i||n.includes(s)&&s!==42&&s!==95,d=!i||i===2&&l||n.includes(r)&&r!==42&&r!==95;return c._open=!!(a===42?u:u&&(i||!d)),c._close=!!(a===42?d:d&&(l||!u)),t(s)}}};function ip(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var ap={name:`autolink`,tokenize:function(e,t,n){let r=0;return function(t){return e.enter(`autolink`),e.enter(`autolinkMarker`),e.consume(t),e.exit(`autolinkMarker`),e.enter(`autolinkProtocol`),i};function i(t){return df(t)?(e.consume(t),a):t===64?n(t):c(t)}function a(e){return e===43||e===45||e===46||ff(e)?(r=1,o(e)):c(e)}function o(t){return t===58?(e.consume(t),r=0,s):(t===43||t===45||t===46||ff(t))&&r++<32?(e.consume(t),o):(r=0,c(t))}function s(r){return r===62?(e.exit(`autolinkProtocol`),e.enter(`autolinkMarker`),e.consume(r),e.exit(`autolinkMarker`),e.exit(`autolink`),t):r===null||r===32||r===60||mf(r)?n(r):(e.consume(r),s)}function c(t){return t===64?(e.consume(t),l):pf(t)?(e.consume(t),c):n(t)}function l(e){return ff(e)?u(e):n(e)}function u(n){return n===46?(e.consume(n),r=0,l):n===62?(e.exit(`autolinkProtocol`).type=`autolinkEmail`,e.enter(`autolinkMarker`),e.consume(n),e.exit(`autolinkMarker`),e.exit(`autolink`),t):d(n)}function d(t){if((t===45||ff(t))&&r++<63){let n=t===45?d:u;return e.consume(t),n}return n(t)}}},op={partial:!0,tokenize:function(e,t,n){return function(t){return B(t)?V(e,r,`linePrefix`)(t):r(t)};function r(e){return e===null||R(e)?t(e):n(e)}}},sp={continuation:{tokenize:function(e,t,n){let r=this;return function(t){return B(t)?V(e,i,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):i(t)};function i(r){return e.attempt(sp,t,n)(r)}}},exit:function(e){e.exit(`blockQuote`)},name:`blockQuote`,tokenize:function(e,t,n){let r=this;return function(t){if(t===62){let n=r.containerState;return n.open||=(e.enter(`blockQuote`,{_container:!0}),!0),e.enter(`blockQuotePrefix`),e.enter(`blockQuoteMarker`),e.consume(t),e.exit(`blockQuoteMarker`),i}return n(t)};function i(n){return B(n)?(e.enter(`blockQuotePrefixWhitespace`),e.consume(n),e.exit(`blockQuotePrefixWhitespace`),e.exit(`blockQuotePrefix`),t):(e.exit(`blockQuotePrefix`),t(n))}}},cp={name:`characterEscape`,tokenize:function(e,t,n){return function(t){return e.enter(`characterEscape`),e.enter(`escapeMarker`),e.consume(t),e.exit(`escapeMarker`),r};function r(r){return _f(r)?(e.enter(`characterEscapeValue`),e.consume(r),e.exit(`characterEscapeValue`),e.exit(`characterEscape`),t):n(r)}}},lp={name:`characterReference`,tokenize:function(e,t,n){let r=this,i=0,a,o;return function(t){return e.enter(`characterReference`),e.enter(`characterReferenceMarker`),e.consume(t),e.exit(`characterReferenceMarker`),s};function s(t){return t===35?(e.enter(`characterReferenceMarkerNumeric`),e.consume(t),e.exit(`characterReferenceMarkerNumeric`),c):(e.enter(`characterReferenceValue`),a=31,o=ff,l(t))}function c(t){return t===88||t===120?(e.enter(`characterReferenceMarkerHexadecimal`),e.consume(t),e.exit(`characterReferenceMarkerHexadecimal`),e.enter(`characterReferenceValue`),a=6,o=gf,l):(e.enter(`characterReferenceValue`),a=7,o=hf,l(t))}function l(s){if(s===59&&i){let i=e.exit(`characterReferenceValue`);return o===ff&&!tf(r.sliceSerialize(i))?n(s):(e.enter(`characterReferenceMarker`),e.consume(s),e.exit(`characterReferenceMarker`),e.exit(`characterReference`),t)}return o(s)&&i++<a?(e.consume(s),l):n(s)}}},up={partial:!0,tokenize:function(e,t,n){let r=this;return function(t){return t===null?n(t):(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),i)};function i(e){return r.parser.lazy[r.now().line]?n(e):t(e)}}},dp={concrete:!0,name:`codeFenced`,tokenize:function(e,t,n){let r=this,i={partial:!0,tokenize:function(e,t,n){let i=0;return function(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),a};function a(t){return e.enter(`codeFencedFence`),B(t)?V(e,c,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):c(t)}function c(t){return t===s?(e.enter(`codeFencedFenceSequence`),l(t)):n(t)}function l(t){return t===s?(i++,e.consume(t),l):i>=o?(e.exit(`codeFencedFenceSequence`),B(t)?V(e,u,`whitespace`)(t):u(t)):n(t)}function u(r){return r===null||R(r)?(e.exit(`codeFencedFence`),t(r)):n(r)}}},a=0,o=0,s;return function(e){return c(e)};function c(t){let n=r.events[r.events.length-1];return a=n&&n[1].type===`linePrefix`?n[2].sliceSerialize(n[1],!0).length:0,s=t,e.enter(`codeFenced`),e.enter(`codeFencedFence`),e.enter(`codeFencedFenceSequence`),l(t)}function l(t){return t===s?(o++,e.consume(t),l):o<3?n(t):(e.exit(`codeFencedFenceSequence`),B(t)?V(e,u,`whitespace`)(t):u(t))}function u(n){return n===null||R(n)?(e.exit(`codeFencedFence`),r.interrupt?t(n):e.check(up,m,y)(n)):(e.enter(`codeFencedFenceInfo`),e.enter(`chunkString`,{contentType:`string`}),d(n))}function d(t){return t===null||R(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),u(t)):B(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceInfo`),V(e,f,`whitespace`)(t)):t===96&&t===s?n(t):(e.consume(t),d)}function f(t){return t===null||R(t)?u(t):(e.enter(`codeFencedFenceMeta`),e.enter(`chunkString`,{contentType:`string`}),p(t))}function p(t){return t===null||R(t)?(e.exit(`chunkString`),e.exit(`codeFencedFenceMeta`),u(t)):t===96&&t===s?n(t):(e.consume(t),p)}function m(t){return e.attempt(i,y,h)(t)}function h(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),g}function g(t){return a>0&&B(t)?V(e,_,`linePrefix`,a+1)(t):_(t)}function _(t){return t===null||R(t)?e.check(up,m,y)(t):(e.enter(`codeFlowValue`),v(t))}function v(t){return t===null||R(t)?(e.exit(`codeFlowValue`),_(t)):(e.consume(t),v)}function y(n){return e.exit(`codeFenced`),t(n)}}},H={name:`codeIndented`,tokenize:function(e,t,n){return function(t){return e.enter(`codeIndented`),Sf(e,r,n,`linePrefix`,4,4)(t)};function r(t){return t===null?a(t):R(t)?e.attempt(U,r,a)(t):(e.enter(`codeFlowValue`),i(t))}function i(t){return t===null||R(t)?(e.exit(`codeFlowValue`),r(t)):(e.consume(t),i)}function a(n){return e.exit(`codeIndented`),t(n)}}},U={partial:!0,tokenize:function(e,t,n){let r=this;return i;function i(o){return r.parser.lazy[r.now().line]?n(o):R(o)?(e.enter(`lineEnding`),e.consume(o),e.exit(`lineEnding`),i):Sf(e,t,a,`linePrefix`,4,4)(o)}function a(e){return R(e)?i(e):n(e)}}},fp={name:`codeText`,previous:function(e){return e!==96||this.events[this.events.length-1][1].type===`characterEscape`},resolve:function(e){let t=e.length-4,n=3,r,i;if((e[n][1].type===`lineEnding`||e[n][1].type===`space`)&&(e[t][1].type===`lineEnding`||e[t][1].type===`space`)){for(r=n;++r<t;)if(e[r][1].type===`codeTextData`){e[n][1].type=`codeTextPadding`,e[t][1].type=`codeTextPadding`,n+=2,t-=2;break}}for(r=n-1,t++;++r<=t;)i===void 0?r!==t&&e[r][1].type!==`lineEnding`&&(i=r):(r===t||e[r][1].type===`lineEnding`)&&(e[i][1].type=`codeTextData`,r!==i+2&&(e[i][1].end=e[r-1][1].end,e.splice(i+2,r-i-2),t-=r-i-2,r=i+2),i=void 0);return e},tokenize:function(e,t,n){let r=0,i,a;return function(t){return e.enter(`codeText`),e.enter(`codeTextSequence`),o(t)};function o(t){return t===96?(e.consume(t),r++,o):(e.exit(`codeTextSequence`),s(t))}function s(t){return t===null?n(t):t===32?(e.enter(`space`),e.consume(t),e.exit(`space`),s):t===96?(a=e.enter(`codeTextSequence`),i=0,l(t)):R(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),s):(e.enter(`codeTextData`),c(t))}function c(t){return t===null||t===32||t===96||R(t)?(e.exit(`codeTextData`),s(t)):(e.consume(t),c)}function l(n){return n===96?(e.consume(n),i++,l):i===r?(e.exit(`codeTextSequence`),e.exit(`codeText`),t(n)):(a.type=`codeTextData`,c(n))}}},pp=class{constructor(e){this.left=e?[...e]:[],this.right=[]}get(e){if(e<0||e>=this.left.length+this.right.length)throw RangeError("Cannot access index `"+e+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return e<this.left.length?this.left[e]:this.right[this.right.length-e+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(e,t){let n=t??1/0;return n<this.left.length?this.left.slice(e,n):e>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-e+this.left.length).reverse():this.left.slice(e).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(e,t,n){let r=t||0;this.setCursor(Math.trunc(e));let i=this.right.splice(this.right.length-r,1/0);return n&&mp(this.left,n),i.reverse()}pop(){return this.setCursor(1/0),this.left.pop()}push(e){this.setCursor(1/0),this.left.push(e)}pushMany(e){this.setCursor(1/0),mp(this.left,e)}unshift(e){this.setCursor(0),this.right.push(e)}unshiftMany(e){this.setCursor(0),mp(this.right,e.reverse())}setCursor(e){if(!(e===this.left.length||e>this.left.length&&this.right.length===0||e<0&&this.left.length===0)){if(e<this.left.length){let t=this.left.splice(e,1/0);mp(this.right,t.reverse())}else{let t=this.right.splice(this.left.length+this.right.length-e,1/0);mp(this.left,t.reverse())}}}};function mp(e,t){let n=0;if(t.length<1e4)e.push(...t);else for(;n<t.length;)e.push(...t.slice(n,n+1e4)),n+=1e4}function hp(e){let t={},n=-1,r,i,a,o,s,c,l,u=new pp(e);for(;++n<u.length;){for(;n in t;)n=t[n];if(r=u.get(n),n&&r[1].type===`chunkFlow`&&u.get(n-1)[1].type===`listItemPrefix`&&(c=r[1]._tokenizer.events,(a=0)<c.length&&c[a][1].type===`lineEndingBlank`&&(a+=2),a<c.length&&c[a][1].type===`content`))for(;++a<c.length&&c[a][1].type!==`content`;)c[a][1].type===`chunkText`&&(c[a][1]._isInFirstContentOfListItem=!0,a++);if(r[0]===`enter`)r[1].contentType&&(Object.assign(t,gp(u,n)),n=t[n],l=!0);else if(r[1]._container){for(a=n,i=void 0;a--;)if((o=u.get(a))[1].type===`lineEnding`||o[1].type===`lineEndingBlank`)o[0]===`enter`&&(i&&(u.get(i)[1].type=`lineEndingBlank`),o[1].type=`lineEnding`,i=a);else if(o[1].type!==`linePrefix`&&o[1].type!==`listItemIndent`)break;i&&(r[1].end={...u.get(i)[1].start},(s=u.slice(i,n)).unshift(r),u.splice(i,n-i+1,s))}}return nf(e,0,1/0,u.slice(0)),!l}function gp(e,t){let n=e.get(t)[1],r=e.get(t)[2],i=t-1,a=[],o=n._tokenizer;o||(o=r.parser[n.contentType](n.start),n._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let s=o.events,c=[],l={},u,d,f=-1,p=n,m=0,h=0,g=[h];for(;p;){for(;e.get(++i)[1]!==p;);a.push(i),p._tokenizer||(u=r.sliceStream(p),p.next||u.push(null),d&&o.defineSkip(p.start),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(u),p._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),d=p,p=p.next}for(p=n;++f<s.length;)s[f][0]===`exit`&&s[f-1][0]===`enter`&&s[f][1].type===s[f-1][1].type&&s[f][1].start.line!==s[f][1].end.line&&(h=f+1,g.push(h),p._tokenizer=void 0,p.previous=void 0,p=p.next);for(o.events=[],p?(p._tokenizer=void 0,p.previous=void 0):g.pop(),f=g.length;f--;){let t=s.slice(g[f],g[f+1]),n=a.pop();c.push([n,n+t.length-1]),e.splice(n,2,t)}for(c.reverse(),f=-1;++f<c.length;)l[m+c[f][0]]=m+c[f][1],m+=c[f][1]-c[f][0]-1;return l}var _p={resolve:function(e){return hp(e),e},tokenize:function(e,t){let n;return function(t){return e.enter(`content`),n=e.enter(`chunkContent`,{contentType:`content`}),r(t)};function r(t){return t===null?i(t):R(t)?e.check(vp,a,i)(t):(e.consume(t),r)}function i(n){return e.exit(`chunkContent`),e.exit(`content`),t(n)}function a(t){return e.consume(t),e.exit(`chunkContent`),n.next=e.enter(`chunkContent`,{contentType:`content`,previous:n}),n=n.next,r}}},vp={partial:!0,tokenize:function(e,t,n){let r=this;return function(t){return e.exit(`chunkContent`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),V(e,i,`linePrefix`)};function i(i){if(i===null||R(i))return n(i);let a=r.events[r.events.length-1];return!r.parser.constructs.disable.null.includes(`codeIndented`)&&a&&a[1].type===`linePrefix`&&a[2].sliceSerialize(a[1],!0).length>=4?t(i):e.interrupt(r.parser.constructs.flow,n,t)(i)}}};function yp(e,t,n,r,i,a,o,s,c){let l=c||1/0,u=0;return function(t){return t===60?(e.enter(r),e.enter(i),e.enter(a),e.consume(t),e.exit(a),d):t===null||t===32||t===41||mf(t)?n(t):(e.enter(r),e.enter(o),e.enter(s),e.enter(`chunkString`,{contentType:`string`}),m(t))};function d(n){return n===62?(e.enter(a),e.consume(n),e.exit(a),e.exit(i),e.exit(r),t):(e.enter(s),e.enter(`chunkString`,{contentType:`string`}),f(n))}function f(t){return t===62?(e.exit(`chunkString`),e.exit(s),d(t)):t===null||t===60||R(t)?n(t):(e.consume(t),t===92?p:f)}function p(t){return t===60||t===62||t===92?(e.consume(t),f):f(t)}function m(i){return!u&&(i===null||i===41||z(i))?(e.exit(`chunkString`),e.exit(s),e.exit(o),e.exit(r),t(i)):u<l&&i===40?(e.consume(i),u++,m):i===41?(e.consume(i),u--,m):i===null||i===32||i===40||mf(i)?n(i):(e.consume(i),i===92?h:m)}function h(t){return t===40||t===41||t===92?(e.consume(t),m):m(t)}}function bp(e,t,n,r,i,a){let o=this,s=0,c;return function(t){return e.enter(r),e.enter(i),e.consume(t),e.exit(i),e.enter(a),l};function l(d){return s>999||d===null||d===91||d===93&&!c||d===94&&!s&&`_hiddenFootnoteSupport`in o.parser.constructs?n(d):d===93?(e.exit(a),e.enter(i),e.consume(d),e.exit(i),e.exit(r),t):R(d)?(e.enter(`lineEnding`),e.consume(d),e.exit(`lineEnding`),l):(e.enter(`chunkString`,{contentType:`string`}),u(d))}function u(t){return t===null||t===91||t===93||R(t)||s++>999?(e.exit(`chunkString`),l(t)):(e.consume(t),c||=!B(t),t===92?d:u)}function d(t){return t===91||t===92||t===93?(e.consume(t),s++,u):u(t)}}function xp(e,t,n,r,i,a){let o;return function(t){return t===34||t===39||t===40?(e.enter(r),e.enter(i),e.consume(t),e.exit(i),o=t===40?41:t,s):n(t)};function s(n){return n===o?(e.enter(i),e.consume(n),e.exit(i),e.exit(r),t):(e.enter(a),c(n))}function c(t){return t===o?(e.exit(a),s(o)):t===null?n(t):R(t)?(e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),V(e,c,`linePrefix`)):(e.enter(`chunkString`,{contentType:`string`}),l(t))}function l(t){return t===o||t===null||R(t)?(e.exit(`chunkString`),c(t)):(e.consume(t),t===92?u:l)}function u(t){return t===o||t===92?(e.consume(t),l):l(t)}}function Sp(e,t){let n;return r;function r(i){return R(i)?(e.enter(`lineEnding`),e.consume(i),e.exit(`lineEnding`),n=!0,r):B(i)?V(e,r,n?`linePrefix`:`lineSuffix`)(i):t(i)}}var Cp={name:`definition`,tokenize:function(e,t,n){let r=this,i;return function(t){return e.enter(`definition`),function(t){return bp.call(r,e,a,n,`definitionLabel`,`definitionLabelMarker`,`definitionLabelString`)(t)}(t)};function a(t){return i=uf(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)),t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),o):n(t)}function o(t){return z(t)?Sp(e,s)(t):s(t)}function s(t){return yp(e,c,n,`definitionDestination`,`definitionDestinationLiteral`,`definitionDestinationLiteralMarker`,`definitionDestinationRaw`,`definitionDestinationString`)(t)}function c(t){return e.attempt(wp,l,l)(t)}function l(t){return B(t)?V(e,u,`whitespace`)(t):u(t)}function u(a){return a===null||R(a)?(e.exit(`definition`),r.parser.defined.push(i),t(a)):n(a)}}},wp={partial:!0,tokenize:function(e,t,n){return function(t){return z(t)?Sp(e,r)(t):n(t)};function r(t){return xp(e,i,n,`definitionTitle`,`definitionTitleMarker`,`definitionTitleString`)(t)}function i(t){return B(t)?V(e,a,`whitespace`)(t):a(t)}function a(e){return e===null||R(e)?t(e):n(e)}}},Tp={name:`hardBreakEscape`,tokenize:function(e,t,n){return function(t){return e.enter(`hardBreakEscape`),e.consume(t),r};function r(r){return R(r)?(e.exit(`hardBreakEscape`),t(r)):n(r)}}},Ep={name:`headingAtx`,resolve:function(e,t){let n=e.length-2,r=3;if(e[r][1].type===`whitespace`&&(r+=2),n-2>r&&e[n][1].type===`whitespace`&&(n-=2),e[n][1].type===`atxHeadingSequence`&&(r===n-1||n-4>r&&e[n-2][1].type===`whitespace`)&&(n-=r+1===n?2:4),n>r){let i={type:`atxHeadingText`,start:e[r][1].start,end:e[n][1].end},a={type:`chunkText`,start:e[r][1].start,end:e[n][1].end,contentType:`text`};nf(e,r,n-r+1,[[`enter`,i,t],[`enter`,a,t],[`exit`,a,t],[`exit`,i,t]])}return e},tokenize:function(e,t,n){let r=0;return function(t){return e.enter(`atxHeading`),function(t){return e.enter(`atxHeadingSequence`),i(t)}(t)};function i(t){return t===35&&r++<6?(e.consume(t),i):t===null||z(t)?(e.exit(`atxHeadingSequence`),a(t)):n(t)}function a(n){return n===35?(e.enter(`atxHeadingSequence`),o(n)):n===null||R(n)?(e.exit(`atxHeading`),t(n)):B(n)?V(e,a,`whitespace`)(n):(e.enter(`atxHeadingText`),s(n))}function o(t){return t===35?(e.consume(t),o):(e.exit(`atxHeadingSequence`),a(t))}function s(t){return t===null||t===35||z(t)?(e.exit(`atxHeadingText`),a(t)):(e.consume(t),s)}}},em=`address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul`.split(`.`),tm=[`pre`,`script`,`style`,`textarea`],nm={concrete:!0,name:`htmlFlow`,resolveTo:function(e){let t=e.length;for(;t--&&(e[t][0]!==`enter`||e[t][1].type!==`htmlFlow`););return t>1&&e[t-2][1].type===`linePrefix`&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e},tokenize:function(e,t,n){let r=this,i,a,o,s,c;return function(t){return function(t){return e.enter(`htmlFlow`),e.enter(`htmlFlowData`),e.consume(t),l}(t)};function l(s){return s===33?(e.consume(s),u):s===47?(e.consume(s),a=!0,p):s===63?(e.consume(s),i=3,r.interrupt?t:ue):df(s)?(e.consume(s),o=String.fromCharCode(s),m):n(s)}function u(a){return a===45?(e.consume(a),i=2,d):a===91?(e.consume(a),i=5,s=0,f):df(a)?(e.consume(a),i=4,r.interrupt?t:ue):n(a)}function d(i){return i===45?(e.consume(i),r.interrupt?t:ue):n(i)}function f(i){return i===`CDATA[`.charCodeAt(s++)?(e.consume(i),s===6?r.interrupt?t:C:f):n(i)}function p(t){return df(t)?(e.consume(t),o=String.fromCharCode(t),m):n(t)}function m(s){if(s===null||s===47||s===62||z(s)){let c=s===47,l=o.toLowerCase();return!c&&!a&&tm.includes(l)?(i=1,r.interrupt?t(s):C(s)):em.includes(o.toLowerCase())?(i=6,c?(e.consume(s),h):r.interrupt?t(s):C(s)):(i=7,r.interrupt&&!r.parser.lazy[r.now().line]?n(s):a?g(s):_(s))}return s===45||ff(s)?(e.consume(s),o+=String.fromCharCode(s),m):n(s)}function h(i){return i===62?(e.consume(i),r.interrupt?t:C):n(i)}function g(t){return B(t)?(e.consume(t),g):x(t)}function _(t){return t===47?(e.consume(t),x):t===58||t===95||df(t)?(e.consume(t),v):B(t)?(e.consume(t),_):x(t)}function v(t){return t===45||t===46||t===58||t===95||ff(t)?(e.consume(t),v):y(t)}function y(t){return t===61?(e.consume(t),b):B(t)?(e.consume(t),y):_(t)}function b(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),c=t,ee):B(t)?(e.consume(t),b):te(t)}function ee(t){return t===c?(e.consume(t),c=null,ne):t===null||R(t)?n(t):(e.consume(t),ee)}function te(t){return t===null||t===34||t===39||t===47||t===60||t===61||t===62||t===96||z(t)?y(t):(e.consume(t),te)}function ne(e){return e===47||e===62||B(e)?_(e):n(e)}function x(t){return t===62?(e.consume(t),S):n(t)}function S(t){return t===null||R(t)?C(t):B(t)?(e.consume(t),S):n(t)}function C(t){return t===45&&i===2?(e.consume(t),oe):t===60&&i===1?(e.consume(t),se):t===62&&i===4?(e.consume(t),de):t===63&&i===3?(e.consume(t),ue):t===93&&i===5?(e.consume(t),le):R(t)&&(i===6||i===7)?(e.exit(`htmlFlowData`),e.check(rm,fe,re)(t)):t===null||R(t)?(e.exit(`htmlFlowData`),re(t)):(e.consume(t),C)}function re(t){return e.check(up,ie,fe)(t)}function ie(t){return e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),ae}function ae(t){return t===null||R(t)?re(t):(e.enter(`htmlFlowData`),C(t))}function oe(t){return t===45?(e.consume(t),ue):C(t)}function se(t){return t===47?(e.consume(t),o=``,ce):C(t)}function ce(t){if(t===62){let n=o.toLowerCase();return tm.includes(n)?(e.consume(t),de):C(t)}return df(t)&&o.length<8?(e.consume(t),o+=String.fromCharCode(t),ce):C(t)}function le(t){return t===93?(e.consume(t),ue):C(t)}function ue(t){return t===62?(e.consume(t),de):t===45&&i===2?(e.consume(t),ue):C(t)}function de(t){return t===null||R(t)?(e.exit(`htmlFlowData`),fe(t)):(e.consume(t),de)}function fe(n){return e.exit(`htmlFlow`),t(n)}}},rm={partial:!0,tokenize:function(e,t,n){return function(r){return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),e.attempt(op,t,n)}}},im={name:`htmlText`,tokenize:function(e,t,n){let r=this,i,a,o;return function(t){return e.enter(`htmlText`),e.enter(`htmlTextData`),e.consume(t),s};function s(t){return t===33?(e.consume(t),c):t===47?(e.consume(t),b):t===63?(e.consume(t),v):df(t)?(e.consume(t),ne):n(t)}function c(t){return t===45?(e.consume(t),l):t===91?(e.consume(t),a=0,p):df(t)?(e.consume(t),_):n(t)}function l(t){return t===45?(e.consume(t),f):n(t)}function u(t){return t===null?n(t):t===45?(e.consume(t),d):R(t)?(o=u,ce(t)):(e.consume(t),u)}function d(t){return t===45?(e.consume(t),f):u(t)}function f(e){return e===62?se(e):e===45?d(e):u(e)}function p(t){return t===`CDATA[`.charCodeAt(a++)?(e.consume(t),a===6?m:p):n(t)}function m(t){return t===null?n(t):t===93?(e.consume(t),h):R(t)?(o=m,ce(t)):(e.consume(t),m)}function h(t){return t===93?(e.consume(t),g):m(t)}function g(t){return t===62?se(t):t===93?(e.consume(t),g):m(t)}function _(t){return t===null||t===62?se(t):R(t)?(o=_,ce(t)):(e.consume(t),_)}function v(t){return t===null?n(t):t===63?(e.consume(t),y):R(t)?(o=v,ce(t)):(e.consume(t),v)}function y(e){return e===62?se(e):v(e)}function b(t){return df(t)?(e.consume(t),ee):n(t)}function ee(t){return t===45||ff(t)?(e.consume(t),ee):te(t)}function te(t){return R(t)?(o=te,ce(t)):B(t)?(e.consume(t),te):se(t)}function ne(t){return t===45||ff(t)?(e.consume(t),ne):t===47||t===62||z(t)?x(t):n(t)}function x(t){return t===47?(e.consume(t),se):t===58||t===95||df(t)?(e.consume(t),S):R(t)?(o=x,ce(t)):B(t)?(e.consume(t),x):se(t)}function S(t){return t===45||t===46||t===58||t===95||ff(t)?(e.consume(t),S):C(t)}function C(t){return t===61?(e.consume(t),re):R(t)?(o=C,ce(t)):B(t)?(e.consume(t),C):x(t)}function re(t){return t===null||t===60||t===61||t===62||t===96?n(t):t===34||t===39?(e.consume(t),i=t,ie):R(t)?(o=re,ce(t)):B(t)?(e.consume(t),re):(e.consume(t),ae)}function ie(t){return t===i?(e.consume(t),i=void 0,oe):t===null?n(t):R(t)?(o=ie,ce(t)):(e.consume(t),ie)}function ae(t){return t===null||t===34||t===39||t===60||t===61||t===96?n(t):t===47||t===62||z(t)?x(t):(e.consume(t),ae)}function oe(e){return e===47||e===62||z(e)?x(e):n(e)}function se(r){return r===62?(e.consume(r),e.exit(`htmlTextData`),e.exit(`htmlText`),t):n(r)}function ce(t){return e.exit(`htmlTextData`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),le}function le(t){return B(t)?V(e,ue,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):ue(t)}function ue(t){return e.enter(`htmlTextData`),o(t)}}},am={name:`labelEnd`,resolveAll:function(e){let t=-1,n=[];for(;++t<e.length;){let r=e[t][1];if(n.push(e[t]),r.type===`labelImage`||r.type===`labelLink`||r.type===`labelEnd`){let e=r.type===`labelImage`?4:2;r.type=`data`,t+=e}}return e.length!==n.length&&nf(e,0,e.length,n),e},resolveTo:function(e,t){let n=e.length,r=0,i,a,o;for(;n--;){let t=e[n][1];if(i){if(t.type===`link`||t.type===`labelLink`&&t._inactive)break;e[n][0]===`enter`&&t.type===`labelLink`&&(t._inactive=!0)}else if(a){if(e[n][0]===`enter`&&(t.type===`labelImage`||t.type===`labelLink`)&&!t._balanced&&(i=n,t.type!==`labelLink`)){r=2;break}}else t.type===`labelEnd`&&(a=n)}let s={type:e[i][1].type===`labelLink`?`link`:`image`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}},c={type:`label`,start:{...e[i][1].start},end:{...e[a][1].end}},l={type:`labelText`,start:{...e[i+r+2][1].end},end:{...e[a-2][1].start}};return o=[[`enter`,s,t],[`enter`,c,t]],o=rf(o,e.slice(i+1,i+r+3)),o=rf(o,[[`enter`,l,t]]),o=rf(o,np(t.parser.constructs.insideSpan.null,e.slice(i+r+4,a-3),t)),o=rf(o,[[`exit`,l,t],e[a-2],e[a-1],[`exit`,c,t]]),o=rf(o,e.slice(a+1)),o=rf(o,[[`exit`,s,t]]),nf(e,i,e.length,o),e},tokenize:function(e,t,n){let r=this,i=r._labelStarts,a,o;if(i){for(;i.length>0&&i[i.length-1]._balanced;)i.pop();a=i[i.length-1]}return function(t){return a?a._inactive?u(t):(o=r.parser.defined.includes(uf(r.sliceSerialize({start:a.end,end:r.now()}))),e.enter(`labelEnd`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),e.exit(`labelEnd`),s):n(t)};function s(t){return t===40?e.attempt(om,l,o?l:u)(t):t===91?e.attempt(sm,l,o?c:u)(t):o?l(t):u(t)}function c(t){return e.attempt(cm,l,u)(t)}function l(e){return i.pop(),t(e)}function u(e){return a._balanced=!0,n(e)}}},om={tokenize:function(e,t,n){return function(t){return e.enter(`resource`),e.enter(`resourceMarker`),e.consume(t),e.exit(`resourceMarker`),r};function r(t){return z(t)?Sp(e,i)(t):i(t)}function i(t){return t===41?l(t):yp(e,a,o,`resourceDestination`,`resourceDestinationLiteral`,`resourceDestinationLiteralMarker`,`resourceDestinationRaw`,`resourceDestinationString`,32)(t)}function a(t){return z(t)?Sp(e,s)(t):l(t)}function o(e){return n(e)}function s(t){return t===34||t===39||t===40?xp(e,c,n,`resourceTitle`,`resourceTitleMarker`,`resourceTitleString`)(t):l(t)}function c(t){return z(t)?Sp(e,l)(t):l(t)}function l(r){return r===41?(e.enter(`resourceMarker`),e.consume(r),e.exit(`resourceMarker`),e.exit(`resource`),t):n(r)}}},sm={tokenize:function(e,t,n){let r=this;return function(t){return bp.call(r,e,i,a,`reference`,`referenceMarker`,`referenceString`)(t)};function i(e){return r.parser.defined.includes(uf(r.sliceSerialize(r.events[r.events.length-1][1]).slice(1,-1)))?t(e):n(e)}function a(e){return n(e)}}},cm={tokenize:function(e,t,n){return function(t){return e.enter(`reference`),e.enter(`referenceMarker`),e.consume(t),e.exit(`referenceMarker`),r};function r(r){return r===93?(e.enter(`referenceMarker`),e.consume(r),e.exit(`referenceMarker`),e.exit(`reference`),t):n(r)}}},lm={name:`labelStartImage`,resolveAll:am.resolveAll,tokenize:function(e,t,n){let r=this,i;return function(t){return e.enter(`labelImage`),e.enter(`labelImageMarker`),e.consume(t),e.exit(`labelImageMarker`),a};function a(t){return t===91?(e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelImage`),o):n(t)}function o(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}},um={name:`labelStartLink`,resolveAll:am.resolveAll,tokenize:function(e,t,n){let r=this,i;return function(t){return e.enter(`labelLink`),e.enter(`labelMarker`),e.consume(t),e.exit(`labelMarker`),i=e.exit(`labelLink`),a};function a(e){return e===94&&`_hiddenFootnoteSupport`in r.parser.constructs?n(e):(r._labelStarts=r._labelStarts||[],r._labelStarts.push(i),t(e))}}},dm={name:`lineEnding`,tokenize:function(e,t){return function(n){return e.enter(`lineEnding`),e.consume(n),e.exit(`lineEnding`),V(e,t,`linePrefix`)}}},fm={name:`thematicBreak`,tokenize:function(e,t,n){let r=0,i;return function(t){return e.enter(`thematicBreak`),i=t,a(t)};function a(a){return a===i?(e.enter(`thematicBreakSequence`),o(a)):r>=3&&(a===null||R(a))?(e.exit(`thematicBreak`),t(a)):n(a)}function o(t){return t===i?(e.consume(t),r++,o):(e.exit(`thematicBreakSequence`),B(t)?V(e,a,`whitespace`)(t):a(t))}}},pm={continuation:{tokenize:function(e,t,n){let r=this;return r.containerState._closeFlow=void 0,e.check(op,function(n){return r.containerState.furtherBlankLines=r.containerState.furtherBlankLines||r.containerState.initialBlankLine,V(e,t,`listItemIndent`,r.containerState.size+1)(n)},function(n){return r.containerState.furtherBlankLines||!B(n)?(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,i(n)):(r.containerState.furtherBlankLines=void 0,r.containerState.initialBlankLine=void 0,e.attempt(hm,t,i)(n))});function i(i){return r.containerState._closeFlow=!0,r.interrupt=void 0,V(e,e.attempt(pm,t,n),`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(i)}}},exit:function(e){e.exit(this.containerState.type)},name:`list`,tokenize:function(e,t,n){let r=this,i=r.events[r.events.length-1],a=i&&i[1].type===`linePrefix`?i[2].sliceSerialize(i[1],!0).length:0,o=0;return function(t){let i=r.containerState.type||(t===42||t===43||t===45?`listUnordered`:`listOrdered`);if(i===`listUnordered`?!r.containerState.marker||t===r.containerState.marker:hf(t)){if(r.containerState.type||(r.containerState.type=i,e.enter(i,{_container:!0})),i===`listUnordered`)return e.enter(`listItemPrefix`),t===42||t===45?e.check(fm,n,c)(t):c(t);if(!r.interrupt||t===49)return e.enter(`listItemPrefix`),e.enter(`listItemValue`),s(t)}return n(t)};function s(t){return hf(t)&&++o<10?(e.consume(t),s):(!r.interrupt||o<2)&&(r.containerState.marker?t===r.containerState.marker:t===41||t===46)?(e.exit(`listItemValue`),c(t)):n(t)}function c(t){return e.enter(`listItemMarker`),e.consume(t),e.exit(`listItemMarker`),r.containerState.marker=r.containerState.marker||t,e.check(op,r.interrupt?n:l,e.attempt(mm,d,u))}function l(e){return r.containerState.initialBlankLine=!0,a++,d(e)}function u(t){return B(t)?(e.enter(`listItemPrefixWhitespace`),e.consume(t),e.exit(`listItemPrefixWhitespace`),d):n(t)}function d(n){return r.containerState.size=a+r.sliceSerialize(e.exit(`listItemPrefix`),!0).length,t(n)}}},mm={partial:!0,tokenize:function(e,t,n){let r=this;return V(e,function(e){let i=r.events[r.events.length-1];return!B(e)&&i&&i[1].type===`listItemPrefixWhitespace`?t(e):n(e)},`listItemPrefixWhitespace`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:5)}},hm={partial:!0,tokenize:function(e,t,n){let r=this;return V(e,function(e){let i=r.events[r.events.length-1];return i&&i[1].type===`listItemIndent`&&i[2].sliceSerialize(i[1],!0).length===r.containerState.size?t(e):n(e)},`listItemIndent`,r.containerState.size+1)}},gm={name:`setextUnderline`,resolveTo:function(e,t){let n=new wf,r=e.length,i,a,o;for(;r--;)if(e[r][0]===`enter`){if(e[r][1].type===`content`){i=r;break}e[r][1].type===`paragraph`&&(a=r)}else e[r][1].type===`content`&&n.add(r,1,[]),!o&&e[r][1].type===`definition`&&(o=r);let s={type:`setextHeading`,start:{...e[i][1].start},end:{...e[e.length-1][1].end}};return e[a][1].type=`setextHeadingText`,o?(n.add(a,0,[[`enter`,s,t]]),n.add(o+1,0,[[`exit`,e[i][1],t]]),e[i][1].end={...e[o][1].end}):e[i][1]=s,n.add(e.length,0,[[`exit`,s,t]]),n.consume(e),e},tokenize:function(e,t,n){let r=this,i;return function(t){let o=r.events.length,s;for(;o--;)if(r.events[o][1].type!==`lineEnding`&&r.events[o][1].type!==`linePrefix`&&r.events[o][1].type!==`content`){s=r.events[o][1].type===`paragraph`;break}return!r.parser.lazy[r.now().line]&&(r.interrupt||s)?(e.enter(`setextHeadingLine`),i=t,function(t){return e.enter(`setextHeadingLineSequence`),a(t)}(t)):n(t)};function a(t){return t===i?(e.consume(t),a):(e.exit(`setextHeadingLineSequence`),B(t)?V(e,o,`lineSuffix`)(t):o(t))}function o(r){return r===null||R(r)?(e.exit(`setextHeadingLine`),t(r)):n(r)}}},_m={tokenize:function(e){let t=this,n=e.attempt(op,function(r){if(r===null)e.consume(r);else return e.enter(`lineEndingBlank`),e.consume(r),e.exit(`lineEndingBlank`),t.currentConstruct=void 0,n},e.attempt(this.parser.constructs.flowInitial,r,V(e,e.attempt(this.parser.constructs.flow,r,e.attempt(_p,r)),`linePrefix`)));return n;function r(r){if(r===null)e.consume(r);else return e.enter(`lineEnding`),e.consume(r),e.exit(`lineEnding`),t.currentConstruct=void 0,n}}},vm={resolveAll:Sm()},ym=xm(`string`),bm=xm(`text`);function xm(e){return{resolveAll:Sm(e===`text`?Cm:void 0),tokenize:function(t){let n=this,r=this.parser.constructs[e],i=t.attempt(r,a,o);return a;function a(e){return c(e)?i(e):o(e)}function o(e){if(e===null)t.consume(e);else return t.enter(`data`),t.consume(e),s}function s(e){return c(e)?(t.exit(`data`),i(e)):(t.consume(e),s)}function c(e){if(e===null)return!0;let t=r[e],i=-1;if(t)for(;++i<t.length;){let e=t[i];if(!e.previous||e.previous.call(n,n.previous))return!0}return!1}}}}function Sm(e){return function(t,n){let r=-1,i;for(;++r<=t.length;)i===void 0?t[r]&&t[r][1].type===`data`&&(i=r,r++):t[r]&&t[r][1].type===`data`||(r!==i+2&&(t[i][1].end=t[r-1][1].end,t.splice(i+2,r-i-2),r=i+2),i=void 0);return e?e(t,n):t}}function Cm(e,t){let n=new wf,r=0;for(;++r<=e.length;)if((r===e.length||e[r][1].type===`lineEnding`)&&e[r-1][1].type===`data`){let i=e[r-1][1],a=t.sliceStream(i),o=a.length,s=-1,c=0,l;for(;o--;){let e=a[o];if(typeof e==`string`){for(s=e.length;e.charCodeAt(s-1)===32;)c++,s--;if(s)break;s=-1}else if(e===-2)l=!0,c++;else if(e!==-1){o++;break}}if(t._contentTypeTextTrailing&&r===e.length&&(c=0),c){let a={type:r===e.length||l||c<2?`lineSuffix`:`hardBreakTrailing`,start:{_bufferIndex:o?s:i.start._bufferIndex+s,_index:i.start._index+o,line:i.end.line,column:i.end.column-c,offset:i.end.offset-c},end:{...i.end}};i.end={...a.start},i.start.offset===i.end.offset?Object.assign(i,a):n.add(r,0,[[`enter`,a,t],[`exit`,a,t]])}r++}return n.consume(e),e}var wm=s({attentionMarkers:()=>ah,contentInitial:()=>Em,disable:()=>oh,document:()=>Tm,flow:()=>th,flowInitial:()=>eh,insideSpan:()=>ih,string:()=>nh,text:()=>rh}),Tm={42:pm,43:pm,45:pm,48:pm,49:pm,50:pm,51:pm,52:pm,53:pm,54:pm,55:pm,56:pm,57:pm,62:sp},Em={91:Cp},eh={[-2]:H,[-1]:H,32:H},th={35:Ep,42:fm,45:[gm,fm],60:nm,61:gm,95:fm,96:dp,126:dp},nh={38:lp,92:cp},rh={[-5]:dm,[-4]:dm,[-3]:dm,33:lm,38:lp,42:rp,60:[ap,im],91:um,92:[Tp,cp],93:am,95:rp,96:fp},ih={null:[rp,vm]},ah={null:[42,95]},oh={null:[]};function sh(e,t,n){let r={_bufferIndex:-1,_index:0,line:n&&n.line||1,column:n&&n.column||1,offset:n&&n.offset||0},i={},a=[],o=[],s=[],c={attempt:g(function(e,t){_(e,t.from)}),check:g(h),consume:function(e){R(e)?(r.line++,r.column=1,r.offset+=e===-3?2:1,v()):e!==-1&&(r.column++,r.offset++),r._bufferIndex<0?r._index++:(r._bufferIndex++,r._bufferIndex===o[r._index].length&&(r._bufferIndex=-1,r._index++)),l.previous=e},enter:function(e,t){let n=t||{};return n.type=e,n.start=f(),l.events.push([`enter`,n,l]),s.push(n),n},exit:function(e){let t=s.pop();return t.end=f(),l.events.push([`exit`,t,l]),t},interrupt:g(h,{interrupt:!0})},l={code:null,containerState:{},defineSkip:function(e){i[e.line]=e.column,v()},events:[],now:f,parser:e,previous:null,sliceSerialize:function(e,t){return lh(d(e),t)},sliceStream:d,write:function(e){return o=rf(o,e),p(),o[o.length-1]===null?(_(t,0),l.events=np(a,l.events,l),l.events):[]}},u=t.tokenize.call(l,c);return t.resolveAll&&a.push(t),l;function d(e){return ch(o,e)}function f(){let{_bufferIndex:e,_index:t,line:n,column:i,offset:a}=r;return{_bufferIndex:e,_index:t,line:n,column:i,offset:a}}function p(){for(;r._index<o.length;){let e=o[r._index];if(typeof e==`string`){let t=r._index;for(r._bufferIndex<0&&(r._bufferIndex=0);r._index===t&&r._bufferIndex<e.length;)m(e.charCodeAt(r._bufferIndex))}else m(e)}}function m(e){u=u(e)}function h(e,t){t.restore()}function g(e,t){return function(n,i,a){let o,u,d,p;return Array.isArray(n)?m(n):`tokenize`in n?m([n]):function(e){return function(t){let n=t!==null&&e[t],r=t!==null&&e.null;return m([...Array.isArray(n)?n:n?[n]:[],...Array.isArray(r)?r:r?[r]:[]])(t)}}(n);function m(e){return o=e,u=0,e.length===0?a:h(e[u])}function h(e){return function(n){return p=function(){let e=f(),t=l.previous,n=l.currentConstruct,i=l.events.length,a=Array.from(s);return{from:i,restore:function(){r=e,l.previous=t,l.currentConstruct=n,l.events.length=i,s=a,v()}}}(),d=e,e.partial||(l.currentConstruct=e),e.name&&l.parser.constructs.disable.null.includes(e.name)?_(n):e.tokenize.call(t?Object.assign(Object.create(l),t):l,c,g,_)(n)}}function g(t){return e(d,p),i}function _(e){return p.restore(),++u<o.length?h(o[u]):a}}}function _(e,t){e.resolveAll&&!a.includes(e)&&a.push(e),e.resolve&&nf(l.events,t,l.events.length-t,e.resolve(l.events.slice(t),l)),e.resolveTo&&(l.events=e.resolveTo(l.events,l))}function v(){r.line in i&&r.column<2&&(r.column=i[r.line],r.offset+=i[r.line]-1)}}function ch(e,t){let n=t.start._index,r=t.start._bufferIndex,i=t.end._index,a=t.end._bufferIndex,o;if(n===i)o=[e[n].slice(r,a)];else{if(o=e.slice(n,i),r>-1){let e=o[0];typeof e==`string`?o[0]=e.slice(r):o.shift()}a>0&&o.push(e[i].slice(0,a))}return o}function lh(e,t){let n=-1,r=[],i;for(;++n<e.length;){let a=e[n],o;if(typeof a==`string`)o=a;else switch(a){case-5:o=`\r`;break;case-4:o=`
`;break;case-3:o=`\r
`;break;case-2:o=t?` `:`	`;break;case-1:if(!t&&i)continue;o=` `;break;default:o=String.fromCharCode(a)}i=a===-2,r.push(o)}return r.join(``)}function uh(e){let t={constructs:of([wm,...(e||{}).extensions||[]]),content:n(Cf),defined:[],document:n(Ef),flow:n(_m),lazy:{},string:n(ym),text:n(bm)};return t;function n(e){return function(n){return sh(t,e,n)}}}var dh=/[\0\t\n\r]/g;function fh(){let e=1,t=``,n=!0,r;return function(i,a,o){i=t+(typeof i==`string`?i.toString():new TextDecoder(a||void 0).decode(i));let s=[],c=0;for(t=``,n&&=(i.charCodeAt(0)===65279&&c++,void 0);c<i.length;){dh.lastIndex=c;let n=dh.exec(i),a=n&&n.index!==void 0?n.index:i.length,o=i.charCodeAt(a);if(!n){t=i.slice(c);break}if(o===10&&c===a&&r)s.push(-3),r=void 0;else switch(r&&=(s.push(-5),void 0),c<a&&(s.push(i.slice(c,a)),e+=a-c),o){case 0:s.push(65533),e++;break;case 9:{let t=Math.ceil(e/4)*4;for(s.push(-2);e++<t;)s.push(-1);break}case 10:s.push(-4),e=1;break;default:r=!0,e=1}c=a+1}return o&&(r&&s.push(-5),t&&s.push(t),s.push(null)),s}}var ph=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function mh(e,t,n){if(t)return t;if(n.charCodeAt(0)===35){let e=n.charCodeAt(1),t=e===120||e===88;return lf(n.slice(t?2:1),t?16:10)}return tf(n)||e}var hh={}.hasOwnProperty;function gh(e,t,n){return t&&typeof t==`object`&&(n=t,t=void 0),_h(n)(function(e){for(;!hp(e););return e}(uh(n).document().write(fh()(e,t,!0))))}function _h(e){let t={afterExit:[],beforeEnter:[],transforms:[],canContainEols:[`emphasis`,`fragment`,`heading`,`paragraph`,`strong`],enter:{autolink:a(y),autolinkProtocol:d,autolinkEmail:d,atxHeading:a(g),blockQuote:a(function(){return{type:`blockquote`,children:[],position:void 0}}),characterEscape:d,characterReference:d,codeFenced:a(h),codeFencedFenceInfo:o,codeFencedFenceMeta:o,codeIndented:a(h,o),codeText:a(function(){return{type:`inlineCode`,value:``,position:void 0}},o),codeTextData:d,data:d,codeFlowValue:d,definition:a(function(){return{type:`definition`,identifier:``,label:null,title:null,url:``,position:void 0}}),definitionDestinationString:o,definitionLabelString:o,definitionTitleString:o,emphasis:a(function(){return{type:`emphasis`,children:[],position:void 0}}),hardBreakEscape:a(_),hardBreakTrailing:a(_),htmlFlow:a(v,o),htmlFlowData:d,htmlText:a(v,o),htmlTextData:d,image:a(function(){return{type:`image`,title:null,url:``,alt:null,position:void 0}}),label:o,link:a(y),listItem:a(function(e){return{type:`listItem`,spread:e._spread,checked:null,children:[],position:void 0}}),listItemValue:function(e){if(this.data.expectingFirstListItemValue){let t=this.stack[this.stack.length-2];t.start=Number.parseInt(this.sliceSerialize(e),10),this.data.expectingFirstListItemValue=void 0}},listOrdered:a(b,function(){this.data.expectingFirstListItemValue=!0}),listUnordered:a(b),paragraph:a(function(){return{type:`paragraph`,children:[],position:void 0}}),reference:function(){this.data.referenceType=`collapsed`},referenceString:o,resourceDestinationString:o,resourceTitleString:o,setextHeading:a(g),strong:a(function(){return{type:`strong`,children:[],position:void 0}}),thematicBreak:a(function(){return{type:`thematicBreak`,position:void 0}})},exit:{atxHeading:c(),atxHeadingSequence:function(e){let t=this.stack[this.stack.length-1];t.depth||=this.sliceSerialize(e).length},autolink:c(),autolinkEmail:function(e){f.call(this,e);let t=this.stack[this.stack.length-1];t.url=`mailto:`+this.sliceSerialize(e)},autolinkProtocol:function(e){f.call(this,e);let t=this.stack[this.stack.length-1];t.url=this.sliceSerialize(e)},blockQuote:c(),characterEscapeValue:f,characterReferenceMarkerHexadecimal:m,characterReferenceMarkerNumeric:m,characterReferenceValue:function(e){let t=this.sliceSerialize(e),n=this.data.characterReferenceType,r;n?(r=lf(t,n===`characterReferenceMarkerNumeric`?10:16),this.data.characterReferenceType=void 0):r=tf(t);let i=this.stack[this.stack.length-1];i.value+=r},characterReference:function(e){let t=this.stack.pop();t.position.end=vh(e.end)},codeFenced:c(function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,``),this.data.flowCodeInside=void 0}),codeFencedFence:function(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)},codeFencedFenceInfo:function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.lang=e},codeFencedFenceMeta:function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.meta=e},codeFlowValue:f,codeIndented:c(function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e.replace(/(\r?\n|\r)$/g,``)}),codeText:c(function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}),codeTextData:f,data:f,definition:c(),definitionDestinationString:function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e},definitionLabelString:function(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=uf(this.sliceSerialize(e)).toLowerCase()},definitionTitleString:function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e},emphasis:c(),hardBreakEscape:c(p),hardBreakTrailing:c(p),htmlFlow:c(function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}),htmlFlowData:f,htmlText:c(function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.value=e}),htmlTextData:f,image:c(function(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}),label:function(){let e=this.stack[this.stack.length-1],t=this.resume(),n=this.stack[this.stack.length-1];this.data.inReference=!0,n.type===`link`?n.children=e.children:n.alt=t},labelText:function(e){let t=this.sliceSerialize(e),n=this.stack[this.stack.length-2];n.label=t.replace(ph,mh),n.identifier=uf(t).toLowerCase()},lineEnding:function(e){let n=this.stack[this.stack.length-1];if(this.data.atHardBreak){let t=n.children[n.children.length-1];t.position.end=vh(e.end),this.data.atHardBreak=void 0}else!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(n.type)&&(d.call(this,e),f.call(this,e))},link:c(function(){let e=this.stack[this.stack.length-1];if(this.data.inReference){let t=this.data.referenceType||`shortcut`;e.type+=`Reference`,e.referenceType=t,delete e.url,delete e.title}else delete e.identifier,delete e.label;this.data.referenceType=void 0}),listItem:c(),listOrdered:c(),listUnordered:c(),paragraph:c(),referenceString:function(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.label=t,n.identifier=uf(this.sliceSerialize(e)).toLowerCase(),this.data.referenceType=`full`},resourceDestinationString:function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.url=e},resourceTitleString:function(){let e=this.resume(),t=this.stack[this.stack.length-1];t.title=e},resource:function(){this.data.inReference=void 0},setextHeading:c(function(){this.data.setextHeadingSlurpLineEnding=void 0}),setextHeadingLineSequence:function(e){let t=this.stack[this.stack.length-1];t.depth=this.sliceSerialize(e).codePointAt(0)===61?1:2},setextHeadingText:function(){this.data.setextHeadingSlurpLineEnding=!0},strong:c(),thematicBreak:c()}};yh(t,(e||{}).mdastExtensions||[]);let n={};return function(e){let a={type:`root`,children:[],position:void 0},c={stack:[a],tokenStack:[],config:t,enter:s,exit:l,buffer:o,resume:u,data:n},d=[],f=[],p=-1;for(;++p<e.length;)f.push(e[p]),(e[p][1].type===`listOrdered`||e[p][1].type===`listUnordered`)&&(e[p][0]===`enter`?d.push(f.length-1):i(f,d.pop()));for(e=f,p=-1;++p<e.length;){let n=t[e[p][0]];e[p][0]===`enter`&&t.beforeEnter.length>0&&r(t.beforeEnter,{...c,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),hh.call(n,e[p][1].type)&&n[e[p][1].type].call({...c,sliceSerialize:e[p][2].sliceSerialize},e[p][1]),e[p][0]===`exit`&&t.afterExit.length>0&&r(t.afterExit,{...c,sliceSerialize:e[p][2].sliceSerialize},e[p][1])}if(c.tokenStack.length>0){let e=c.tokenStack[c.tokenStack.length-1];(e[1]||xh).call(c,void 0,e[0])}for(a.position={start:vh(e.length>0?e[0][1].start:{line:1,column:1,offset:0}),end:vh(e.length>0?e[e.length-2][1].end:{line:1,column:1,offset:0})},p=-1;++p<t.transforms.length;)a=t.transforms[p](a)||a;return a};function r(e,t,n){let r=-1;for(;++r<e.length;)e[r].call(t,n)}function i(e,t){let n=e.length-1,r=t-1,i=-1,a=!1,o,s,c,l,u=[];for(;++r<=n;){let t=e[r];switch(t[1].type){case`listUnordered`:case`listOrdered`:case`blockQuote`:t[0]===`enter`?i++:i--,l=void 0;break;case`lineEndingBlank`:t[0]===`enter`&&(o&&!l&&!i&&!c&&(c=r),l=void 0);break;case`linePrefix`:case`listItemValue`:case`listItemMarker`:case`listItemPrefix`:case`listItemPrefixWhitespace`:break;default:l=void 0}if(!i&&t[0]===`enter`&&t[1].type===`listItemPrefix`||i===-1&&t[0]===`exit`&&(t[1].type===`listUnordered`||t[1].type===`listOrdered`)){if(o){let n=r;for(s=void 0;n--;){let t=e[n];if(t[1].type===`lineEnding`||t[1].type===`lineEndingBlank`){if(t[0]===`exit`)continue;s&&(e[s][1].type=`lineEndingBlank`,a=!0),t[1].type=`lineEnding`,s=n}else if(t[1].type!==`linePrefix`&&t[1].type!==`blockQuotePrefix`&&t[1].type!==`blockQuotePrefixWhitespace`&&t[1].type!==`blockQuoteMarker`&&t[1].type!==`listItemIndent`)break}c&&(!s||c<s)&&(o._spread=!0),o.end=Object.assign({},s?e[s][1].start:t[1].end),u.push({at:s||r,event:[`exit`,o,t[2]]})}if(t[1].type===`listItemPrefix`){let e={type:`listItem`,_spread:!1,start:Object.assign({},t[1].start),end:void 0};o=e,u.push({at:r,event:[`enter`,e,t[2]]}),c=void 0,l=!0}}}let d=e.splice(t),f=0;for(r=-1;++r<d.length;){for(;f<u.length&&u[f].at===t+r;)e.push(u[f++].event);e.push(d[r])}e[t][1]._spread=a}function a(e,t){return function(n){s.call(this,e(n),n),t&&t.call(this,n)}}function o(){this.stack.push({type:`fragment`,children:[]})}function s(e,t,n){this.stack[this.stack.length-1].children.push(e),this.stack.push(e),this.tokenStack.push([t,n||void 0]),e.position={start:vh(t.start),end:void 0}}function c(e){return function(t){e&&e.call(this,t),l.call(this,t)}}function l(e,t){let n=this.stack.pop(),r=this.tokenStack.pop();if(!r)throw Error("Cannot close `"+e.type+"` ("+yu({start:e.start,end:e.end})+`): it’s not open`);r[0].type!==e.type&&(t?t.call(this,e,r[0]):(r[1]||xh).call(this,e,r[0])),n.position.end=vh(e.end)}function u(){return wd(this.stack.pop())}function d(e){let t=this.stack[this.stack.length-1].children,n=t[t.length-1];n&&n.type===`text`||(n={type:`text`,value:``,position:void 0},n.position={start:vh(e.start),end:void 0},t.push(n)),this.stack.push(n)}function f(e){let t=this.stack.pop();t.value+=this.sliceSerialize(e),t.position.end=vh(e.end)}function p(){this.data.atHardBreak=!0}function m(e){this.data.characterReferenceType=e.type}function h(){return{type:`code`,lang:null,meta:null,value:``,position:void 0}}function g(){return{type:`heading`,depth:0,children:[],position:void 0}}function _(){return{type:`break`,position:void 0}}function v(){return{type:`html`,value:``,position:void 0}}function y(){return{type:`link`,title:null,url:``,children:[],position:void 0}}function b(e){return{type:`list`,ordered:e.type===`listOrdered`,start:null,spread:e._spread,children:[],position:void 0}}}function vh(e){return{line:e.line,column:e.column,offset:e.offset}}function yh(e,t){let n=-1;for(;++n<t.length;){let r=t[n];Array.isArray(r)?yh(e,r):bh(e,r)}}function bh(e,t){let n;for(n in t)if(hh.call(t,n))switch(n){case`canContainEols`:case`transforms`:{let r=t[n];r&&e[n].push(...r);break}case`afterExit`:case`beforeEnter`:{let r=t[n];r&&e[n].push(r);break}case`enter`:case`exit`:{let r=t[n];r&&Object.assign(e[n],r)}}}function xh(e,t){throw Error(e?"Cannot close `"+e.type+"` ("+yu({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+yu({start:t.start,end:t.end})+`) is open`:"Cannot close document, a token (`"+t.type+"`, "+yu({start:t.start,end:t.end})+`) is still open`)}function Sh(e){let t=this;t.parser=function(n){return gh(n,{...t.data(`settings`),...e,extensions:t.data(`micromarkExtensions`)||[],mdastExtensions:t.data(`fromMarkdownExtensions`)||[]})}}function Ch(e,t){let n=t.referenceType,r=`]`;if(n===`collapsed`?r+=`[]`:n===`full`&&(r+=`[`+(t.label||t.identifier)+`]`),t.type===`imageReference`)return[{type:`text`,value:`![`+t.alt+r}];let i=e.all(t),a=i[0];a&&a.type===`text`?a.value=`[`+a.value:i.unshift({type:`text`,value:`[`});let o=i[i.length-1];return o&&o.type===`text`?o.value+=r:i.push({type:`text`,value:r}),i}function wh(e){let t=!1;if(e.type===`list`){t=e.spread||!1;let{children:n}=e,r=-1;for(;!t&&++r<n.length;)t=Th(n[r])}return t}function Th(e){let{spread:t}=e;return t??e.children.length>1}var Eh=9,eg=32;function tg(e){let t=String(e),n=/\r?\n|\r/g,r=n.exec(t),i=0,a=[];for(;r;)a.push(ng(t.slice(i,r.index),i>0,!0),r[0]),i=r.index+r[0].length,r=n.exec(t);return a.push(ng(t.slice(i),i>0,!1)),a.join(``)}function ng(e,t,n){let r=0,i=e.length;if(t){let t=e.codePointAt(r);for(;t===Eh||t===eg;)r++,t=e.codePointAt(r)}if(n){let t=e.codePointAt(i-1);for(;t===Eh||t===eg;)i--,t=e.codePointAt(i-1)}return i>r?e.slice(r,i):``}var rg={blockquote:function(e,t){let n={type:`element`,tagName:`blockquote`,properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,n),e.applyData(t,n)},break:function(e,t){let n={type:`element`,tagName:`br`,properties:{},children:[]};return e.patch(t,n),[e.applyData(t,n),{type:`text`,value:`
`}]},code:function(e,t){let n=t.value?t.value+`
`:``,r={},i=t.lang?t.lang.split(/\s+/):[];i.length>0&&(r.className=[`language-`+i[0]]);let a={type:`element`,tagName:`code`,properties:r,children:[{type:`text`,value:n}]};return t.meta&&(a.data={meta:t.meta}),e.patch(t,a),a=e.applyData(t,a),a={type:`element`,tagName:`pre`,properties:{},children:[a]},e.patch(t,a),a},delete:function(e,t){let n={type:`element`,tagName:`del`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},emphasis:function(e,t){let n={type:`element`,tagName:`em`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},footnoteReference:function(e,t){let n=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,r=String(t.identifier).toUpperCase(),i=xf(r.toLowerCase()),a=e.footnoteOrder.indexOf(r),o,s=e.footnoteCounts.get(r);s===void 0?(s=0,e.footnoteOrder.push(r),o=e.footnoteOrder.length):o=a+1,s+=1,e.footnoteCounts.set(r,s);let c={type:`element`,tagName:`a`,properties:{href:`#`+n+`fn-`+i,id:n+`fnref-`+i+(s>1?`-`+s:``),dataFootnoteRef:!0,ariaDescribedBy:[`footnote-label`]},children:[{type:`text`,value:String(o)}]};e.patch(t,c);let l={type:`element`,tagName:`sup`,properties:{},children:[c]};return e.patch(t,l),e.applyData(t,l)},heading:function(e,t){let n={type:`element`,tagName:`h`+t.depth,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},html:function(e,t){if(e.options.allowDangerousHtml){let n={type:`raw`,value:t.value};return e.patch(t,n),e.applyData(t,n)}},imageReference:function(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Ch(e,t);let i={src:xf(r.url||``)};t.alt!==null&&t.alt!==void 0&&(i.alt=t.alt),r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`img`,properties:i,children:[]};return e.patch(t,a),e.applyData(t,a)},image:function(e,t){let n={src:xf(t.url)};t.alt!==null&&t.alt!==void 0&&(n.alt=t.alt),t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`img`,properties:n,children:[]};return e.patch(t,r),e.applyData(t,r)},inlineCode:function(e,t){let n={type:`text`,value:t.value.replace(/\r?\n|\r/g,` `)};e.patch(t,n);let r={type:`element`,tagName:`code`,properties:{},children:[n]};return e.patch(t,r),e.applyData(t,r)},linkReference:function(e,t){let n=String(t.identifier).toUpperCase(),r=e.definitionById.get(n);if(!r)return Ch(e,t);let i={href:xf(r.url||``)};r.title!==null&&r.title!==void 0&&(i.title=r.title);let a={type:`element`,tagName:`a`,properties:i,children:e.all(t)};return e.patch(t,a),e.applyData(t,a)},link:function(e,t){let n={href:xf(t.url)};t.title!==null&&t.title!==void 0&&(n.title=t.title);let r={type:`element`,tagName:`a`,properties:n,children:e.all(t)};return e.patch(t,r),e.applyData(t,r)},listItem:function(e,t,n){let r=e.all(t),i=n?wh(n):Th(t),a={},o=[];if(typeof t.checked==`boolean`){let e=r[0],n;e&&e.type===`element`&&e.tagName===`p`?n=e:(n={type:`element`,tagName:`p`,properties:{},children:[]},r.unshift(n)),n.children.length>0&&n.children.unshift({type:`text`,value:` `}),n.children.unshift({type:`element`,tagName:`input`,properties:{type:`checkbox`,checked:t.checked,disabled:!0},children:[]}),a.className=[`task-list-item`]}let s=-1;for(;++s<r.length;){let e=r[s];(i||s!==0||e.type!==`element`||e.tagName!==`p`)&&o.push({type:`text`,value:`
`}),e.type===`element`&&e.tagName===`p`&&!i?o.push(...e.children):o.push(e)}let c=r[r.length-1];c&&(i||c.type!==`element`||c.tagName!==`p`)&&o.push({type:`text`,value:`
`});let l={type:`element`,tagName:`li`,properties:a,children:o};return e.patch(t,l),e.applyData(t,l)},list:function(e,t){let n={},r=e.all(t),i=-1;for(typeof t.start==`number`&&t.start!==1&&(n.start=t.start);++i<r.length;){let e=r[i];if(e.type===`element`&&e.tagName===`li`&&e.properties&&Array.isArray(e.properties.className)&&e.properties.className.includes(`task-list-item`)){n.className=[`contains-task-list`];break}}let a={type:`element`,tagName:t.ordered?`ol`:`ul`,properties:n,children:e.wrap(r,!0)};return e.patch(t,a),e.applyData(t,a)},paragraph:function(e,t){let n={type:`element`,tagName:`p`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},root:function(e,t){let n={type:`root`,children:e.wrap(e.all(t))};return e.patch(t,n),e.applyData(t,n)},strong:function(e,t){let n={type:`element`,tagName:`strong`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},table:function(e,t){let n=e.all(t),r=n.shift(),i=[];if(r){let n={type:`element`,tagName:`thead`,properties:{},children:e.wrap([r],!0)};e.patch(t.children[0],n),i.push(n)}if(n.length>0){let r={type:`element`,tagName:`tbody`,properties:{},children:e.wrap(n,!0)},a=_u(t.children[1]),o=gu(t.children[t.children.length-1]);a&&o&&(r.position={start:a,end:o}),i.push(r)}let a={type:`element`,tagName:`table`,properties:{},children:e.wrap(i,!0)};return e.patch(t,a),e.applyData(t,a)},tableCell:function(e,t){let n={type:`element`,tagName:`td`,properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)},tableRow:function(e,t,n){let r=n?n.children:void 0,i=(r?r.indexOf(t):1)===0?`th`:`td`,a=n&&n.type===`table`?n.align:void 0,o=a?a.length:t.children.length,s=-1,c=[];for(;++s<o;){let n=t.children[s],r={},o=a?a[s]:void 0;o&&(r.align=o);let l={type:`element`,tagName:i,properties:r,children:[]};n&&(l.children=e.all(n),e.patch(n,l),l=e.applyData(n,l)),c.push(l)}let l={type:`element`,tagName:`tr`,properties:{},children:e.wrap(c,!0)};return e.patch(t,l),e.applyData(t,l)},text:function(e,t){let n={type:`text`,value:tg(String(t.value))};return e.patch(t,n),e.applyData(t,n)},thematicBreak:function(e,t){let n={type:`element`,tagName:`hr`,properties:{},children:[]};return e.patch(t,n),e.applyData(t,n)},toml:ig,yaml:ig,definition:ig,footnoteDefinition:ig};function ig(){}var{defineProperty:ag}=Object,og=typeof self==`object`?self:globalThis,sg=(e,t)=>{switch(e){case`Function`:case`SharedWorker`:case`Worker`:case`eval`:case`setInterval`:case`setTimeout`:throw TypeError(`unable to deserialize `+e)}return new og[e](t)},cg=(e,t)=>{let n=(t,n)=>(e.set(n,t),t),r=i=>{if(e.has(i))return e.get(i);let[a,o]=t[i];switch(a){case 0:case-1:return n(o,i);case 1:{let e=n([],i);for(let t of o)e.push(r(t));return e}case 2:{let e=n({},i);for(let[t,n]of o){let i=r(t),a=r(n);i===`__proto__`?ag(e,i,{value:a,configurable:!0,enumerable:!0,writable:!0}):e[i]=a}return e}case 3:return n(new Date(o),i);case 4:{let{source:e,flags:t}=o;return n(new RegExp(e,t),i)}case 5:{let e=n(new Map,i);for(let[t,n]of o)e.set(r(t),r(n));return e}case 6:{let e=n(new Set,i);for(let t of o)e.add(r(t));return e}case 7:{let{name:e,message:t}=o;return n(typeof og[e]==`function`?sg(e,t):Error(t),i)}case 8:return n(BigInt(o),i);case`BigInt`:return n(Object(BigInt(o)),i);case`ArrayBuffer`:return n(new Uint8Array(o).buffer,o);case`DataView`:{let{buffer:e}=new Uint8Array(o);return n(new DataView(e),o)}case`-0`:return-0}return n(sg(a,o),i)};return r},lg=e=>cg(new Map,e)(0),ug=``,{toString:dg}={},{keys:fg,is:pg}=Object,mg=e=>{let t=typeof e;if(t!==`object`||!e)return[0,t];let n=dg.call(e).slice(8,-1);switch(n){case`Array`:return[1,ug];case`Object`:return[2,ug];case`Date`:return[3,ug];case`RegExp`:return[4,ug];case`Map`:return[5,ug];case`Set`:return[6,ug];case`DataView`:return[1,n]}return n.includes(`Array`)?[1,n]:e instanceof Error?[7,e.name||`Error`]:[2,n]},hg=([e,t])=>e===0&&(t===`function`||t===`symbol`),gg=(e,t,n,r)=>{let i=(e,t)=>{let i=r.push(e)-1;return n.set(t,i),i},a=o=>{if(n.has(o))return n.get(o);let[s,c]=mg(o);switch(s){case 0:{let t=o;switch(c){case`bigint`:s=8,t=o.toString();break;case`number`:if(!o&&pg(o,-0))return r.push([`-0`])-1;break;case`function`:case`symbol`:if(e)throw TypeError(`unable to serialize `+c);t=null;break;case`undefined`:return i([-1],o)}return i([s,t],o)}case 1:{if(c){let e=o;return c===`DataView`?e=new Uint8Array(o.buffer):c===`ArrayBuffer`&&(e=new Uint8Array(o)),i([c,[...e]],o)}let e=[],t=i([s,e],o);for(let t of o)e.push(a(t));return t}case 2:{if(c)switch(c){case`BigInt`:return i([c,o.toString()],o);case`Boolean`:case`Number`:case`String`:return i([c,o.valueOf()],o)}if(t&&`toJSON`in o)return a(o.toJSON());let n=[],r=i([s,n],o);for(let t of fg(o))(e||!hg(mg(o[t])))&&n.push([a(t),a(o[t])]);return r}case 3:return i([s,isNaN(o.getTime())?ug:o.toISOString()],o);case 4:{let{source:e,flags:t}=o;return i([s,{source:e,flags:t}],o)}case 5:{let t=[],n=i([s,t],o);for(let[n,r]of o)(e||!(hg(mg(n))||hg(mg(r))))&&t.push([a(n),a(r)]);return n}case 6:{let t=[],n=i([s,t],o);for(let n of o)(e||!hg(mg(n)))&&t.push(a(n));return n}}let{message:l}=o;return i([s,{name:c,message:l}],o)};return a},_g=(e,{json:t,lossy:n}={})=>{let r=[];return gg(!(t||n),!!t,new Map,r)(e),r},vg=typeof structuredClone==`function`?(e,t)=>t&&(`json`in t||`lossy`in t)?lg(_g(e,t)):structuredClone(e):(e,t)=>lg(_g(e,t));function yg(e,t){let n=[{type:`text`,value:`↩`}];return t>1&&n.push({type:`element`,tagName:`sup`,properties:{},children:[{type:`text`,value:String(t)}]}),n}function bg(e,t){return`Back to reference `+(e+1)+(t>1?`-`+t:``)}function xg(e){let t=typeof e.options.clobberPrefix==`string`?e.options.clobberPrefix:`user-content-`,n=e.options.footnoteBackContent||yg,r=e.options.footnoteBackLabel||bg,i=e.options.footnoteLabel||`Footnotes`,a=e.options.footnoteLabelTagName||`h2`,o=e.options.footnoteLabelProperties||{className:[`sr-only`]},s=[],c=[],l=-1;for(;++l<e.footnoteOrder.length;){let t=e.footnoteById.get(e.footnoteOrder[l]);t&&(s[l]=e.all(t))}for(l=-1;++l<e.footnoteOrder.length;){let i=e.footnoteById.get(e.footnoteOrder[l]);if(!i)continue;let a=s[l],o=String(i.identifier).toUpperCase(),u=xf(o.toLowerCase()),d=0,f=[],p=e.footnoteCounts.get(o);for(;p!==void 0&&++d<=p;){f.length>0&&f.push({type:`text`,value:` `});let e=typeof n==`string`?n:n(l,d);typeof e==`string`&&(e={type:`text`,value:e}),f.push({type:`element`,tagName:`a`,properties:{href:`#`+t+`fnref-`+u+(d>1?`-`+d:``),dataFootnoteBackref:``,ariaLabel:typeof r==`string`?r:r(l,d),className:[`data-footnote-backref`]},children:Array.isArray(e)?e:[e]})}let m=a[a.length-1];if(m&&m.type===`element`&&m.tagName===`p`){let e=m.children[m.children.length-1];e&&e.type===`text`?e.value+=` `:m.children.push({type:`text`,value:` `}),m.children.push(...f)}else a.push(...f);let h={type:`element`,tagName:`li`,properties:{id:t+`fn-`+u},children:e.wrap(a,!0)};e.patch(i,h),c.push(h)}if(c.length!==0)return{type:`element`,tagName:`section`,properties:{dataFootnotes:!0,className:[`footnotes`]},children:[{type:`element`,tagName:a,properties:{...vg(o),id:`footnote-label`},children:[{type:`text`,value:i}]},{type:`text`,value:`
`},{type:`element`,tagName:`ol`,properties:{},children:e.wrap(c,!0)},{type:`text`,value:`
`}]}}var Sg=(function(e){if(e==null)return Eg;if(typeof e==`function`)return Tg(e);if(typeof e==`object`)return Array.isArray(e)?Cg(e):wg(e);if(typeof e==`string`)return function(e){return Tg(function(t){return t&&t.type===e})}(e);throw Error(`Expected function, string, or object as test`)});function Cg(e){let t=[],n=-1;for(;++n<e.length;)t[n]=Sg(e[n]);return Tg(function(...e){let n=-1;for(;++n<t.length;)if(t[n].apply(this,e))return!0;return!1})}function wg(e){let t=e;return Tg(function(n){let r=n,i;for(i in e)if(r[i]!==t[i])return!1;return!0})}function Tg(e){return function(t,n,r){return!!(typeof t==`object`&&t&&`type`in t&&e.call(this,t,typeof n==`number`?n:void 0,r||void 0))}}function Eg(){return!0}var e_=[],t_=`skip`;function n_(e,t,n,r){if(!e||typeof e!=`object`)throw Error("Unexpected value `"+e+"` for `tree`, expected node");let i=!0,a,o,s,c;if(typeof n==`function`||n&&typeof n==`object`?(a=t,o=n,r&&(i=!1)):(o=t,n&&(i=!1)),typeof o==`function`)s=o;else if(o&&typeof o==`object`){if(o.enter!==null&&o.enter!==void 0){if(typeof o.enter==`function`)s=o.enter;else throw Error("Unexpected value `"+o.enter+"` for `visitors.enter`, expected optional visitor")}if(typeof o.exit==`function`)c=o.exit;else throw Error("Unexpected value `"+o.exit+"` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)")}else throw Error("Unexpected value `"+o+"` for `enter` or `visitors`, expected visitor or object with visitors");let l=Sg(a),u=i?1:-1;d(e,void 0,[])();function d(e,t,n){let r=e&&typeof e==`object`?e:{};if(typeof r.type==`string`){let t=typeof r.tagName==`string`?r.tagName:typeof r.name==`string`?r.name:void 0;Object.defineProperty(o,"name",{value:`node (`+(e.type+(t?`<`+t+`>`:``))+`)`})}return o;function o(){let r=!a||l(e,t,n[n.length-1]||void 0),o=e_;if(s&&r&&(o=r_(s(e,n,t)))[0]===!1)return o;if(`children`in e&&e.children){let t=e;if(t.children&&o[0]!==`skip`){let e=(i?-1:t.children.length)+u,r=[...n,t];for(;e>-1&&e<t.children.length;){let n=d(t.children[e],e,r)();if(n[0]===!1)return n;e=typeof n[1]==`number`?n[1]:e+u}}}if(c&&r){let r=r_(c(e,n,t));if(r[0]===`skip`)throw Error("Unexpected value `"+r[0]+"` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");if(r[0]===!1||typeof r[1]==`number`)return r}return o}}}function r_(e){return Array.isArray(e)?e:typeof e==`number`?[!0,e]:e==null?e_:[e]}function i_(e,t,n,r){let i,a,o;typeof n==`function`||n&&typeof n==`object`?(i=t,a=n,o=r):(a=t,o=n),typeof a==`function`?n_(e,i,o_(a),o):n_(e,i,a_(a),o)}function a_(e){return!e||typeof e!=`object`?e:{enter:typeof e.enter==`function`?o_(e.enter):e.enter,exit:typeof e.exit==`function`?o_(e.exit):e.exit}}function o_(e){return function(t,n,r){return e(t,r,n[n.length-1])}}var s_={}.hasOwnProperty,c_={};function l_(e,t){let n=t||c_,r=new Map,i=new Map,a={all:function(e){let t=[];if(`children`in e){let n=e.children,r=-1;for(;++r<n.length;){let i=a.one(n[r],e);if(i){if(r&&n[r-1].type===`break`&&(!Array.isArray(i)&&i.type===`text`&&(i.value=m_(i.value)),!Array.isArray(i)&&i.type===`element`)){let e=i.children[0];e&&e.type===`text`&&(e.value=m_(e.value))}Array.isArray(i)?t.push(...i):t.push(i)}}}return t},applyData:d_,definitionById:r,footnoteById:i,footnoteCounts:new Map,footnoteOrder:[],handlers:{...rg,...n.handlers},one:function(e,t){let{type:n}=e,r=a.handlers[n];if(s_.call(a.handlers,n)&&r)return r(a,e,t);if(a.options.passThrough&&a.options.passThrough.includes(n)){if(`children`in e){let{children:t,...n}=e;return{...vg(n),children:a.all(e)}}return vg(e)}return(a.options.unknownHandler||f_)(a,e,t)},options:n,patch:u_,wrap:p_};return i_(e,function(e){if(e.type===`definition`||e.type===`footnoteDefinition`){let t=String(e.identifier).toUpperCase();e.type===`definition`?r.has(t)||r.set(t,e):i.has(t)||i.set(t,e)}}),a}function u_(e,t){e.position&&(t.position=function(e){let t=_u(e),n=gu(e);if(t&&n)return{start:t,end:n}}(e))}function d_(e,t){let n=t;if(e&&e.data){let{hChildren:t,hName:r,hProperties:i}=e.data;typeof r==`string`&&(n.type===`element`?n.tagName=r:n={type:`element`,tagName:r,properties:{},children:`children`in n?n.children:[n]}),n.type===`element`&&i&&Object.assign(n.properties,vg(i)),`children`in n&&n.children&&t!=null&&(n.children=t)}return n}function f_(e,t){let n=t.data||{},r=`value`in t&&!(s_.call(n,`hProperties`)||s_.call(n,`hChildren`))?{type:`text`,value:t.value}:{type:`element`,tagName:`div`,properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function p_(e,t){let n=[],r=-1;for(t&&n.push({type:`text`,value:`
`});++r<e.length;)r&&n.push({type:`text`,value:`
`}),n.push(e[r]);return t&&e.length>0&&n.push({type:`text`,value:`
`}),n}function m_(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)t++,n=e.charCodeAt(t);return e.slice(t)}function h_(e,t){let n=l_(e,t),r=n.one(e,void 0),i=xg(n),a=Array.isArray(r)?{type:`root`,children:r}:r||{type:`root`,children:[]};return i&&(`children`in a,a.children.push({type:`text`,value:`
`},i)),a}function g_(e,t){return e&&`run`in e?async function(n,r){let i=h_(n,{file:r,...t});await e.run(i,r)}:function(n,r){return h_(n,{file:r,...e||t})}}function __(e){if(e)throw e}var v_=o(((e,t)=>{var n=Object.prototype.hasOwnProperty,r=Object.prototype.toString,i=Object.defineProperty,a=Object.getOwnPropertyDescriptor,o=function(e){return typeof Array.isArray==`function`?Array.isArray(e):r.call(e)===`[object Array]`},s=function(e){if(!e||r.call(e)!==`[object Object]`)return!1;var t=n.call(e,`constructor`),i=e.constructor&&e.constructor.prototype&&n.call(e.constructor.prototype,`isPrototypeOf`);if(e.constructor&&!t&&!i)return!1;for(var a in e);return a===void 0||n.call(e,a)},c=function(e,t){i&&t.name===`__proto__`?i(e,t.name,{enumerable:!0,configurable:!0,value:t.newValue,writable:!0}):e[t.name]=t.newValue},l=function(e,t){if(t===`__proto__`){if(!n.call(e,t))return;if(a)return a(e,t).value}return e[t]};t.exports=function e(){var t,n,r,i,a,u,d=arguments[0],f=1,p=arguments.length,m=!1;for(typeof d==`boolean`&&(m=d,d=arguments[1]||{},f=2),(d==null||typeof d!=`object`&&typeof d!=`function`)&&(d={});f<p;++f)if((t=arguments[f])!=null)for(n in t)r=l(d,n),i=l(t,n),d!==i&&(m&&i&&(s(i)||(a=o(i)))?(a?(a=!1,u=r&&o(r)?r:[]):u=r&&s(r)?r:{},c(d,{name:n,newValue:e(m,u,i)})):i!==void 0&&c(d,{name:n,newValue:i}));return d}}));function y_(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function b_(){let e=[],t={run:function(...t){let n=-1,r=t.pop();if(typeof r!=`function`)throw TypeError(`Expected function as last argument, not `+r);i(null,...t);function i(a,...o){let s=e[++n],c=-1;if(a)r(a);else{for(;++c<t.length;)(o[c]===null||o[c]===void 0)&&(o[c]=t[c]);t=o,s?x_(s,i)(...o):r(null,...o)}}},use:function(n){if(typeof n!=`function`)throw TypeError("Expected `middelware` to be a function, not "+n);return e.push(n),t}};return t}function x_(e,t){let n;return function(...t){let a=e.length>t.length,o;a&&t.push(r);try{o=e.apply(this,t)}catch(e){let t=e;if(a&&n)throw t;return r(t)}a||(o&&o.then&&typeof o.then==`function`?o.then(i,r):o instanceof Error?r(o):i(o))};function r(e,...r){n||(n=!0,t(e,...r))}function i(e){r(null,e)}}var S_={basename:function(e,t){if(t!==void 0&&typeof t!=`string`)throw TypeError(`"ext" argument must be a string`);T_(e);let n=0,r=-1,i=e.length,a;if(t===void 0||t.length===0||t.length>e.length){for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else r<0&&(a=!0,r=i+1);return r<0?``:e.slice(n,r)}if(t===e)return``;let o=-1,s=t.length-1;for(;i--;)if(e.codePointAt(i)===47){if(a){n=i+1;break}}else o<0&&(a=!0,o=i+1),s>-1&&(e.codePointAt(i)===t.codePointAt(s--)?s<0&&(r=i):(s=-1,r=o));return n===r?r=o:r<0&&(r=e.length),e.slice(n,r)},dirname:function(e){if(T_(e),e.length===0)return`.`;let t=-1,n=e.length,r;for(;--n;)if(e.codePointAt(n)===47){if(r){t=n;break}}else r||=!0;return t<0?e.codePointAt(0)===47?`/`:`.`:t===1&&e.codePointAt(0)===47?`//`:e.slice(0,t)},extname:function(e){T_(e);let t=e.length,n=-1,r=0,i=-1,a=0,o;for(;t--;){let s=e.codePointAt(t);if(s===47){if(o){r=t+1;break}}else n<0&&(o=!0,n=t+1),s===46?i<0?i=t:a!==1&&(a=1):i>-1&&(a=-1)}return i<0||n<0||a===0||a===1&&i===n-1&&i===r+1?``:e.slice(i,n)},join:function(...e){let t=-1,n;for(;++t<e.length;)T_(e[t]),e[t]&&(n=n===void 0?e[t]:n+`/`+e[t]);return n===void 0?`.`:C_(n)},sep:`/`};function C_(e){T_(e);let t=e.codePointAt(0)===47,n=w_(e,!t);return n.length===0&&!t&&(n=`.`),n.length>0&&e.codePointAt(e.length-1)===47&&(n+=`/`),t?`/`+n:n}function w_(e,t){let n=``,r=0,i=-1,a=0,o=-1,s,c;for(;++o<=e.length;){if(o<e.length)s=e.codePointAt(o);else if(s===47)break;else s=47;if(s===47){if(i!==o-1&&a!==1){if(i!==o-1&&a===2){if(n.length<2||r!==2||n.codePointAt(n.length-1)!==46||n.codePointAt(n.length-2)!==46){if(n.length>2){if((c=n.lastIndexOf(`/`))!==n.length-1){c<0?(n=``,r=0):(n=n.slice(0,c),r=n.length-1-n.lastIndexOf(`/`)),i=o,a=0;continue}}else if(n.length>0){n=``,r=0,i=o,a=0;continue}}t&&(n=n.length>0?n+`/..`:`..`,r=2)}else n.length>0?n+=`/`+e.slice(i+1,o):n=e.slice(i+1,o),r=o-i-1}i=o,a=0}else s===46&&a>-1?a++:a=-1}return n}function T_(e){if(typeof e!=`string`)throw TypeError(`Path must be a string. Received `+JSON.stringify(e))}var E_={cwd:function(){return`/`}};function e1(e){return!!(typeof e==`object`&&e&&`href`in e&&e.href&&`protocol`in e&&e.protocol&&e.auth===void 0)}function t1(e){if(typeof e==`string`)e=new URL(e);else if(!e1(e)){let t=TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code=`ERR_INVALID_ARG_TYPE`,t}if(e.protocol!==`file:`){let e=TypeError(`The URL must be of scheme file`);throw e.code=`ERR_INVALID_URL_SCHEME`,e}return n1(e)}function n1(e){if(e.hostname!==``){let e=TypeError(`File URL host must be "localhost" or empty on darwin`);throw e.code=`ERR_INVALID_FILE_URL_HOST`,e}let t=e.pathname,n=-1;for(;++n<t.length;)if(t.codePointAt(n)===37&&t.codePointAt(n+1)===50){let e=t.codePointAt(n+2);if(e===70||e===102){let e=TypeError(`File URL path must not include encoded / characters`);throw e.code=`ERR_INVALID_FILE_URL_PATH`,e}}return decodeURIComponent(t)}var r1=[`history`,`path`,`basename`,`stem`,`extname`,`dirname`],i1=class{constructor(e){let t;t=e?e1(e)?{path:e}:typeof e==`string`||c1(e)?{value:e}:e:{},this.cwd=`cwd`in t?``:E_.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let n=-1,r;for(;++n<r1.length;){let e=r1[n];e in t&&t[e]!==void 0&&t[e]!==null&&(this[e]=e===`history`?[...t[e]]:t[e])}for(r in t)r1.includes(r)||(this[r]=t[r])}get basename(){return typeof this.path==`string`?S_.basename(this.path):void 0}set basename(e){o1(e,`basename`),a1(e,`basename`),this.path=S_.join(this.dirname||``,e)}get dirname(){return typeof this.path==`string`?S_.dirname(this.path):void 0}set dirname(e){s1(this.basename,`dirname`),this.path=S_.join(e||``,this.basename)}get extname(){return typeof this.path==`string`?S_.extname(this.path):void 0}set extname(e){if(a1(e,`extname`),s1(this.dirname,`extname`),e){if(e.codePointAt(0)!==46)throw Error("`extname` must start with `.`");if(e.includes(`.`,1))throw Error("`extname` cannot contain multiple dots")}this.path=S_.join(this.dirname,this.stem+(e||``))}get path(){return this.history[this.history.length-1]}set path(e){e1(e)&&(e=t1(e)),o1(e,`path`),this.path!==e&&this.history.push(e)}get stem(){return typeof this.path==`string`?S_.basename(this.path,this.extname):void 0}set stem(e){o1(e,`stem`),a1(e,`stem`),this.path=S_.join(this.dirname||``,e+(this.extname||``))}fail(e,t,n){let r=this.message(e,t,n);throw r.fatal=!0,r}info(e,t,n){let r=this.message(e,t,n);return r.fatal=void 0,r}message(e,t,n){let r=new Cu(e,t,n);return this.path&&(r.name=this.path+`:`+r.name,r.file=this.path),r.fatal=!1,this.messages.push(r),r}toString(e){return this.value===void 0?``:typeof this.value==`string`?this.value:new TextDecoder(e||void 0).decode(this.value)}};function a1(e,t){if(e&&e.includes(S_.sep))throw Error("`"+t+"` cannot be a path: did not expect `"+S_.sep+"`")}function o1(e,t){if(!e)throw Error("`"+t+"` cannot be empty")}function s1(e,t){if(!e)throw Error("Setting `"+t+"` requires `path` to be set too")}function c1(e){return!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var l1=(function(e){let t=this.constructor.prototype,n=t[e],r=function(){return n.apply(r,arguments)};return Object.setPrototypeOf(r,t),r}),u1=l(v_(),1),d1={}.hasOwnProperty,f1=new class e extends l1{constructor(){super(`copy`),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=b_()}copy(){let t=new e,n=-1;for(;++n<this.attachers.length;){let e=this.attachers[n];t.use(...e)}return t.data((0,u1.default)(!0,{},this.namespace)),t}data(e,t){return typeof e==`string`?arguments.length===2?(W(`data`,this.frozen),this.namespace[e]=t,this):d1.call(this.namespace,e)&&this.namespace[e]||void 0:e?(W(`data`,this.frozen),this.namespace=e,this):this.namespace}freeze(){if(this.frozen)return this;let e=this;for(;++this.freezeIndex<this.attachers.length;){let[t,...n]=this.attachers[this.freezeIndex];if(n[0]===!1)continue;n[0]===!0&&(n[0]=void 0);let r=t.call(e,...n);typeof r==`function`&&this.transformers.use(r)}return this.frozen=!0,this.freezeIndex=1/0,this}parse(e){this.freeze();let t=_1(e),n=this.parser||this.Parser;return p1(`parse`,n),n(String(t),t)}process(e,t){let n=this;return this.freeze(),p1(`process`,this.parser||this.Parser),m1(`process`,this.compiler||this.Compiler),t?r(void 0,t):new Promise(r);function r(r,i){let a=_1(e),o=n.parse(a);n.run(o,a,function(e,t,r){if(e||!t||!r)return s(e);let i=t,a=n.stringify(i,r);v1(a)?r.value=a:r.result=a,s(e,r)});function s(e,n){e||!n?i(e):r?r(n):t(void 0,n)}}}processSync(e){let t=!1,n;return this.freeze(),p1(`processSync`,this.parser||this.Parser),m1(`processSync`,this.compiler||this.Compiler),this.process(e,function(e,r){t=!0,__(e),n=r}),g1(`processSync`,`process`,t),n}run(e,t,n){h1(e),this.freeze();let r=this.transformers;return!n&&typeof t==`function`&&(n=t,t=void 0),n?i(void 0,n):new Promise(i);function i(i,a){let o=_1(t);r.run(e,o,function(t,r,o){let s=r||e;t?a(t):i?i(s):n(void 0,s,o)})}}runSync(e,t){let n=!1,r;return this.run(e,t,function(e,t){__(e),r=t,n=!0}),g1(`runSync`,`run`,n),r}stringify(e,t){this.freeze();let n=_1(t),r=this.compiler||this.Compiler;return m1(`stringify`,r),h1(e),r(e,n)}use(e,...t){let n=this.attachers,r=this.namespace;if(W(`use`,this.frozen),e!=null){if(typeof e==`function`)s(e,t);else if(typeof e==`object`)Array.isArray(e)?o(e):a(e);else throw TypeError("Expected usable value, not `"+e+"`")}return this;function i(e){if(typeof e==`function`)s(e,[]);else if(typeof e==`object`){if(Array.isArray(e)){let[t,...n]=e;s(t,n)}else a(e)}else throw TypeError("Expected usable value, not `"+e+"`")}function a(e){if(!(`plugins`in e)&&!(`settings`in e))throw Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");o(e.plugins),e.settings&&(r.settings=(0,u1.default)(!0,r.settings,e.settings))}function o(e){let t=-1;if(e!=null){if(Array.isArray(e))for(;++t<e.length;)i(e[t]);else throw TypeError("Expected a list of plugins, not `"+e+"`")}}function s(e,t){let r=-1,i=-1;for(;++r<n.length;)if(n[r][0]===e){i=r;break}if(i===-1)n.push([e,...t]);else if(t.length>0){let[r,...a]=t,o=n[i][1];y_(o)&&y_(r)&&(r=(0,u1.default)(!0,o,r)),n[i]=[e,r,...a]}}}}().freeze();function p1(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `parser`")}function m1(e,t){if(typeof t!=`function`)throw TypeError("Cannot `"+e+"` without `compiler`")}function W(e,t){if(t)throw Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function h1(e){if(!y_(e)||typeof e.type!=`string`)throw TypeError("Expected node, got `"+e+"`")}function g1(e,t,n){if(!n)throw Error("`"+e+"` finished async. Use `"+t+"` instead")}function _1(e){return e&&typeof e==`object`&&`message`in e&&`messages`in e?e:new i1(e)}function v1(e){return typeof e==`string`||!!(e&&typeof e==`object`&&`byteLength`in e&&`byteOffset`in e)}var y1=[],b1={allowDangerousHtml:!0},x1=/^(https?|ircs?|mailto|xmpp)$/i,S1=[{from:`astPlugins`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowDangerousHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`allowNode`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowElement`},{from:`allowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`allowedElements`},{from:`className`,id:`remove-classname`},{from:`disallowedTypes`,id:`replace-allownode-allowedtypes-and-disallowedtypes`,to:`disallowedElements`},{from:`escapeHtml`,id:`remove-buggy-html-in-markdown-parser`},{from:`includeElementIndex`,id:`#remove-includeelementindex`},{from:`includeNodeIndex`,id:`change-includenodeindex-to-includeelementindex`},{from:`linkTarget`,id:`remove-linktarget`},{from:`plugins`,id:`change-plugins-to-remarkplugins`,to:`remarkPlugins`},{from:`rawSourcePos`,id:`#remove-rawsourcepos`},{from:`renderers`,id:`change-renderers-to-components`,to:`components`},{from:`source`,id:`change-source-to-children`,to:`children`},{from:`sourcePos`,id:`#remove-sourcepos`},{from:`transformImageUri`,id:`#add-urltransform`,to:`urlTransform`},{from:`transformLinkUri`,id:`#add-urltransform`,to:`urlTransform`}];function C1(e){let t=function(e){let t=e.rehypePlugins||y1,n=e.remarkPlugins||y1,r=e.remarkRehypeOptions?{...e.remarkRehypeOptions,...b1}:b1;return f1().use(Sh).use(n).use(g_,r).use(t)}(e),n=function(e){let t=e.children||``,n=new i1;return typeof t==`string`?n.value=t:``+t,n}(e);return w1(t.runSync(t.parse(n),n),e)}function w1(e,t){let n=t.allowedElements,r=t.allowElement,i=t.components,a=t.disallowedElements,o=t.skipHtml,s=t.unwrapDisallowed,c=t.urlTransform||T1;for(let e of S1)Object.hasOwn(t,e.from)&&``+e.from+(e.to?"use `"+e.to+"` instead":`remove it`)+e.id;return i_(e,function(e,t,i){if(e.type===`raw`&&i&&typeof t==`number`)return o?i.children.splice(t,1):i.children[t]={type:`text`,value:e.value},t;if(e.type===`element`){let t;for(t in Sd)if(Object.hasOwn(Sd,t)&&Object.hasOwn(e.properties,t)){let n=e.properties[t],r=Sd[t];(r===null||r.includes(e.tagName))&&(e.properties[t]=c(String(n||``),t,e))}}if(e.type===`element`){let o=n?!n.includes(e.tagName):a?a.includes(e.tagName):!1;if(!o&&r&&typeof t==`number`&&(o=!r(e,t,i)),o&&i&&typeof t==`number`)return s&&e.children?i.children.splice(t,1,...e.children):i.children.splice(t,1),t}}),id(e,{Fragment:A.Fragment,components:i,ignoreInvalidStyle:!0,jsx:A.jsx,jsxs:A.jsxs,passKeys:!0,passNode:!0})}function T1(e){let t=e.indexOf(`:`),n=e.indexOf(`?`),r=e.indexOf(`#`),i=e.indexOf(`/`);return t===-1||i!==-1&&t>i||n!==-1&&t>n||r!==-1&&t>r||x1.test(e.slice(0,t))?e:``}function E1(e,t){let n=String(e);if(typeof t!=`string`)throw TypeError(`Expected character`);let r=0,i=n.indexOf(t);for(;i!==-1;)r++,i=n.indexOf(t,i+t.length);return r}function e0(e,t,n){let r=Sg((n||{}).ignore||[]),i=t0(t),a=-1;for(;++a<i.length;)n_(e,o);function o(e,t,n){if(e.type===`text`&&typeof n==`number`)return s(e,t,n);if(r(e,n,t[t.length-1]))return t_}function s(e,t,n){let r=t[t.length-1],o=i[a][0],s=i[a][1],c=0,l=!1,u=[];o.lastIndex=0;let d=o.exec(e.value);for(;d;){let n=d.index,r={index:d.index,input:d.input,stack:[...t,e]},i=s(...d,r);if(typeof i==`string`&&(i=i.length>0?{type:`text`,value:i}:void 0),i!==!1){if(c!==n&&f({type:`text`,value:e.value.slice(c,n)}),Array.isArray(i))for(let e of i)f(e);else i&&f(i);c=n+d[0].length,l=!0}if(i===!1||d[0].length===0){let t=e.value.codePointAt(n)||0;o.lastIndex=n+(/[uv]/.test(o.flags)&&t>65535?2:1)}if(!o.global)break;d=o.exec(e.value)}return l?(c<e.value.length&&f({type:`text`,value:e.value.slice(c)}),r.children.splice(n,1,...u)):u=[e],n+u.length;function f(e){let t=u[u.length-1];t&&t.type===`text`&&e.type===`text`?t.value+=e.value:u.push(e)}}}function t0(e){if(!Array.isArray(e))throw TypeError(`Expected find and replace tuple or list of tuples`);let t=[],n=!e[0]||Array.isArray(e[0])?e:[e],r=-1;for(;++r<n.length;){let e=n[r];t.push([n0(e[0]),r0(e[1])])}return t}function n0(e){return typeof e==`string`?new RegExp(function(e){if(typeof e!=`string`)throw TypeError(`Expected a string`);return e.replace(/[|\\{}()[\]^$+*?.]/g,`\\$&`).replace(/-/g,`\\x2d`)}(e),`g`):e}function r0(e){return typeof e==`function`?e:function(){return e}}var i0=`phrasing`,a0=[`autolink`,`link`,`image`,`label`];function o0(e){this.enter({type:`link`,title:null,url:``,children:[],position:void 0},e)}function s0(e){this.config.enter.autolinkProtocol.call(this,e)}function c0(e){this.config.exit.autolinkProtocol.call(this,e)}function l0(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url=`http://`+this.sliceSerialize(e)}function u0(e){this.config.exit.autolinkEmail.call(this,e)}function d0(e){this.exit(e)}function f0(e){e0(e,[[/(?<![\da-z])(https?:\/\/|www(?=\.))([\w-]*\.[\w\-.]*)([^\t\n\r ]*)/gi,p0],[/(?<![\w+\-.@])xmpp:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)(\/(?:[\w\-/]|\.(?=[\dA-Za-z]))*)?/g,g0],[/(?<![\w+\-.@])mailto:([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,h0],[/(?<![\w+\-.]|(?:^|[^\d@A-Za-z])(?:mailto|xmpp):)([\w+\-.]+)@([\w-]+(?:\.[\w-]+)+)/g,m0]],{ignore:[`link`,`linkReference`]})}function p0(e,t,n,r,i){if(!function(e){let t=e.input.charCodeAt(e.index-1);return e.index===0||yf(t)||vf(t)}(i))return!1;let a=``;if(/^w/i.test(t)&&(n=t+n,t=``,a=`http://`),vf(n.charCodeAt(0))||!_0(n))return!1;let o=v0(n+r),s={type:`link`,title:null,url:a+t+o[0],children:[{type:`text`,value:t+o[0],position:void 0}],position:void 0};return o[1]?[s,{type:`text`,value:o[1],position:void 0}]:s}function m0(e,t,n){return!/[\d\-_]$/.test(n)&&{type:`link`,title:null,url:`mailto:`+t+`@`+n,children:[{type:`text`,value:t+`@`+n,position:void 0}],position:void 0}}function h0(e,t,n){if(/[\d\-_]$/.test(n))return!1;let r=`mailto:`+t+`@`+n;return{type:`link`,title:null,url:r,children:[{type:`text`,value:r,position:void 0}],position:void 0}}function g0(e,t,n,r,i){if(/[\d\-_]$/.test(n)||r&&(!/[A-Za-z]$/.test(r)||i.input.charAt(i.index+e.length)===`@`))return!1;let a=`xmpp:`+t+`@`+n+(r||``);return{type:`link`,title:null,url:a,children:[{type:`text`,value:a,position:void 0}],position:void 0}}function _0(e){let t=e.split(`.`);return!(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[\dA-Za-z]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[\dA-Za-z]/.test(t[t.length-2])))}function v0(e){let t=e.length;for(;t>0;){let n=e.charCodeAt(t-1);if(n===33||n===34||n===38||n===39||n===41||n===44||n===46||n===58||n===59||n===60||n===62||n===63||n===93||n===125)t--;else break}if(t===e.length)return[e,void 0];let n=e.slice(t);e=e.slice(0,t);let r=n.indexOf(`)`),i=E1(e,`(`),a=E1(e,`)`);for(;r!==-1&&i>a;)e+=n.slice(0,r+1),n=n.slice(r+1),r=n.indexOf(`)`),a++;return[e,n]}ev.peek=function(){return`[`};function y0(){this.buffer()}function b0(e){this.enter({type:`footnoteReference`,identifier:``,label:``},e)}function x0(){this.buffer()}function S0(e){this.enter({type:`footnoteDefinition`,identifier:``,label:``,children:[]},e)}function C0(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=uf(this.sliceSerialize(e)).toLowerCase(),n.label=t}function w0(e){this.exit(e)}function T0(e){let t=this.resume(),n=this.stack[this.stack.length-1];n.type,n.identifier=uf(this.sliceSerialize(e)).toLowerCase(),n.label=t}function E0(e){this.exit(e)}function ev(e,t,n,r){let i=n.createTracker(r),a=i.move(`[^`),o=n.enter(`footnoteReference`),s=n.enter(`reference`);return a+=i.move(n.safe(n.associationId(e),{after:`]`,before:a})),s(),o(),a+=i.move(`]`)}function tv(e){let t=!1;return e&&e.firstLineBlank&&(t=!0),{handlers:{footnoteDefinition:function(e,n,r,i){let a=r.createTracker(i),o=a.move(`[^`),s=r.enter(`footnoteDefinition`),c=r.enter(`label`);return o+=a.move(r.safe(r.associationId(e),{before:o,after:`]`})),c(),o+=a.move(`]:`),e.children&&e.children.length>0&&(a.shift(4),o+=a.move((t?`
`:` `)+r.indentLines(r.containerFlow(e,a.current()),t?nv:G))),s(),o},footnoteReference:ev},unsafe:[{character:`[`,inConstruct:[`label`,`phrasing`,`reference`]}]}}function G(e,t,n){return t===0?e:nv(e,t,n)}function nv(e,t,n){return(n?``:`    `)+e}var rv=[`autolink`,`destinationLiteral`,`destinationRaw`,`reference`,`titleQuote`,`titleApostrophe`];ov.attention=function(){return{construct:`strikethrough`,markers:[`~`],sizes:[2,1]}},ov.peek=function(){return`~`};function iv(e){this.enter({type:`delete`,children:[],position:void 0},e)}function av(e){this.exit(e)}function ov(e,t,n,r){let i=n.createTracker(r),a=n.stack.includes(`strikethrough`)?`~`:`~~`,o=n.enter(`strikethrough`),s=i.move(a);return s+=n.containerPhrasing(e,{...i.current(),before:s,after:`~`}),s+=i.move(a),o(),s}function sv(e){return e.length}function cv(e,t){let n=t||{},r=(n.align||[]).concat(),i=n.stringLength||sv,a=[],o=[],s=[],c=[],l=0,u=-1;for(;++u<e.length;){let t=[],r=[],a=-1;for(e[u].length>l&&(l=e[u].length);++a<e[u].length;){let o=lv(e[u][a]);if(n.alignDelimiters!==!1){let e=i(o);r[a]=e,(c[a]===void 0||e>c[a])&&(c[a]=e)}t.push(o)}o[u]=t,s[u]=r}let d=-1;if(typeof r==`object`&&`length`in r)for(;++d<l;)a[d]=uv(r[d]);else{let e=uv(r);for(;++d<l;)a[d]=e}d=-1;let f=[],p=[];for(;++d<l;){let e=a[d],t=``,r=``;e===99?(t=`:`,r=`:`):e===108?t=`:`:e===114&&(r=`:`);let i=n.alignDelimiters===!1?1:Math.max(1,c[d]-t.length-r.length),o=t+`-`.repeat(i)+r;n.alignDelimiters!==!1&&((i=t.length+i+r.length)>c[d]&&(c[d]=i),p[d]=i),f[d]=o}o.splice(1,0,f),s.splice(1,0,p),u=-1;let m=[];for(;++u<o.length;){let e=o[u],t=s[u],r=n.fillRows===!1?Math.max(1,o[u===1?0:u].length):l;d=-1;let i=[];for(;++d<r;){let o=e[d]||``,s=``,l=``;if(n.alignDelimiters!==!1){let e=c[d]-(t[d]||0),n=a[d];if(n===114)s=` `.repeat(e);else if(n===99){let t=e/2;e%2?(s=` `.repeat(t+.5),l=` `.repeat(t-.5)):(s=` `.repeat(t),l=s)}else l=` `.repeat(e)}n.delimiterStart!==!1&&!d&&i.push(`|`),n.padding===!1||n.alignDelimiters===!1&&o===``||n.delimiterStart===!1&&!d||i.push(` `),n.alignDelimiters!==!1&&i.push(s),i.push(o),n.alignDelimiters!==!1&&i.push(l),n.padding!==!1&&i.push(` `),(n.delimiterEnd!==!1||d!==r-1)&&i.push(`|`)}m.push(n.delimiterEnd===!1?i.join(``).replace(/ +$/,``):i.join(``))}return m.join(`
`)}function lv(e){return e==null?``:String(e)}function uv(e){let t=typeof e==`string`?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}var dv=Sg([`break`,`delete`,`emphasis`,`footnote`,`footnoteReference`,`image`,`imageReference`,`inlineCode`,`inlineMath`,`link`,`linkReference`,`mdxJsxTextElement`,`mdxTextExpression`,`strong`,`text`,`textDirective`]);function fv(e,t,n){return`>`+(n?``:` `)+e}function pv(e,t){return mv(e,t.inConstruct,!0)&&!mv(e,t.notInConstruct,!1)}function mv(e,t,n){if(typeof t==`string`&&(t=[t]),!t||t.length===0)return n;let r=-1;for(;++r<t.length;)if(e.includes(t[r]))return!0;return!1}function hv(e,t,n,r){let i=-1;for(;++i<n.unsafe.length;){let e=n.unsafe[i];if(e.character===`
`&&!e.before&&!e.after&&pv(n.stack,e))return/[\t ]/.test(r.before)?``:` `}return`\\
`}function gv(e,t){let n=String(e),r=n.indexOf(t),i=r,a=0,o=0;if(typeof t!=`string`)throw TypeError(`Expected substring`);for(;r!==-1;)r===i?++a>o&&(o=a):a=1,i=r+t.length,r=n.indexOf(t,i);return o}function _v(e){let t=e.options.fence||"`";if(t!=="`"&&t!==`~`)throw Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function vv(e,t,n){return(n?``:`    `)+e}function yv(e){let t=e.options.quote||`"`;if(t!==`"`&&t!==`'`)throw Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function bv(e){let t=e.options.emphasis||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}function xv(e){let t=e.codePointAt(0);return t===void 0?``:String.fromCodePoint(t)}function Sv(e){let t=e.codePointAt(e.length-2);return t!==void 0&&t>65535?e.slice(-2):e.slice(-1)}function Cv(e){return`&#x`+e.toString(16).toUpperCase()+`;`}function wv(e,t,n){let r=tp(e),i=tp(t);return r===void 0?i===void 0?n===`_`?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!0}:r===1?i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!0}:{inside:!1,outside:!1}:i===void 0?{inside:!1,outside:!1}:i===1?{inside:!0,outside:!1}:{inside:!1,outside:!1}}function Tv(e){let t=0,n=e.charCodeAt(t);for(;n===9||n===32;)n=e.charCodeAt(++t);if(n!==60)return;if((n=e.charCodeAt(++t))===33)return(n=e.charCodeAt(++t))===45?2:n===91?5:df(n)?4:void 0;if(n===63)return 3;let r=n===47;if(r&&(n=e.charCodeAt(++t)),!df(n))return;let i=t;for(;n===45||ff(n);)n=e.charCodeAt(++t);let a=e.slice(i,t).toLowerCase();return!r&&n!==47&&tm.includes(a)?1:em.includes(a)?6:7}var Ev=new Map([[`*`,!1],[`_`,!0]]);function ey(e,t,n){let r=new Set;for(let i of e){let e=n.get(i);if(e&&i.attention&&t.some(e=>e.attention===i.attention))for(let t of e.tokens)r.add(t.attention)}let i=[];for(let t of e)t.attention&&r.delete(t.attention)&&i.push(t.attention);return i.reverse(),i}function ty(e,t,n){let r=[],i=new Map,a=new Map,o=0;for(;o<e.length;){if(!e[o].attention){o++;continue}let s=e[o].value.charAt(0),c=Ev.get(s),l=o+1;for(;l<e.length&&e[l].attention&&e[l].value.charAt(0)===s;)l++;let u=o?e[o-1].value:t,d=tp(u.charCodeAt(u.length-1)),f=tp((l<e.length?e[l].value:n).charCodeAt(0)),p=!f||f===2&&!!d,m=!d||d===2&&!!f,h={tokens:e.slice(o,l),markers:[],start:0,end:0,open:c?p&&(!!d||!m):p,close:c?m&&(!!f||!p):m,split:c!==void 0};for(let e of h.tokens){i.set(e,[...h.tokens]),a.set(e,h);let t=e.value.length;for(;t--;)h.markers.push(e)}h.end=h.markers.length,r.push(h),o=l}for(iy(r,i),o=-1;++o<e.length;){let t=i.get(e[o]);if(t)return{attention:ey(e,t,a),index:o}}}function ny(e,t){let n=e[t?0:e.length-1];if(!n||n.attention)return;let r=t?xv(n.value):Sv(n.value),i=Cv(r.codePointAt(0));if(t)n.value=i+n.value.slice(r.length);else{let e=n.value.slice(0,n.value.length-r.length),t=0;for(;e.charCodeAt(e.length-1-t)===92;)t++;t%2&&(e+=`\\`),n.value=e+i}}function ry(e,t,n,r,i){for(let a of n.attention){let o=t.get(a)||a.sequences[0];for(let s of a.sequences){if(s===o)continue;let c=new Map(t);c.set(a,s);let l=uy(e,c,r,i),u=ty(l,r,i);if(!u||u.index>n.index)return{chosen:c,mistake:u,tokens:l}}}}function iy(e,t){let n=new Map;for(let r of e){let e=r.tokens[0].value.charAt(0),i=n.get(e);i||(i=[],n.set(e,i));let a=r.close?i.length:0;for(;a--&&r.start<r.end;){let e=i[a],n=e.end-e.start,o=r.end-r.start;if(r.split?(e.close||r.open)&&o%3&&!((n+o)%3):n!==e.markers.length||n!==o)continue;let s=r.split?n>1&&o>1?2:1:o,c=e.markers.slice(e.end-s,e.end),l=r.markers.slice(r.start,r.start+s),u=c[0],d=l[0];if(u===c[s-1]&&u.value.length===s&&d===l[s-1]&&d.value.length===s&&u.attention===d.attention)t.delete(u),t.delete(d);else{let e=[...new Set([...c,...l])];for(let n of e){let r=t.get(n);r&&r.push(...e)}}e.end-=s,r.start+=s,e.start===e.end&&i.splice(a,1),a=i.length}r.open&&r.start<r.end&&i.push(r)}}function ay(e,t,n){if(t.length===0)throw Error("Cannot serialize `"+e+"` as attention without markers, expected one or more markers");if(n.length===0)throw Error("Cannot serialize `"+e+"` as attention without sizes, expected one or more sizes");for(let t of n)if(!Number.isSafeInteger(t)||t<1)throw Error("Cannot serialize `"+e+"` as attention with `"+t+"` as size, expected positive integer");let r=[];for(let i of t){if(i.length!==1)throw Error("Cannot serialize `"+e+"` as attention with `"+i+"` as marker, expected a single ascii character");if(!_f(i.charCodeAt(0)))throw Error("Cannot serialize `"+e+"` as attention with `"+i+"` as marker, expected ascii punctuation");for(let e of n)r.push(i.repeat(e))}return r}function oy(e,t,n){let r=t.indexStack,i=e.children||[],a=[],o=-1,s=n.before;r.push(-1);let c=t.createTracker(n);for(;++o<i.length;){let l=i[o],u;if(r[r.length-1]=o,o+1<i.length){let n=t.handle.handlers[i[o+1].type];n&&n.peek&&(n=n.peek),u=n?xv(n(i[o+1],e,t,{before:``,after:``,...c.current()})):``}else u=n.after;let d=a[a.length-1];typeof d==`string`&&(s===`\r`||s===`
`)&&l.type===`html`&&Tv(l.value)!==7&&(a[a.length-1]=d.replace(/(\r?\n|\r)$/,` `),s=` `,(c=t.createTracker(n)).move(dy(a,n.before,n.after)));let f=t.handle.handlers[l.type];if(f&&f.attention){let e=sy(l,f.attention,t,c);if(!e)continue;a.push(e),s=Sv(e.sequences[0])}else{let n=t.handle(l,e,t,{...c.current(),after:u,before:s});if(!n)continue;c.move(n),a.push(n),s=Sv(n)}}return r.pop(),a}function sy(e,t,n,r){let{construct:i,markers:a,sizes:o}=t(e,n),s=ay(e.type,a,o),c=s[0],l=n.enter(i),u=n.createTracker(r.current());u.move(c);let d=oy(e,n,{...u.current(),before:c,after:c});if(l(),d.length!==0)return r.move(c),r.move(dy(d,c,c)),r.move(c),{children:d,sequences:s}}function cy(e,t,n,r){let i=uy(e,t,n,r),a=ty(i,n,r);for(;a;){let o=ry(e,t,a,n,r);if(!o)return;t=o.chosen,i=o.tokens,a=o.mistake}return i}function ly(e,t,n,r){let i=n,a=-1;for(;++a<e.length;){let o=e[a];if(typeof o==`string`){i=``;continue}let s=a===e.length-1?r:``,c=o.sequences.find(function(t){let r=t.charAt(0);return r!==i.charAt(0)&&r!==s.charAt(0)||e.length===1&&Ev.has(r)&&t.length>n.length})||o.sequences[0];c!==o.sequences[0]&&t.set(o,c),ly(o.children,t,c,c),i=c}}function uy(e,t,n,r){let i=[],a,o=Sv(n),s=-1;for(;++s<e.length;){let n=e[s];if(typeof n==`string`){let e={value:n,attention:void 0};a&&a===xv(n)&&ny([e],!0),a=void 0,i.push(e),e.value&&(o=Sv(e.value));continue}let c=t.get(n)||n.sequences[0],l=c.charAt(0),u=e[s+1],d=o,f=xv(u===void 0?r:typeof u==`string`?u:t.get(u)||u.sequences[0]),p=uy(n.children,t,c,c),m=p.length;for(;m&&p[m-1].value===`\\
`;)m--;let h=p.splice(m);if(h.length>0&&(f=`\\`),p.length===0){i.push(...h),o=`
`;continue}let g=p[0].value,_=wv(d.charCodeAt(d.length-1),g.charCodeAt(0),l);_.inside&&ny(p,!0);let v=Sv(p[p.length-1].value),y=wv(f.charCodeAt(0),v.charCodeAt(v.length-1),l);y.inside&&ny(p,!1),_.outside&&d!==`
`&&d!==`\r`&&ny(i,!1),y.outside&&(a=f),i.push({value:c,attention:n},...p,{value:c,attention:n},...h),o=h.length>0?`
`:c.charAt(c.length-1)}return i}function dy(e,t,n){let r=new Map;ly(e,r,t,n);let i=(r.size>0?cy(e,r,t,n):void 0)||cy(e,new Map,t,n)||uy(e,new Map,t,n),a=``;for(let e of i)a+=e.value;return a}fy.attention=py,fy.peek=function(e,t,n){return n.options.emphasis||`*`};function fy(e,t,n,r){let i=n.enter(`phrasing`),a=sy(e,py,n,n.createTracker(r)),o=a?dy([a],r.before,r.after):``;return i(),o}function py(e,t){return{construct:`emphasis`,markers:bv(t)===`*`?[`*`,`_`]:[`_`,`*`],sizes:[1]}}function my(e,t){let n=!1;return i_(e,function(e){if(`value`in e&&/\r?\n|\r/.test(e.value)||e.type===`break`)return n=!0,!1}),!!((!e.depth||e.depth<3)&&wd(e)&&(t.options.setext||n))}hy.peek=function(){return`<`};function hy(e){return e.value||``}gy.peek=function(){return`!`};function gy(e,t,n,r){let i=yv(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`image`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`![`);return l+=c.move(n.safe(e.alt,{before:l,after:`]`,...c.current()})),l+=c.move(`](`),s(),!e.url&&e.title||/^<|[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`)`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),l+=c.move(`)`),o(),l}_y.peek=function(){return`!`};function _y(e,t,n,r){let i=e.referenceType,a=n.enter(`imageReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`![`),l=n.safe(e.alt,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=u.filter(function(e){return e!==`phrasing`}),o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}vy.peek=function(){return"`"};function vy(e,t,n){let r=e.value||``,i="`",a=-1;for(;RegExp("(^|[^`])"+i+"([^`]|$)").test(r);)i+="`";for(/[^\n\r ]/.test(r)&&(/^[\n\r ]/.test(r)&&/[\n\r ]$/.test(r)||/^`|`$/.test(r))&&(r=` `+r+` `);++a<n.unsafe.length;){let e=n.unsafe[a],t=n.compilePattern(e),i;if(e.atBreak)for(;i=t.exec(r);){let e=i.index;r.charCodeAt(e)===10&&r.charCodeAt(e-1)===13&&e--,r=r.slice(0,e)+` `+r.slice(i.index+1)}}return i+r+i}function yy(e,t){let n=wd(e);return!(t.options.resourceLink||!e.url||e.title||!e.children||e.children.length!==1||e.children[0].type!==`text`||n!==e.url&&`mailto:`+n!==e.url||!/^[a-z][+\-.a-z]+:/i.test(e.url)||/[\0- <>\u007F]/.test(e.url))}by.peek=function(e,t,n){return yy(e,n)?`<`:`[`};function by(e,t,n,r){let i=yv(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.createTracker(r);if(yy(e,n)){let t=n.stack;n.stack=t.filter(function(e){return e!==`phrasing`});let r=n.enter(`autolink`),i=o.move(`<`);return i+=o.move(n.containerPhrasing(e,{before:i,after:`>`,...o.current()})),i+=o.move(`>`),r(),n.stack=t,i}let s=n.enter(`link`),c=n.enter(`label`),l=o.move(`[`),u=n.containerPhrasing(e,{before:l,after:`](`,...o.current()});l+=o.move(u),c(),l+=o.move(`](`);let d=/^<|[\0- \u007F]/.test(e.url),f=r.before.charAt(r.before.length-1),p=e.title||void 0;if(!p&&!d&&(f===`
`||f===`\r`)){let e=0;for(;e<u.length&&u.charCodeAt(e)!==93;)e+=u.charCodeAt(e)===92?2:1;u.charCodeAt(e+1)===58&&(p=``)}return!e.url&&typeof p==`string`||d?(c=n.enter(`destinationLiteral`),l+=o.move(`<`),l+=o.move(n.safe(e.url,{before:l,after:`>`,...o.current()})),l+=o.move(`>`)):(c=n.enter(`destinationRaw`),l+=o.move(n.safe(e.url,{before:l,after:typeof p==`string`?` `:`)`,...o.current()}))),c(),typeof p==`string`&&(c=n.enter(`title${a}`),l+=o.move(` `+i),l+=o.move(n.safe(p,{before:l,after:i,...o.current()})),l+=o.move(i),c()),l+=o.move(`)`),s(),l}xy.peek=function(){return`[`};function xy(e,t,n,r){let i=e.referenceType,a=n.enter(`linkReference`),o=n.enter(`label`),s=n.createTracker(r),c=s.move(`[`),l=n.containerPhrasing(e,{before:c,after:`]`,...s.current()});c+=s.move(l+`][`),o();let u=n.stack;n.stack=u.filter(function(e){return e!==`phrasing`}),o=n.enter(`reference`);let d=n.safe(n.associationId(e),{before:c,after:`]`,...s.current()});return o(),n.stack=u,a(),i===`full`||!l||l!==d?c+=s.move(d+`]`):i===`shortcut`?c=c.slice(0,-1):c+=s.move(`]`),c}function Sy(e){let t=e.options.bullet||`*`;if(t!==`*`&&t!==`+`&&t!==`-`)throw Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function Cy(e){let t=Sy(e),n=e.options.bulletOther;if(!n)return t===`*`?`-`:`*`;if(n!==`*`&&n!==`+`&&n!==`-`)throw Error("Cannot serialize items with `"+n+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(n===t)throw Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+n+"`) to be different");return n}function K(e){let t=e.options.bulletOrdered||`.`;if(t!==`.`&&t!==`)`)throw Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function q(e){let t=e.options.rule||`*`;if(t!==`*`&&t!==`-`&&t!==`_`)throw Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function J(e){let t=e.options.listItemIndent||`one`;if(t!==`tab`&&t!==`one`&&t!==`mixed`)throw Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function Y(e){let t=e.options.strong||`*`;if(t!==`*`&&t!==`_`)throw Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}X.attention=wy,X.peek=function(e,t,n){return n.options.strong||`*`};function X(e,t,n,r){let i=n.enter(`phrasing`),a=sy(e,wy,n,n.createTracker(r)),o=a?dy([a],r.before,r.after):``;return i(),o}function wy(e,t){return{construct:`strong`,markers:Y(t)===`*`?[`*`,`_`]:[`_`,`*`],sizes:[2]}}function Ty(e){let t=e.options.ruleRepetition||3;if(t<3)throw Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}var Ey={blockquote:function(e,t,n,r){let i=n.enter(`blockquote`),a=n.createTracker(r);a.move(`> `),a.shift(2);let o=n.indentLines(n.containerFlow(e,a.current()),fv);return i(),o},break:hv,code:function(e,t,n,r){let i=_v(n),a=e.value||``;if(function(e,t){return!(t.options.fences!==!1||!e.value||e.lang||!/[^\n\r ]/.test(e.value)||/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value))}(e,n)){let e=n.enter(`codeIndented`),t=n.indentLines(a,vv);return e(),t}let o=n.createTracker(r),s=i.repeat(Math.max(gv(a,i)+1,3)),c=n.enter(`codeFenced`),l=i==="`"?`GraveAccent`:`Tilde`,u=o.move(s);if(e.lang){let t=n.enter(`codeFencedLang${l}`);u+=o.move(n.safe(e.lang,{before:u,after:` `,encode:["`"],...o.current()})),t()}if(e.lang&&e.meta){let t=n.enter(`codeFencedMeta${l}`);u+=o.move(` `),u+=o.move(n.safe(e.meta,{before:u,after:`
`,encode:["`"],...o.current()})),t()}return u+=o.move(`
`),a&&(u+=o.move(a+`
`)),u+=o.move(s),c(),u},definition:function(e,t,n,r){let i=yv(n),a=i===`"`?`Quote`:`Apostrophe`,o=n.enter(`definition`),s=n.enter(`label`),c=n.createTracker(r),l=c.move(`[`);return l+=c.move(n.safe(n.associationId(e),{before:l,after:`]`,...c.current()})),l+=c.move(`]: `),s(),!e.url||/^<|[\0- \u007F]/.test(e.url)?(s=n.enter(`destinationLiteral`),l+=c.move(`<`),l+=c.move(n.safe(e.url,{before:l,after:`>`,...c.current()})),l+=c.move(`>`)):(s=n.enter(`destinationRaw`),l+=c.move(n.safe(e.url,{before:l,after:e.title?` `:`
`,...c.current()}))),s(),e.title&&(s=n.enter(`title${a}`),l+=c.move(` `+i),l+=c.move(n.safe(e.title,{before:l,after:i,...c.current()})),l+=c.move(i),s()),o(),l},emphasis:fy,hardBreak:hv,heading:function(e,t,n,r){let i=Math.max(Math.min(6,e.depth||1),1),a=n.createTracker(r);if(my(e,n)){let t=n.enter(`headingSetext`),r=n.enter(`phrasing`),o=n.containerPhrasing(e,{...a.current(),before:`
`,after:`
`});return r(),t(),o+`
`+(i===1?`=`:`-`).repeat(o.length-(Math.max(o.lastIndexOf(`\r`),o.lastIndexOf(`
`))+1))}let o=`#`.repeat(i),s=n.enter(`headingAtx`),c=n.enter(`phrasing`);a.move(o+` `);let l=n.containerPhrasing(e,{before:`# `,after:`
`,...a.current()}),u=l.charCodeAt(0);return(u===9||u===32)&&(l=Cv(u)+l.slice(1)),l=l?o+` `+l:o,n.options.closeAtx&&(l+=` `+o),c(),s(),l},html:hy,image:gy,imageReference:_y,inlineCode:vy,link:by,linkReference:xy,list:function(e,t,n,r){let i=n.enter(`list`),a=n.bulletCurrent,o=e.ordered?K(n):Sy(n),s=e.ordered?o===`.`?`)`:`.`:Cy(n),c=t&&n.bulletLastUsed?o===n.bulletLastUsed:!1;if(!e.ordered){let t=e.children?e.children[0]:void 0;if(o!==`*`&&o!==`-`||!t||t.children&&t.children[0]||n.stack[n.stack.length-1]!==`list`||n.stack[n.stack.length-2]!==`listItem`||n.stack[n.stack.length-3]!==`list`||n.stack[n.stack.length-4]!==`listItem`||n.indexStack[n.indexStack.length-1]!==0||n.indexStack[n.indexStack.length-2]!==0||n.indexStack[n.indexStack.length-3]!==0||(c=!0),q(n)===o&&t){let t=-1;for(;++t<e.children.length;){let n=e.children[t];if(n&&n.type===`listItem`&&n.children&&n.children[0]&&n.children[0].type===`thematicBreak`){c=!0;break}}}}c&&(o=s),n.bulletCurrent=o;let l=n.containerFlow(e,r);return n.bulletLastUsed=o,n.bulletCurrent=a,i(),l},listItem:function(e,t,n,r){let i=J(n),a=n.bulletCurrent||Sy(n);t&&t.type===`list`&&t.ordered&&(a=(typeof t.start==`number`&&t.start>-1?t.start:1)+(n.options.incrementListMarker===!1?0:t.children.indexOf(e))+a);let o=a.length+1;(i===`tab`||i===`mixed`&&(t&&t.type===`list`&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let s=n.createTracker(r);s.move(a+` `.repeat(o-a.length)),s.shift(o);let c=n.enter(`listItem`),l=n.indentLines(n.containerFlow(e,s.current()),function(e,t,n){return t?(n?``:` `.repeat(o))+e:(n?a:a+` `.repeat(o-a.length))+e});return c(),l},paragraph:function(e,t,n,r){let i=n.enter(`paragraph`),a=n.enter(`phrasing`),o=n.containerPhrasing(e,r);return a(),i(),o},root:function(e,t,n,r){if(!e.children.some(function(e){return dv(e)}))return n.containerFlow(e,r);let i=n.enter(`phrasing`),a=n.containerPhrasing(e,r);return i(),a},strong:X,text:function(e,t,n,r){let i=t?t.children:[],a=n.indexStack[n.indexStack.length-1];return n.safe(e.value,{...r,afterNode:i[a+1],beforeNode:i[a-1]})},thematicBreak:function(e,t,n){let r=(q(n)+(n.options.ruleSpaces?` `:``)).repeat(Ty(n));return n.options.ruleSpaces?r.slice(0,-1):r}};function e2(e){let t=e._align;this.enter({type:`table`,align:t.map(function(e){return e===`none`?null:e}),children:[],position:void 0},e),this.data.inTable=!0}function t2(e){this.exit(e),this.data.inTable=void 0}function n2(e){this.enter({type:`tableRow`,children:[],position:void 0},e)}function r2(e){this.exit(e)}function i2(e){this.enter({type:`tableCell`,children:[],position:void 0},e)}function a2(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,o2));let n=this.stack[this.stack.length-1];n.type,n.value=t,this.exit(e)}function o2(e,t){return t===`|`?t:e}function s2(e){let{tableCellPadding:t,tablePipeAlign:n,stringLength:r}=e||{},i=t?` `:`|`;return{handlers:{inlineCode:function(e,t,n){let r=Ey.inlineCode(e,t,n);if(!n.stack.includes(`tableCell`))return r;let i=[],a=0,o=r.indexOf(`|`);for(;o!==-1;){let e=o;for(;e>a&&r.charCodeAt(e-1)===92;)e--;i.push(r.slice(a,o)),(o-e)%2==0&&i.push(`\\`),a=o,o=r.indexOf(`|`,o+1)}return i.push(r.slice(a)),i.join(``)},table:function(e,t,n,r){let i=s(e,n,r),a=i[0];if(a){let t=e.align?e.align.length:0,n=-1;if(!t)for(;++n<i.length;)i[n].length>t&&(t=i[n].length);for(;a.length<t;)a.push(``)}return o(i,e.align)},tableCell:a,tableRow:function(e,t,n,r){let i=o([c(e,n,r)]);return i.slice(0,i.indexOf(`
`))}},join:[c2],unsafe:[{character:`\r`,inConstruct:`tableCell`},{character:`
`,inConstruct:`tableCell`},{atBreak:!0,character:`|`,after:`[	 :-]`},{character:`|`,inConstruct:`tableCell`},{atBreak:!0,character:`:`,after:`-`},{atBreak:!0,character:`-`,after:`[:|-]`}]};function a(e,t,n,r){let a=n.enter(`tableCell`),o=n.enter(`phrasing`),s=n.containerPhrasing(e,{...r,before:i,after:i});return o(),a(),s}function o(e,i){return cv(e,{align:i,alignDelimiters:n,fillRows:!1,padding:t,stringLength:r})}function s(e,t,n){let{children:r}=e,i=-1,a=[],o=t.enter(`table`);for(;++i<r.length;)a[i]=c(r[i],t,n);return o(),a}function c(e,t,n){let{children:r}=e,i=-1,o=[],s=t.enter(`tableRow`);for(;++i<r.length;)o[i]=a(r[i],e,t,n);return s(),o}}function c2(e,t,n,r){if(e.type===`table`&&n.type===`listItem`&&n.spread===!1&&(t.type===`definition`||t.type===`heading`&&l2(t,r)||t.type===`paragraph`||t.type===`table`))return 1}function l2(e,t){let n=!1;return i_(e,function(e){if(e.type===`break`||`value`in e&&/\r?\n|\r/.test(e.value))return n=!0,!1}),!!((!e.depth||e.depth<3)&&wd(e)&&(t.options.setext||n))}function u2(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type===`taskListCheckValueChecked`}function d2(e){let t=this.stack[this.stack.length-2];if(t&&t.type===`listItem`&&typeof t.checked==`boolean`){let e=this.stack[this.stack.length-1];e.type;let n=e.children[0];if(n&&n.type===`text`){let r=t.children,i=-1,a;for(;++i<r.length;){let e=r[i];if(e.type===`paragraph`){a=e;break}}a===e&&(n.value=n.value.slice(1),n.value.length===0?e.children.shift():e.position&&n.position&&typeof n.position.start.offset==`number`&&(n.position.start.column++,n.position.start.offset++,e.position.start={...n.position.start}))}}this.exit(e)}function f2(e,t,n,r){if(!t||t.type!==`listItem`||m2(t)!==e)return Ey.paragraph(e,t,n,r);let i=`[`+(t.checked?`x`:` `)+`] `,a=n.createTracker(r);return a.move(i),i+Ey.paragraph(e.children.length>0?e:{type:`paragraph`,children:[{type:`text`,value:` `}]},t,n,{...r,...a.current()})}function p2(e,t,n){if(e.type!==`definition`||n.type!==`listItem`)return;let r=m2(n);if(r&&n.children.indexOf(e)<n.children.indexOf(r))return 0}function m2(e){if(typeof e.checked==`boolean`)for(let t of e.children){if(t.type===`paragraph`)return t;if(t.type!==`definition`)return}}function h2(){return[{transforms:[f0],enter:{literalAutolink:o0,literalAutolinkEmail:s0,literalAutolinkHttp:s0,literalAutolinkWww:s0},exit:{literalAutolink:d0,literalAutolinkEmail:u0,literalAutolinkHttp:c0,literalAutolinkWww:l0}},{enter:{gfmFootnoteCallString:y0,gfmFootnoteCall:b0,gfmFootnoteDefinitionLabelString:x0,gfmFootnoteDefinition:S0},exit:{gfmFootnoteCallString:C0,gfmFootnoteCall:w0,gfmFootnoteDefinitionLabelString:T0,gfmFootnoteDefinition:E0}},{canContainEols:[`delete`],enter:{strikethrough:iv},exit:{strikethrough:av}},{enter:{table:e2,tableData:i2,tableHeader:i2,tableRow:n2},exit:{codeText:a2,table:t2,tableData:r2,tableHeader:r2,tableRow:r2}},{exit:{taskListCheckValueChecked:u2,taskListCheckValueUnchecked:u2,paragraph:d2}}]}function g2(e){return{extensions:[{unsafe:[{character:`@`,before:`[+\\-.\\w]`,after:`[\\-.\\w]`,inConstruct:i0,notInConstruct:a0},{character:`.`,before:`[Ww]{3}`,inConstruct:i0,notInConstruct:a0},{character:`:`,before:`[PSps]`,after:`\\/`,inConstruct:i0,notInConstruct:a0}]},tv(e),{handlers:{delete:ov},unsafe:[{character:`~`,inConstruct:`phrasing`,notInConstruct:rv}]},s2(e),{handlers:{paragraph:f2},join:[p2]}]}}for(var _2={tokenize:function(e,t,n){let r=0;return i;function i(t){return(t===87||t===119)&&r<3?(r++,e.consume(t),i):t===46&&r===3?(e.consume(t),a):n(t)}function a(e){return e===null?n(e):t(e)}},partial:!0},v2={tokenize:function(e,t,n){let r,i,a;return o;function o(t){return t===46||t===95?e.check(b2,c,s)(t):t===null||z(t)||yf(t)||t!==45&&vf(t)?c(t):(a=!0,e.consume(t),o)}function s(t){return t===95?r=!0:(i=r,r=void 0),e.consume(t),o}function c(e){return i||r||!a?n(e):t(e)}},partial:!0},y2={tokenize:function(e,t){let n=0,r=0;return i;function i(o){return o===40?(n++,e.consume(o),i):o===41&&r<n?a(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(b2,t,a)(o):o===null||z(o)||yf(o)?t(o):(e.consume(o),i)}function a(t){return t===41&&r++,e.consume(t),i}},partial:!0},b2={tokenize:function(e,t,n){return r;function r(o){return o===33||o===34||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===63||o===95||o===126?(e.consume(o),r):o===38?(e.consume(o),a):o===93?(e.consume(o),i):o===60||o===null||z(o)||yf(o)?t(o):n(o)}function i(e){return e===null||e===40||e===91||z(e)||yf(e)?t(e):r(e)}function a(e){return df(e)?o(e):n(e)}function o(t){return t===59?(e.consume(t),r):df(t)?(e.consume(t),o):n(t)}},partial:!0},x2={tokenize:function(e,t,n){return function(t){return e.consume(t),r};function r(e){return ff(e)?n(e):t(e)}},partial:!0},S2={name:`wwwAutolink`,tokenize:function(e,t,n){let r=this;return function(t){return t!==87&&t!==119||!e4.call(r,r.previous)||i4(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkWww`),e.check(_2,e.attempt(v2,e.attempt(y2,i),n),n)(t))};function i(n){return e.exit(`literalAutolinkWww`),e.exit(`literalAutolink`),t(n)}},previous:e4},C2={name:`protocolAutolink`,tokenize:function(e,t,n){let r=this,i=``,a=!1;return function(t){return(t===72||t===104)&&t4.call(r,r.previous)&&!i4(r.events)?(e.enter(`literalAutolink`),e.enter(`literalAutolinkHttp`),i+=String.fromCodePoint(t),e.consume(t),o):n(t)};function o(t){if(df(t)&&i.length<5)return i+=String.fromCodePoint(t),e.consume(t),o;if(t===58){let n=i.toLowerCase();if(n===`http`||n===`https`)return e.consume(t),s}return n(t)}function s(t){return t===47?(e.consume(t),a?c:(a=!0,s)):n(t)}function c(t){return t===null||mf(t)||z(t)||yf(t)||vf(t)?n(t):e.attempt(v2,e.attempt(y2,l),n)(t)}function l(n){return e.exit(`literalAutolinkHttp`),e.exit(`literalAutolink`),t(n)}},previous:t4},w2={name:`emailAutolink`,tokenize:function(e,t,n){let r=this,i,a;return function(t){return!r4(t)||!n4.call(r,r.previous)||i4(r.events)?n(t):(e.enter(`literalAutolink`),e.enter(`literalAutolinkEmail`),o(t))};function o(t){return r4(t)?(e.consume(t),o):t===64?(e.consume(t),s):n(t)}function s(t){return t===46?e.check(x2,l,c)(t):t===45||t===95||ff(t)?(a=!0,e.consume(t),s):l(t)}function c(t){return e.consume(t),i=!0,s}function l(o){return a&&i&&df(r.previous)?(e.exit(`literalAutolinkEmail`),e.exit(`literalAutolink`),t(o)):n(o)}},previous:n4},T2={},E2=48;E2<123;)T2[E2]=w2,++E2===58?E2=65:E2===91&&(E2=97);T2[43]=w2,T2[45]=w2,T2[46]=w2,T2[95]=w2,T2[72]=[w2,C2],T2[104]=[w2,C2],T2[87]=[w2,S2],T2[119]=[w2,S2];function e4(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||z(e)}function t4(e){return!df(e)}function n4(e){return!(e===47||r4(e))}function r4(e){return e===43||e===45||e===46||e===95||ff(e)}function i4(e){let t=e.length,n=!1;for(;t--;){let r=e[t][1];if((r.type===`labelLink`||r.type===`labelImage`)&&!r._balanced){n=!0;break}if(r._gfmAutolinkLiteralWalkedInto){n=!1;break}}return e.length>0&&!n&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),n}var a4={tokenize:function(e,t,n){let r=this;return V(e,function(e){let i=r.events[r.events.length-1];return i&&i[1].type===`gfmFootnoteDefinitionIndent`&&i[2].sliceSerialize(i[1],!0).length===4?t(e):n(e)},`gfmFootnoteDefinitionIndent`,5)},partial:!0};function o4(e,t,n){let r=this,i=r.events.length,a=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),o;for(;i--;){let e=r.events[i][1];if(e.type===`labelImage`){o=e;break}if(e.type===`gfmFootnoteCall`||e.type===`labelLink`||e.type===`label`||e.type===`image`||e.type===`link`)break}return function(i){if(!o||!o._balanced)return n(i);let s=uf(r.sliceSerialize({start:o.end,end:r.now()}));return s.codePointAt(0)!==94||!a.includes(s.slice(1))?n(i):(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(i),e.exit(`gfmFootnoteCallLabelMarker`),t(i))}}function s4(e,t){let n=e.length;for(;n--;)if(e[n][1].type===`labelImage`&&e[n][0]===`enter`){e[n][1];break}e[n+1][1].type=`data`,e[n+3][1].type=`gfmFootnoteCallLabelMarker`;let r={type:`gfmFootnoteCall`,start:Object.assign({},e[n+3][1].start),end:Object.assign({},e[e.length-1][1].end)},i={type:`gfmFootnoteCallMarker`,start:Object.assign({},e[n+3][1].end),end:Object.assign({},e[n+3][1].end)};i.end.column++,i.end.offset++,i.end._bufferIndex++;let a={type:`gfmFootnoteCallString`,start:Object.assign({},i.end),end:Object.assign({},e[e.length-1][1].start)},o={type:`chunkString`,contentType:`string`,start:Object.assign({},a.start),end:Object.assign({},a.end)},s=[e[n+1],e[n+2],[`enter`,r,t],e[n+3],e[n+4],[`enter`,i,t],[`exit`,i,t],[`enter`,a,t],[`enter`,o,t],[`exit`,o,t],[`exit`,a,t],e[e.length-2],e[e.length-1],[`exit`,r,t]];return e.splice(n,e.length-n+1,...s),e}function c4(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a=0,o;return function(t){return e.enter(`gfmFootnoteCall`),e.enter(`gfmFootnoteCallLabelMarker`),e.consume(t),e.exit(`gfmFootnoteCallLabelMarker`),s};function s(t){return t===94?(e.enter(`gfmFootnoteCallMarker`),e.consume(t),e.exit(`gfmFootnoteCallMarker`),e.enter(`gfmFootnoteCallString`),e.enter(`chunkString`).contentType=`string`,c):n(t)}function c(s){if(a>999||s===93&&!o||s===null||s===91||z(s))return n(s);if(s===93){e.exit(`chunkString`);let a=e.exit(`gfmFootnoteCallString`);return i.includes(uf(r.sliceSerialize(a)))?(e.enter(`gfmFootnoteCallLabelMarker`),e.consume(s),e.exit(`gfmFootnoteCallLabelMarker`),e.exit(`gfmFootnoteCall`),t):n(s)}return z(s)||(o=!0),a++,e.consume(s),s===92?l:c}function l(t){return t===91||t===92||t===93?(e.consume(t),a++,c):c(t)}}function l4(e,t,n){let r=this,i=r.parser.gfmFootnotes||(r.parser.gfmFootnotes=[]),a,o=0,s;return function(t){return e.enter(`gfmFootnoteDefinition`)._container=!0,e.enter(`gfmFootnoteDefinitionLabel`),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),c};function c(t){return t===94?(e.enter(`gfmFootnoteDefinitionMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionMarker`),e.enter(`gfmFootnoteDefinitionLabelString`),e.enter(`chunkString`).contentType=`string`,l):n(t)}function l(t){if(o>999||t===93&&!s||t===null||t===91||z(t))return n(t);if(t===93){e.exit(`chunkString`);let n=e.exit(`gfmFootnoteDefinitionLabelString`);return a=uf(r.sliceSerialize(n)),e.enter(`gfmFootnoteDefinitionLabelMarker`),e.consume(t),e.exit(`gfmFootnoteDefinitionLabelMarker`),e.exit(`gfmFootnoteDefinitionLabel`),d}return z(t)||(s=!0),o++,e.consume(t),t===92?u:l}function u(t){return t===91||t===92||t===93?(e.consume(t),o++,l):l(t)}function d(t){return t===58?(e.enter(`definitionMarker`),e.consume(t),e.exit(`definitionMarker`),i.includes(a)||i.push(a),V(e,f,`gfmFootnoteDefinitionWhitespace`)):n(t)}function f(e){return t(e)}}function u4(e,t,n){return e.check(op,t,e.attempt(a4,t,n))}function d4(e){e.exit(`gfmFootnoteDefinition`)}function f4(e){let t=(e||{}).singleTilde,n={name:`strikethrough`,tokenize:function(e,n,r){let i=this.previous,a=this.events,o=0;return function(t){return i===126&&a[a.length-1][1].type!==`characterEscape`?r(t):(e.enter(`strikethroughSequenceTemporary`),s(t))};function s(a){let c=tp(i);if(a===126)return o>1?r(a):(e.consume(a),o++,s);if(o<2&&!t)return r(a);let l=e.exit(`strikethroughSequenceTemporary`),u=tp(a);return l._open=!u||u===2&&!!c,l._close=!c||c===2&&!!u,n(a)}},resolveAll:function(e,t){let n=-1;for(;++n<e.length;)if(e[n][0]===`enter`&&e[n][1].type===`strikethroughSequenceTemporary`&&e[n][1]._close){let r=n;for(;r--;)if(e[r][0]===`exit`&&e[r][1].type===`strikethroughSequenceTemporary`&&e[r][1]._open&&e[n][1].end.offset-e[n][1].start.offset===e[r][1].end.offset-e[r][1].start.offset){e[n][1].type=`strikethroughSequence`,e[r][1].type=`strikethroughSequence`;let i={type:`strikethrough`,start:Object.assign({},e[r][1].start),end:Object.assign({},e[n][1].end)},a={type:`strikethroughText`,start:Object.assign({},e[r][1].end),end:Object.assign({},e[n][1].start)},o=[[`enter`,i,t],[`enter`,e[r][1],t],[`exit`,e[r][1],t],[`enter`,a,t]],s=t.parser.constructs.insideSpan.null;s&&nf(o,o.length,0,np(s,e.slice(r+1,n),t)),nf(o,o.length,0,[[`exit`,a,t],[`enter`,e[n][1],t],[`exit`,e[n][1],t],[`exit`,i,t]]),nf(e,r-1,n-r+3,o),n=r+o.length-2;break}}for(n=-1;++n<e.length;)e[n][1].type===`strikethroughSequenceTemporary`&&(e[n][1].type=`data`);return e}};return t??=!0,{text:{126:n},insideSpan:{null:[n]},attentionMarkers:{null:[126]}}}var p4=class{constructor(){this.map=[],this.index=new Map}add(e,t,n){m4(this,e,t,n)}consume(e){if(this.map.sort(function(e,t){return e[0]-t[0]}),this.map.length===0)return;let t=this.map.length,n=[];for(;t>0;)--t,n.push(e.slice(this.map[t][0]+this.map[t][1]),this.map[t][2]),e.length=this.map[t][0];n.push(e.slice()),e.length=0;let r=n.pop();for(;r;){for(let t of r)e.push(t);r=n.pop()}this.map.length=0,this.index.clear()}};function m4(e,t,n,r){if(n===0&&r.length===0)return;let i=e.index.get(t);if(i){i[1]+=n,i[2].push(...r);return}let a=[t,n,r];e.map.push(a),e.index.set(t,a)}function h4(e,t){let n=!1,r=[];for(;t<e.length;){let i=e[t];if(n){if(i[0]===`enter`)i[1].type===`tableContent`&&r.push(e[t+1][1].type===`tableDelimiterMarker`?`left`:`none`);else if(i[1].type===`tableContent`){if(e[t-1][1].type===`tableDelimiterMarker`){let e=r.length-1;r[e]=r[e]===`left`?`center`:`right`}}else if(i[1].type===`tableDelimiterRow`)break}else i[0]===`enter`&&i[1].type===`tableDelimiterRow`&&(n=!0);t+=1}return r}function g4(e,t,n){let r=this,i=0,a=0,o;return function(e){let t=r.events.length-1;for(;t>-1;){let{type:e}=r.events[t][1];if(e===`lineEnding`||e===`linePrefix`)t--;else break}let i=t>-1?r.events[t][1].type:null,a=i===`tableHead`||i===`tableRow`?b:s;return a===b&&r.parser.lazy[r.now().line]?n(e):a(e)};function s(t){return e.enter(`tableHead`),e.enter(`tableRow`),t===124||(o=!0,a+=1),c(t)}function c(t){return t===null?n(t):R(t)?a>1?(a=0,r.interrupt=!0,e.exit(`tableRow`),e.enter(`lineEnding`),e.consume(t),e.exit(`lineEnding`),d):n(t):B(t)?V(e,c,`whitespace`)(t):(a+=1,o&&(o=!1,i+=1),t===124?(e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),o=!0,c):(e.enter(`data`),l(t)))}function l(t){return t===null||t===124||z(t)?(e.exit(`data`),c(t)):(e.consume(t),t===92?u:l)}function u(t){return t===92||t===124?(e.consume(t),l):l(t)}function d(t){return r.interrupt=!1,r.parser.lazy[r.now().line]?n(t):(e.enter(`tableDelimiterRow`),o=!1,B(t)?V(e,f,`linePrefix`,r.parser.constructs.disable.null.includes(`codeIndented`)?void 0:4)(t):f(t))}function f(t){return t===45||t===58?m(t):t===124?(o=!0,e.enter(`tableCellDivider`),e.consume(t),e.exit(`tableCellDivider`),p):y(t)}function p(t){return B(t)?V(e,m,`whitespace`)(t):m(t)}function m(t){return t===58?(a+=1,o=!0,e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),h):t===45?(a+=1,h(t)):t===null||R(t)?v(t):y(t)}function h(t){return t===45?(e.enter(`tableDelimiterFiller`),g(t)):y(t)}function g(t){return t===45?(e.consume(t),g):t===58?(o=!0,e.exit(`tableDelimiterFiller`),e.enter(`tableDelimiterMarker`),e.consume(t),e.exit(`tableDelimiterMarker`),_):(e.exit(`tableDelimiterFiller`),_(t))}function _(t){return B(t)?V(e,v,`whitespace`)(t):v(t)}function v(n){return n===124?f(n):n===null||R(n)?!o||i!==a?y(n):(e.exit(`tableDelimiterRow`),e.exit(`tableHead`),t(n)):y(n)}function y(e){return n(e)}function b(t){return e.enter(`tableRow`),ee(t)}function ee(n){return n===124?(e.enter(`tableCellDivider`),e.consume(n),e.exit(`tableCellDivider`),ee):n===null||R(n)?(e.exit(`tableRow`),t(n)):B(n)?V(e,ee,`whitespace`)(n):(e.enter(`data`),te(n))}function te(t){return t===null||t===124||z(t)?(e.exit(`data`),ee(t)):(e.consume(t),t===92?ne:te)}function ne(t){return t===92||t===124?(e.consume(t),te):te(t)}}function _4(e,t){let n=-1,r=!0,i=0,a=[0,0,0,0],o=[0,0,0,0],s=!1,c=0,l,u,d,f=new p4;for(;++n<e.length;){let p=e[n],m=p[1];p[0]===`enter`?m.type===`tableHead`?(s=!1,c!==0&&(y4(f,t,c,l,u),u=void 0,c=0),l={type:`table`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,l,t]])):m.type===`tableRow`||m.type===`tableDelimiterRow`?(r=!0,d=void 0,a=[0,0,0,0],o=[0,n+1,0,0],s&&(s=!1,u={type:`tableBody`,start:Object.assign({},m.start),end:Object.assign({},m.end)},f.add(n,0,[[`enter`,u,t]])),i=m.type===`tableDelimiterRow`?2:u?3:1):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)?(r=!1,o[2]===0&&(a[1]!==0&&(o[0]=o[1],d=v4(f,t,a,i,void 0,d),a=[0,0,0,0]),o[2]=n)):m.type===`tableCellDivider`&&(r?r=!1:(a[1]!==0&&(o[0]=o[1],d=v4(f,t,a,i,void 0,d)),a=o,o=[a[1],n,0,0])):m.type===`tableHead`?(s=!0,c=n):m.type===`tableRow`||m.type===`tableDelimiterRow`?(c=n,a[1]===0?o[1]!==0&&(d=v4(f,t,o,i,n,d)):(o[0]=o[1],d=v4(f,t,a,i,n,d)),i=0):i&&(m.type===`data`||m.type===`tableDelimiterMarker`||m.type===`tableDelimiterFiller`)&&(o[3]=n)}for(c!==0&&y4(f,t,c,l,u),f.consume(t.events),n=-1;++n<t.events.length;){let e=t.events[n];e[0]===`enter`&&e[1].type===`table`&&(e[1]._align=h4(t.events,n))}return e}function v4(e,t,n,r,i,a){let o=r===1?`tableHeader`:r===2?`tableDelimiter`:`tableData`;n[0]!==0&&(a.end=Object.assign({},b4(t.events,n[0])),e.add(n[0],0,[[`exit`,a,t]]));let s=b4(t.events,n[1]);if(a={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(n[1],0,[[`enter`,a,t]]),n[2]!==0){let i=b4(t.events,n[2]),a=b4(t.events,n[3]),o={type:`tableContent`,start:Object.assign({},i),end:Object.assign({},a)};if(e.add(n[2],0,[[`enter`,o,t]]),r!==2){let r=t.events[n[2]],i=t.events[n[3]];if(r[1].end=Object.assign({},i[1].end),r[1].type=`chunkText`,r[1].contentType=`text`,n[3]>n[2]+1){let t=n[2]+1,r=n[3]-n[2]-1;e.add(t,r,[])}}e.add(n[3]+1,0,[[`exit`,o,t]])}return i!==void 0&&(a.end=Object.assign({},b4(t.events,i)),e.add(i,0,[[`exit`,a,t]]),a=void 0),a}function y4(e,t,n,r,i){let a=[],o=b4(t.events,n);i&&(i.end=Object.assign({},o),a.push([`exit`,i,t])),r.end=Object.assign({},o),a.push([`exit`,r,t]),e.add(n+1,0,a)}function b4(e,t){let n=e[t],r=n[0]===`enter`?`start`:`end`;return n[1][r]}var x4={name:`tasklistCheck`,tokenize:function(e,t,n){let r=this;return function(t){return r.previous!==null||!r._gfmTasklistFirstContentOfListItem?n(t):(e.enter(`taskListCheck`),e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),i)};function i(t){return z(t)?(e.enter(`taskListCheckValueUnchecked`),e.consume(t),e.exit(`taskListCheckValueUnchecked`),a):t===88||t===120?(e.enter(`taskListCheckValueChecked`),e.consume(t),e.exit(`taskListCheckValueChecked`),a):n(t)}function a(t){return t===93?(e.enter(`taskListCheckMarker`),e.consume(t),e.exit(`taskListCheckMarker`),e.exit(`taskListCheck`),o):n(t)}function o(r){return R(r)?t(r):B(r)?e.check({tokenize:S4},t,n)(r):n(r)}}};function S4(e,t,n){return V(e,function(e){return e===null?n(e):t(e)},`whitespace`)}function C4(e){return of([{text:T2},{document:{91:{name:`gfmFootnoteDefinition`,tokenize:l4,continuation:{tokenize:u4},exit:d4}},text:{91:{name:`gfmFootnoteCall`,tokenize:c4},93:{name:`gfmPotentialFootnoteCall`,add:`after`,tokenize:o4,resolveTo:s4}}},f4(e),{flow:{null:{name:`table`,tokenize:g4,resolveAll:_4}}},{text:{91:x4}}])}var w4={};function T4(e){let t=this,n=e||w4,r=t.data(),i=r.micromarkExtensions||=[],a=r.fromMarkdownExtensions||=[],o=r.toMarkdownExtensions||=[];i.push(C4(n)),a.push(h2()),o.push(g2(n))}function E4({children:e}){let t=v.useRef(null),[n,r]=v.useState(!1),i=(e?.props?.className||``).match(/language-([\w-]+)/),a=i?i[1]:`terminal`;return A.jsxs(`div`,{className:`code-block`,children:[A.jsxs(`div`,{className:`code-bar`,children:[A.jsxs(`span`,{className:`code-lang`,children:[A.jsx(To,{size:12,"aria-hidden":`true`}),a]}),A.jsxs(`button`,{type:`button`,className:`copy-btn`,onClick:async function(){try{await navigator.clipboard.writeText(t.current?.innerText||``),r(!0),setTimeout(()=>r(!1),1500)}catch{}},children:[n?A.jsx(ha,{size:13}):A.jsx(Ta,{size:13}),A.jsx(`span`,{children:n?`Tersalin`:`Salin`})]})]}),A.jsx(`pre`,{ref:t,children:e})]})}var e3={note:{label:`Catatan`,icon:no,cls:`callout-note`},tip:{label:`Tips Praktik`,icon:io,cls:`callout-tip`},warning:{label:`Perhatian`,icon:es,cls:`callout-warning`},important:{label:`Penting`,icon:xo,cls:`callout-important`}};function t3({variant:e=`note`,title:t,children:n}){let r=e3[e]||e3.note,i=r.icon;return A.jsxs(`div`,{className:`learning-callout ${r.cls}`,role:`note`,children:[A.jsxs(`div`,{className:`callout-head`,children:[A.jsx(i,{size:15,"aria-hidden":`true`}),A.jsx(`span`,{children:t||r.label})]}),A.jsx(`div`,{className:`callout-body`,children:n})]})}var n3=(e=``)=>/^(https?:|data:)/.test(e)?e:`/learning-itnsa/`+e.replace(/^\.?\//,``);function r3(e){return typeof e==`string`?e:Array.isArray(e)?e.map(r3).join(``):v.isValidElement(e)&&e.props?.children?r3(e.props.children):``}function i3({children:e}){let t=v.Children.toArray(e),n=t[0];if(v.isValidElement(n)){let e=r3(n).match(/^\[!(NOTE|TIP|WARNING|IMPORTANT)\]\s*/i);if(e){let r=e[1].toLowerCase(),i=function(e,t){let n=v.Children.toArray(e);return n.length&&typeof n[0]==`string`?[n[0].slice(t).replace(/^\s+/,``),...n.slice(1)].filter(Boolean):n}(n.props.children,e[0].length),a=i.length?v.cloneElement(n,{},i):null;return A.jsxs(t3,{variant:r,children:[a,t.slice(1)]})}}return A.jsx(`blockquote`,{children:e})}function a3({content:e,checklistKey:t}){let[n,,r]=Es(t||`itnsa-inline-checks-temp`,[]),i=v.useMemo(()=>({pre:E4,blockquote:i3,img:({node:e,src:t,alt:n,...r})=>A.jsxs(`figure`,{className:`md-figure`,children:[A.jsx(`img`,{...r,src:n3(t),alt:n||``,loading:`lazy`}),n&&A.jsx(`figcaption`,{children:n})]}),a:({node:e,href:t,children:n,...r})=>A.jsx(`a`,{...r,href:t,target:`_blank`,rel:`noreferrer`,children:n}),li:({node:e,className:i,children:a,...o})=>{if(i?.includes(`task-list-item`)&&t){let e=r3(a).trim(),t=n.includes(e),i=v.Children.toArray(a).filter(e=>!(v.isValidElement(e)&&e.type===`input`));return A.jsx(`li`,{className:`task-list-item ${t?`is-checked`:``}`,...o,children:A.jsxs(`label`,{className:`md-task-label`,children:[A.jsx(`input`,{type:`checkbox`,checked:t,onChange:()=>r(e)}),A.jsx(`span`,{children:i})]})})}return A.jsx(`li`,{className:i,...o,children:a})}}),[t,n,r]);return A.jsx(`div`,{className:`markdown`,children:A.jsx(C1,{remarkPlugins:[T4],components:i,children:e})})}function o3({modules:e=[],currentModuleIndex:t,currentSlug:n,doneIds:r=[],open:i=!1}){let a=e[t];if(!a)return null;let o=e.slice(t+1).find(e=>e.lessons.length>0);return A.jsxs(`aside`,{className:`sidebar ${i?`open`:``}`,"aria-label":`Navigasi sub bab modul`,children:[A.jsxs(O,{className:`sidebar-back`,to:`/materi`,children:[A.jsx(la,{size:14}),` Semua Modul`]}),A.jsxs(`div`,{className:`sidebar-module-box`,children:[A.jsxs(`span`,{className:`sidebar-kicker`,children:[`Modul `,t+1]}),A.jsx(`h2`,{children:a.title})]}),A.jsx(`ol`,{className:`sidebar-list`,children:a.lessons.map((e,i)=>{let o=r.includes(`${a.id}/${e.slug}`),s=e.slug===n;return A.jsx(`li`,{children:A.jsxs(O,{className:s?`active`:``,to:`/materi/${a.id}/${e.slug}`,children:[A.jsxs(`span`,{className:`sidebar-num`,children:[t+1,`.`,i+1]}),A.jsx(`span`,{className:`sidebar-title`,children:e.title}),o&&A.jsx(ha,{size:14,className:`done-icon`,"aria-label":`Selesai`})]})},e.slug)})}),o&&A.jsxs(`div`,{className:`sidebar-switch`,children:[A.jsx(`span`,{className:`sidebar-kicker`,children:`Modul Berikutnya`}),A.jsxs(O,{to:`/materi/${o.id}/${o.lessons[0].slug}`,children:[o.title,` `,A.jsx(da,{size:13})]})]})]})}function s3({prev:e,next:t}){return!e&&!t?null:A.jsxs(`nav`,{className:`pager`,"aria-label":`Navigasi antar materi`,children:[e?A.jsxs(O,{className:`pager-card`,to:e.to,children:[A.jsxs(`small`,{children:[A.jsx(la,{size:13,"aria-hidden":`true`}),` `,e.kicker||`Sebelumnya`]}),A.jsx(`span`,{children:e.title})]}):A.jsx(`span`,{}),t&&A.jsxs(O,{className:`pager-card next`,to:t.to,children:[A.jsxs(`small`,{children:[t.kicker||`Berikutnya`,` `,A.jsx(da,{size:13,"aria-hidden":`true`})]}),A.jsx(`span`,{children:t.title})]})]})}function c3({headings:e=[]}){return e.length?A.jsx(`aside`,{className:`toc`,"aria-label":`Daftar isi halaman`,children:A.jsxs(`div`,{className:`toc-sticky`,children:[A.jsx(`p`,{className:`toc-title`,children:`Di halaman ini`}),A.jsx(`ul`,{children:e.map(e=>A.jsx(`li`,{className:e.level===`h3`?`toc-sub`:``,children:A.jsx(`button`,{type:`button`,onClick:()=>e.el.scrollIntoView({behavior:`smooth`,block:`start`}),children:e.text})},e.key))})]})}):A.jsx(`aside`,{className:`toc`,"aria-hidden":`true`})}var l3={linux:To,network:po,troubleshooting:is,devops:eo};function Z(){let[e]=Es(`itnsa-done-lessons`,[]),[t,n]=v.useState(`all`),[r,i]=v.useState(``),[a,o]=v.useState({}),s=r.trim().toLowerCase(),c=v.useMemo(()=>j.filter(e=>t===`all`||t===e.id).map(e=>{let t=j.findIndex(t=>t.id===e.id)+1,n=e.lessons.filter(e=>!s||e.title.toLowerCase().includes(s)||e.summary.toLowerCase().includes(s)||e.body.toLowerCase().includes(s));return{...e,modNumber:t,filteredLessons:n}}),[t,s]),l=e=>{o(t=>({...t,[e]:!t[e]}))};return A.jsxs(`div`,{className:`shell page`,children:[A.jsx(cc,{items:[{label:`Beranda`,to:`/`},{label:`Materi`}]}),A.jsxs(`div`,{className:`page-header`,children:[A.jsx(`span`,{className:`eyebrow`,children:`Kurikulum Belajar · Kabupaten dan Provinsi`}),A.jsx(`h1`,{children:`Materi Pembelajaran`}),A.jsx(`p`,{className:`lead`,children:`Materi Kabupaten berfokus pada Linux dan Network. Modul Troubleshooting dan DevOps menjadi pengantar tambahan untuk tahap Provinsi.`})]}),A.jsxs(`div`,{className:`materials-toolbar`,children:[A.jsxs(`div`,{className:`filters`,role:`tablist`,"aria-label":`Filter modul`,children:[A.jsx(`button`,{type:`button`,className:t===`all`?`active`:``,onClick:()=>n(`all`),children:`Semua Modul`}),j.map(e=>A.jsx(`button`,{type:`button`,className:t===e.id?`active`:``,onClick:()=>n(e.id),children:e.title},e.id))]}),A.jsxs(`label`,{className:`search-box`,children:[A.jsx(_o,{size:15,"aria-hidden":`true`}),A.jsx(`input`,{type:`search`,value:r,onChange:e=>i(e.target.value),placeholder:`Cari sub bab, perintah, atau topik...`,"aria-label":`Cari materi`})]})]}),A.jsx(`div`,{className:`tracks-stack`,children:c.map(t=>{let n=l3[t.id]||To,i=t.lessons.filter(n=>e.includes(`${t.id}/${n.slug}`)).length,o=!!a[t.id];return A.jsxs(`section`,{className:`card track-section`,children:[A.jsxs(`div`,{className:`track-section-head`,children:[A.jsxs(`div`,{children:[A.jsxs(`div`,{className:`track-badges`,children:[A.jsxs(`span`,{className:`module-badge module-badge-${t.id}`,children:[A.jsx(n,{size:15,"aria-hidden":`true`}),t.shortTitle]}),A.jsxs(`span`,{className:`meta-chip`,children:[`Level: `,t.difficulty]}),A.jsxs(`span`,{className:`meta-chip`,children:[t.syllabus.length,` topik kurikulum`]})]}),A.jsx(`h2`,{children:t.title}),A.jsx(`p`,{className:`muted`,children:t.summary})]}),A.jsx(`div`,{className:`track-progress-box`,children:A.jsx(ac,{label:`Progres sub bab tersedia`,current:i,total:t.lessons.length})})]}),A.jsxs(`div`,{className:`track-lessons-block`,children:[A.jsxs(`h3`,{children:[`Sub Bab Tersedia (`,t.filteredLessons.length,`)`]}),t.filteredLessons.length>0?A.jsx(`div`,{className:`lesson-cards-stack`,children:t.filteredLessons.map(n=>{let r=t.lessons.findIndex(e=>e.slug===n.slug);return A.jsx(vc,{moduleId:t.id,moduleNumber:t.modNumber,index:r,lesson:n,isDone:e.includes(`${t.id}/${n.slug}`)},n.slug)})}):A.jsx(`p`,{className:`muted empty-state`,children:s?`Tidak ada sub bab yang cocok dengan "${r}".`:`Belum ada sub bab tertulis pada modul ini.`})]}),t.syllabus.length>0&&A.jsxs(`div`,{className:`syllabus-block`,children:[A.jsxs(`button`,{type:`button`,className:`syllabus-toggle`,onClick:()=>l(t.id),"aria-expanded":o,children:[A.jsxs(`span`,{children:[`Peta Topik Kurikulum Lengkap (`,t.syllabus.length,` topik)`]}),A.jsx(_a,{size:16,className:o?`rotated`:``,"aria-hidden":`true`})]}),o&&A.jsx(`ol`,{className:`syllabus-list`,children:t.syllabus.map((e,t)=>A.jsxs(`li`,{children:[A.jsx(`span`,{className:`syllabus-num`,children:String(t+1).padStart(2,`0`)}),A.jsx(`span`,{children:e})]},e))})]})]},t.id)})})]})}function u3(){let{track:e,slug:t}=xn(),n=j.findIndex(t=>t.id===e),r=j[n],i=r?r.lessons.findIndex(e=>e.slug===t):-1,a=r?.lessons[i],[o,,s]=Es(`itnsa-done-lessons`,[]),c=v.useRef(null),[l,u]=v.useState([]),[d,f]=v.useState(!1);if(v.useEffect(()=>{f(!1),window.scrollTo({top:0,behavior:`auto`}),a&&nc({type:`lesson`,id:`${e}/${t}`,title:a.title,action:`Membaca materi`,path:`/materi/${e}/${t}`})},[e,t,a]),v.useEffect(()=>{if(!c.current){u([]);return}let e=[...c.current.querySelectorAll(`.markdown h2, .markdown h3`)];u(e.map((e,t)=>({key:`${t}-${e.textContent}`,text:e.textContent,level:e.tagName.toLowerCase(),el:e})))},[a]),!a)return A.jsx(`div`,{className:`shell page`,children:A.jsxs(`div`,{className:`card not-found-card`,children:[A.jsx(`h1`,{children:`Materi tidak ditemukan`}),A.jsx(`p`,{className:`muted`,children:`Sub bab yang kamu cari belum tersedia atau tautannya berubah.`}),A.jsxs(O,{className:`btn primary`,to:`/materi`,children:[A.jsx(la,{size:15,"aria-hidden":`true`}),` Kembali ke daftar materi`]})]})});let p=`${e}/${t}`,m=o.includes(p),h=r.lessons[i-1],g=r.lessons[i+1],_=j.slice(n+1).find(e=>e.lessons.length>0),y=h?{to:`/materi/${e}/${h.slug}`,title:h.title,kicker:`Sub bab sebelumnya`}:null,b=g?{to:`/materi/${e}/${g.slug}`,title:g.title,kicker:`Sub bab berikutnya`}:_?{to:`/materi/${_.id}/${_.lessons[0].slug}`,title:_.lessons[0].title,kicker:`Lanjut ke ${_.title}`}:null;return A.jsxs(`div`,{className:`shell reader-wrap`,children:[A.jsx(cc,{items:[{label:`Beranda`,to:`/`},{label:`Materi`,to:`/materi`},{label:r.title,to:`/materi`},{label:a.title}]}),A.jsx(`div`,{className:`mobile-subbab-bar`,children:A.jsxs(`button`,{type:`button`,className:`mobile-subbab-toggle`,onClick:()=>f(e=>!e),"aria-expanded":d,children:[A.jsxs(`span`,{children:[A.jsx(oo,{size:16,"aria-hidden":`true`}),` `,r.title,` (`,i+1,`/`,r.lessons.length,`)`]}),A.jsx(_a,{size:16,className:d?`rotated`:``,"aria-hidden":`true`})]})}),A.jsxs(`div`,{className:`reader`,children:[A.jsx(o3,{modules:j,currentModuleIndex:n,currentSlug:t,doneIds:o,open:d}),A.jsxs(`article`,{className:`reader-article`,ref:c,children:[A.jsxs(`div`,{className:`article-meta`,children:[A.jsxs(`span`,{className:`module-badge module-badge-${r.id}`,children:[r.shortTitle,` · Sub bab `,n+1,`.`,i+1]}),A.jsx(`span`,{className:`month-pill`,children:Cs(a.month)}),A.jsxs(`span`,{className:`meta-chip`,children:[A.jsx(Ca,{size:12,"aria-hidden":`true`}),` `,a.duration]}),A.jsx(`span`,{className:`meta-chip`,children:a.difficulty})]}),A.jsx(`h1`,{children:a.title}),a.summary&&A.jsx(`p`,{className:`article-lead`,children:a.summary}),a.prerequisites&&A.jsxs(`div`,{className:`prereq-strip`,children:[A.jsx(`strong`,{children:`Prasyarat:`}),` `,a.prerequisites]}),A.jsx(`div`,{children:A.jsx(a3,{content:a.body,checklistKey:`itnsa-lesson-checks-${p}`})},p),A.jsxs(`div`,{className:`article-complete-bar`,children:[A.jsxs(`div`,{children:[A.jsx(`strong`,{children:`Sudah selesai memahami & mempraktikkan sub bab ini?`}),A.jsx(`p`,{className:`muted small`,children:`Tandai selesai untuk memperbarui progres belajarmu.`})]}),A.jsxs(`button`,{type:`button`,className:m?`btn secondary`:`btn primary`,onClick:function(){s(p),m||nc({type:`lesson`,id:p,title:a.title,action:`Menyelesaikan materi`,path:`/materi/${e}/${t}`})},children:[A.jsx(ha,{size:16,"aria-hidden":`true`}),m?`Sudah selesai (batalkan)`:`Tandai selesai`]})]}),A.jsx(s3,{prev:y,next:b})]}),A.jsx(c3,{headings:l})]})]})}function d3(){let[e]=Es(`itnsa-done-labs`,[]),[t,n]=v.useState(`all`),[r,i]=v.useState(``),a=r.trim().toLowerCase(),o=xs.filter(t=>e.includes(t.slug)).length,s=v.useMemo(()=>xs.filter(e=>t!==`all`&&e.track!==t?!1:!a||e.title.toLowerCase().includes(a)||e.summary.toLowerCase().includes(a)||e.tools.toLowerCase().includes(a)),[t,a]),c=ws.filter(e=>e.praktik.length>0&&e.id>`2026-12`);return A.jsxs(`div`,{className:`shell page`,children:[A.jsx(cc,{items:[{label:`Beranda`,to:`/`},{label:`Latihan`}]}),A.jsxs(`div`,{className:`page-header`,children:[A.jsx(`span`,{className:`eyebrow`,children:`Latihan Hands-On · Praktik Terpisah dari Teori`}),A.jsx(`h1`,{children:`Latihan ITNSA`}),A.jsx(`p`,{className:`lead`,children:`Halaman khusus untuk latihan konfigurasi mandiri di virtual machine dan simulator jaringan. Setiap latihan berisi soal kerja, topologi, ekspektasi hasil, dan kriteria penilaian tanpa langkah konfigurasi.`})]}),A.jsx(`div`,{className:`card lab-progress-banner`,children:A.jsx(ac,{label:`Progres Latihan Tersedia`,current:o,total:xs.length})}),A.jsxs(`div`,{className:`materials-toolbar`,children:[A.jsxs(`div`,{className:`filters`,role:`tablist`,"aria-label":`Filter jalur lab`,children:[A.jsx(`button`,{type:`button`,className:t===`all`?`active`:``,onClick:()=>n(`all`),children:`Semua Lab`}),A.jsx(`button`,{type:`button`,className:t===`linux`?`active`:``,onClick:()=>n(`linux`),children:`Linux Lab`}),A.jsx(`button`,{type:`button`,className:t===`network`?`active`:``,onClick:()=>n(`network`),children:`Network Lab`})]}),A.jsxs(`label`,{className:`search-box`,children:[A.jsx(_o,{size:15,"aria-hidden":`true`}),A.jsx(`input`,{type:`search`,value:r,onChange:e=>i(e.target.value),placeholder:`Cari judul lab atau tools...`,"aria-label":`Cari latihan`})]})]}),s.length>0?A.jsx(`div`,{className:`module-grid`,children:s.map(t=>A.jsx(ic,{lab:t,isDone:e.includes(t.slug)},t.slug))}):A.jsx(`div`,{className:`card empty-card`,children:A.jsx(`p`,{className:`muted`,children:`Tidak ada soal lab yang cocok dengan filter atau pencarian saat ini.`})}),c.length>0&&A.jsxs(`section`,{className:`section-block`,"aria-labelledby":`upcoming-labs-heading`,children:[A.jsx(`div`,{className:`section-top`,children:A.jsxs(`div`,{children:[A.jsx(`h2`,{id:`upcoming-labs-heading`,children:`Agenda Praktik Bulan Berikutnya`}),A.jsx(`p`,{className:`muted`,children:`Rencana praktikum terjadwal sesuai roadmap (menunggu penulisan modul lab lengkap).`})]})}),A.jsx(`div`,{className:`upcoming-lab-list`,children:c.map(e=>A.jsxs(`div`,{className:`card upcoming-lab-item`,children:[A.jsxs(`div`,{className:`upcoming-lab-head`,children:[A.jsx(`span`,{className:`month-pill`,children:Cs(e.id)}),A.jsx(`span`,{className:`roadmap-status status-planned`,children:`Terjadwal`})]}),A.jsx(`strong`,{children:e.title}),A.jsx(`ul`,{children:e.praktik.map(e=>A.jsx(`li`,{children:e},e))})]},e.id))})]})]})}function f3(){let{slug:e}=xn(),t=xs.findIndex(t=>t.slug===e),n=xs[t],[r,,i]=Es(`itnsa-done-labs`,[]),a=v.useRef(null),[o,s]=v.useState([]);if(v.useEffect(()=>{window.scrollTo({top:0,behavior:`auto`}),n&&nc({type:`lab`,id:n.slug,title:n.title,action:`Membuka lab`,path:`/lab/${n.slug}`})},[e,n]),v.useEffect(()=>{if(!a.current){s([]);return}let e=[...a.current.querySelectorAll(`.markdown h2, .markdown h3`)];s(e.map((e,t)=>({key:`${t}-${e.textContent}`,text:e.textContent,level:e.tagName.toLowerCase(),el:e})))},[n]),!n)return A.jsx(`div`,{className:`shell page`,children:A.jsxs(`div`,{className:`card not-found-card`,children:[A.jsx(`h1`,{children:`Soal lab tidak ditemukan`}),A.jsx(`p`,{className:`muted`,children:`Lab yang kamu cari belum tersedia atau tautannya berubah.`}),A.jsxs(O,{className:`btn primary`,to:`/lab`,children:[A.jsx(la,{size:15,"aria-hidden":`true`}),` Kembali ke daftar lab`]})]})});let c=r.includes(n.slug),l=xs[t-1],u=xs[t+1];return A.jsxs(`div`,{className:`shell reader-wrap`,children:[A.jsx(cc,{items:[{label:`Beranda`,to:`/`},{label:`Latihan`,to:`/lab`},{label:n.title}]}),A.jsxs(`div`,{className:`reader reader-lab`,children:[A.jsxs(`article`,{className:`reader-article`,ref:a,children:[A.jsxs(`div`,{className:`article-meta`,children:[A.jsxs(`span`,{className:`module-badge module-badge-${n.track}`,children:[A.jsx(is,{size:13,"aria-hidden":`true`}),n.track===`network`?`Network Lab`:`Linux Lab`]}),A.jsx(`span`,{className:`month-pill`,children:Cs(n.month)}),A.jsxs(`span`,{className:`meta-chip`,children:[A.jsx(Ca,{size:12,"aria-hidden":`true`}),` `,n.duration]}),A.jsx(`span`,{className:`meta-chip`,children:n.difficulty})]}),A.jsx(`h1`,{children:n.title}),n.summary&&A.jsx(`p`,{className:`article-lead`,children:n.summary}),n.tools&&A.jsxs(`div`,{className:`prereq-strip`,children:[A.jsx(`strong`,{children:`Alat & Lingkungan:`}),` `,n.tools]}),A.jsx(`div`,{children:A.jsx(a3,{content:n.body,checklistKey:`itnsa-lab-checks-${n.slug}`})},n.slug),A.jsxs(`div`,{className:`article-complete-bar`,children:[A.jsxs(`div`,{children:[A.jsx(`strong`,{children:`Seluruh verifikasi lab sudah lulus?`}),A.jsx(`p`,{className:`muted small`,children:`Tandai lab ini selesai untuk mencatat kesiapan praktikmu.`})]}),A.jsxs(`button`,{type:`button`,className:c?`btn secondary`:`btn primary`,onClick:function(){i(n.slug),c||nc({type:`lab`,id:n.slug,title:n.title,action:`Menyelesaikan lab`,path:`/lab/${n.slug}`})},children:[A.jsx(ha,{size:16,"aria-hidden":`true`}),c?`Lab sudah lulus (batalkan)`:`Tandai lab selesai`]})]}),A.jsx(s3,{prev:l?{to:`/lab/${l.slug}`,title:l.title,kicker:`Lab sebelumnya`}:null,next:u?{to:`/lab/${u.slug}`,title:u.title,kicker:`Lab berikutnya`}:null})]}),A.jsx(c3,{headings:o})]})]})}ls.createRoot(document.getElementById(`root`)).render(A.jsx(v.StrictMode,{children:A.jsx(function({basename:e,children:t,useTransitions:n,window:r}){let i=v.useRef();i.current??=x({window:r,v5Compat:!0});let a=i.current,[o,s]=v.useState({action:a.action,location:a.location}),c=v.useCallback(e=>{n===!1?s(e):v.startTransition(()=>s(e))},[n]);return v.useLayoutEffect(()=>a.listen(c),[a,c]),v.createElement(ur,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})},{children:A.jsx(function(){return A.jsx(fs,{children:A.jsxs(dr,{children:[A.jsx(lr,{path:`/`,element:A.jsx(sc,{})}),A.jsx(lr,{path:`/roadmap`,element:A.jsx(_c,{})}),A.jsx(lr,{path:`/materi`,element:A.jsx(Z,{})}),A.jsx(lr,{path:`/materi/:track/:slug`,element:A.jsx(u3,{})}),A.jsx(lr,{path:`/lab`,element:A.jsx(d3,{})}),A.jsx(lr,{path:`/lab/:slug`,element:A.jsx(f3,{})}),A.jsx(lr,{path:`*`,element:A.jsx(cr,{to:`/`,replace:!0})})]})})},{})})}));