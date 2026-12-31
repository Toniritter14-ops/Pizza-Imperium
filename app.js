/* Pizza-Imperium - Live-Server-Version (fertiges JavaScript)
   Nur Einzelspieler. Profile und Spielstände liegen im Browser.
   Erster Teil: React-Bibliothek. Danach kommt der übersetzte Spielcode. */
var Wp=Object.create;var{getPrototypeOf:Gp,defineProperty:No,getOwnPropertyNames:Zp}=Object;var Xp=Object.prototype.hasOwnProperty;var Gt=(n,e,t)=>{t=n!=null?Wp(Gp(n)):{};let l=e||!n||!n.__esModule?No(t,"default",{value:n,enumerable:!0}):t;for(let r of Zp(n))if(!Xp.call(l,r))No(l,r,{get:()=>n[r],enumerable:!0});return l};var _u=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var Ap=(n,e)=>{for(var t in e)No(n,t,{get:e[t],enumerable:!0,configurable:!0,set:(l)=>e[t]=()=>l})};var Ip=(n,e)=>()=>(n&&(e=n(n=0)),e);var bl=_u((fv)=>{var xl=Symbol.for("react.element"),Yp=Symbol.for("react.portal"),qp=Symbol.for("react.fragment"),yp=Symbol.for("react.strict_mode"),jp=Symbol.for("react.profiler"),Rp=Symbol.for("react.provider"),xp=Symbol.for("react.context"),bp=Symbol.for("react.forward_ref"),nv=Symbol.for("react.suspense"),ev=Symbol.for("react.memo"),tv=Symbol.for("react.lazy"),F0=Symbol.iterator;function lv(n){if(n===null||typeof n!=="object")return null;return n=F0&&n[F0]||n["@@iterator"],typeof n==="function"?n:null}var M0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Q0=Object.assign,T0={};function dl(n,e,t){this.props=n,this.context=e,this.refs=T0,this.updater=t||M0}dl.prototype.isReactComponent={};dl.prototype.setState=function(n,e){if(typeof n!=="object"&&typeof n!=="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};dl.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function P0(){}P0.prototype=dl.prototype;function So(n,e,t){this.props=n,this.context=e,this.refs=T0,this.updater=t||M0}var Eo=So.prototype=new P0;Eo.constructor=So;Q0(Eo,dl.prototype);Eo.isPureReactComponent=!0;var U0=Array.isArray,V0=Object.prototype.hasOwnProperty,wo={current:null},H0={key:!0,ref:!0,__self:!0,__source:!0};function K0(n,e,t){var l,r={},u=null,o=null;if(e!=null)for(l in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(u=""+e.key),e)V0.call(e,l)&&!H0.hasOwnProperty(l)&&(r[l]=e[l]);var c=arguments.length-2;if(c===1)r.children=t;else if(1<c){for(var p=Array(c),_=0;_<c;_++)p[_]=arguments[_+2];r.children=p}if(n&&n.defaultProps)for(l in c=n.defaultProps,c)r[l]===void 0&&(r[l]=c[l]);return{$$typeof:xl,type:n,key:u,ref:o,props:r,_owner:wo.current}}function rv(n,e){return{$$typeof:xl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Lo(n){return typeof n==="object"&&n!==null&&n.$$typeof===xl}function uv(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var $0=/\/+/g;function go(n,e){return typeof n==="object"&&n!==null&&n.key!=null?uv(""+n.key):e.toString(36)}function gu(n,e,t,l,r){var u=typeof n;if(u==="undefined"||u==="boolean")n=null;var o=!1;if(n===null)o=!0;else switch(u){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case xl:case Yp:o=!0}}if(o)return o=n,r=r(o),n=l===""?"."+go(o,0):l,U0(r)?(t="",n!=null&&(t=n.replace($0,"$&/")+"/"),gu(r,e,t,"",function(_){return _})):r!=null&&(Lo(r)&&(r=rv(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace($0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,l=l===""?".":l+":",U0(n))for(var c=0;c<n.length;c++){u=n[c];var p=l+go(u,c);o+=gu(u,e,t,p,r)}else if(p=lv(n),typeof p==="function")for(n=p.call(n),c=0;!(u=n.next()).done;)u=u.value,p=l+go(u,c++),o+=gu(u,e,t,p,r);else if(u==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Nu(n,e,t){if(n==null)return n;var l=[],r=0;return gu(n,l,"","",function(u){return e.call(t,u,r++)}),l}function iv(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){if(n._status===0||n._status===-1)n._status=1,n._result=t},function(t){if(n._status===0||n._status===-1)n._status=2,n._result=t}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var ee={current:null},Su={transition:null},ov={ReactCurrentDispatcher:ee,ReactCurrentBatchConfig:Su,ReactCurrentOwner:wo};function B0(){throw Error("act(...) is not supported in production builds of React.")}fv.Children={map:Nu,forEach:function(n,e,t){Nu(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Nu(n,function(){e++}),e},toArray:function(n){return Nu(n,function(e){return e})||[]},only:function(n){if(!Lo(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};fv.Component=dl;fv.Fragment=qp;fv.Profiler=jp;fv.PureComponent=So;fv.StrictMode=yp;fv.Suspense=nv;fv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ov;fv.act=B0;fv.cloneElement=function(n,e,t){if(n===null||n===void 0)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var l=Q0({},n.props),r=n.key,u=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(u=e.ref,o=wo.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var c=n.type.defaultProps;for(p in e)V0.call(e,p)&&!H0.hasOwnProperty(p)&&(l[p]=e[p]===void 0&&c!==void 0?c[p]:e[p])}var p=arguments.length-2;if(p===1)l.children=t;else if(1<p){c=Array(p);for(var _=0;_<p;_++)c[_]=arguments[_+2];l.children=c}return{$$typeof:xl,type:n.type,key:r,ref:u,props:l,_owner:o}};fv.createContext=function(n){return n={$$typeof:xp,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Rp,_context:n},n.Consumer=n};fv.createElement=K0;fv.createFactory=function(n){var e=K0.bind(null,n);return e.type=n,e};fv.createRef=function(){return{current:null}};fv.forwardRef=function(n){return{$$typeof:bp,render:n}};fv.isValidElement=Lo;fv.lazy=function(n){return{$$typeof:tv,_payload:{_status:-1,_result:n},_init:iv}};fv.memo=function(n,e){return{$$typeof:ev,type:n,compare:e===void 0?null:e}};fv.startTransition=function(n){var e=Su.transition;Su.transition={};try{n()}finally{Su.transition=e}};fv.unstable_act=B0;fv.useCallback=function(n,e){return ee.current.useCallback(n,e)};fv.useContext=function(n){return ee.current.useContext(n)};fv.useDebugValue=function(){};fv.useDeferredValue=function(n){return ee.current.useDeferredValue(n)};fv.useEffect=function(n,e){return ee.current.useEffect(n,e)};fv.useId=function(){return ee.current.useId()};fv.useImperativeHandle=function(n,e,t){return ee.current.useImperativeHandle(n,e,t)};fv.useInsertionEffect=function(n,e){return ee.current.useInsertionEffect(n,e)};fv.useLayoutEffect=function(n,e){return ee.current.useLayoutEffect(n,e)};fv.useMemo=function(n,e){return ee.current.useMemo(n,e)};fv.useReducer=function(n,e,t){return ee.current.useReducer(n,e,t)};fv.useRef=function(n){return ee.current.useRef(n)};fv.useState=function(n){return ee.current.useState(n)};fv.useSyncExternalStore=function(n,e,t){return ee.current.useSyncExternalStore(n,e,t)};fv.useTransition=function(){return ee.current.useTransition()};fv.version="18.3.1"});var A0=_u((Iv)=>{function Co(n,e){var t=n.length;n.push(e);n:for(;0<t;){var l=t-1>>>1,r=n[l];if(0<Eu(r,e))n[l]=e,n[t]=r,t=l;else break n}}function Me(n){return n.length===0?null:n[0]}function Cu(n){if(n.length===0)return null;var e=n[0],t=n.pop();if(t!==e){n[0]=t;n:for(var l=0,r=n.length,u=r>>>1;l<u;){var o=2*(l+1)-1,c=n[o],p=o+1,_=n[p];if(0>Eu(c,t))p<r&&0>Eu(_,c)?(n[l]=_,n[p]=t,l=p):(n[l]=c,n[o]=t,l=o);else if(p<r&&0>Eu(_,t))n[l]=_,n[p]=t,l=p;else break n}}return e}function Eu(n,e){var t=n.sortIndex-e.sortIndex;return t!==0?t:n.id-e.id}if(typeof performance==="object"&&typeof performance.now==="function")Do=performance,Iv.unstable_now=function(){return Do.now()};else wu=Date,Fo=wu.now(),Iv.unstable_now=function(){return wu.now()-Fo};var Do,wu,Fo,Ae=[],st=[],Av=1,Se=null,An=3,Du=!1,Zt=!1,er=!1,O0=typeof setTimeout==="function"?setTimeout:null,W0=typeof clearTimeout==="function"?clearTimeout:null,J0=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Uo(n){for(var e=Me(st);e!==null;){if(e.callback===null)Cu(st);else if(e.startTime<=n)Cu(st),e.sortIndex=e.expirationTime,Co(Ae,e);else break;e=Me(st)}}function Mo(n){if(er=!1,Uo(n),!Zt)if(Me(Ae)!==null)Zt=!0,To(Qo);else{var e=Me(st);e!==null&&Po(Mo,e.startTime-n)}}function Qo(n,e){Zt=!1,er&&(er=!1,W0(tr),tr=-1),Du=!0;var t=An;try{Uo(e);for(Se=Me(Ae);Se!==null&&(!(Se.expirationTime>e)||n&&!X0());){var l=Se.callback;if(typeof l==="function"){Se.callback=null,An=Se.priorityLevel;var r=l(Se.expirationTime<=e);e=Iv.unstable_now(),typeof r==="function"?Se.callback=r:Se===Me(Ae)&&Cu(Ae),Uo(e)}else Cu(Ae);Se=Me(Ae)}if(Se!==null)var u=!0;else{var o=Me(st);o!==null&&Po(Mo,o.startTime-e),u=!1}return u}finally{Se=null,An=t,Du=!1}}var Fu=!1,Lu=null,tr=-1,G0=5,Z0=-1;function X0(){return Iv.unstable_now()-Z0<G0?!1:!0}function zo(){if(Lu!==null){var n=Iv.unstable_now();Z0=n;var e=!0;try{e=Lu(!0,n)}finally{e?nr():(Fu=!1,Lu=null)}}else Fu=!1}var nr;if(typeof J0==="function")nr=function(){J0(zo)};else if(typeof MessageChannel<"u")zu=new MessageChannel,$o=zu.port2,zu.port1.onmessage=zo,nr=function(){$o.postMessage(null)};else nr=function(){O0(zo,0)};var zu,$o;function To(n){Lu=n,Fu||(Fu=!0,nr())}function Po(n,e){tr=O0(function(){n(Iv.unstable_now())},e)}Iv.unstable_IdlePriority=5;Iv.unstable_ImmediatePriority=1;Iv.unstable_LowPriority=4;Iv.unstable_NormalPriority=3;Iv.unstable_Profiling=null;Iv.unstable_UserBlockingPriority=2;Iv.unstable_cancelCallback=function(n){n.callback=null};Iv.unstable_continueExecution=function(){Zt||Du||(Zt=!0,To(Qo))};Iv.unstable_forceFrameRate=function(n){0>n||125<n?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G0=0<n?Math.floor(1000/n):5};Iv.unstable_getCurrentPriorityLevel=function(){return An};Iv.unstable_getFirstCallbackNode=function(){return Me(Ae)};Iv.unstable_next=function(n){switch(An){case 1:case 2:case 3:var e=3;break;default:e=An}var t=An;An=e;try{return n()}finally{An=t}};Iv.unstable_pauseExecution=function(){};Iv.unstable_requestPaint=function(){};Iv.unstable_runWithPriority=function(n,e){switch(n){case 1:case 2:case 3:case 4:case 5:break;default:n=3}var t=An;An=n;try{return e()}finally{An=t}};Iv.unstable_scheduleCallback=function(n,e,t){var l=Iv.unstable_now();switch(typeof t==="object"&&t!==null?(t=t.delay,t=typeof t==="number"&&0<t?l+t:l):t=l,n){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5000}return r=t+r,n={id:Av++,callback:e,priorityLevel:n,startTime:t,expirationTime:r,sortIndex:-1},t>l?(n.sortIndex=t,Co(st,n),Me(Ae)===null&&n===Me(st)&&(er?(W0(tr),tr=-1):er=!0,Po(Mo,t-l))):(n.sortIndex=r,Co(Ae,n),Zt||Du||(Zt=!0,To(Qo))),n};Iv.unstable_shouldYield=X0;Iv.unstable_wrapCallback=function(n){var e=An;return function(){var t=An;An=e;try{return n.apply(this,arguments)}finally{An=t}}}});var Wa={};Ap(Wa,{version:()=>us,unstable_renderSubtreeIntoContainer:()=>rs,unstable_batchedUpdates:()=>ls,unmountComponentAtNode:()=>ts,render:()=>es,hydrateRoot:()=>ns,hydrate:()=>bc,flushSync:()=>xc,findDOMNode:()=>Rc,createRoot:()=>jc,createPortal:()=>yc,__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:()=>qc});function J(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ll(n,e){Ql(n,e),Ql(n+"Capture",e)}function Ql(n,e){Dr[n]=e;for(n=0;n<e.length;n++)Rd.add(e[n])}function sh(n){if(tf.call(Y0,n))return!0;if(tf.call(I0,n))return!1;if(ch.test(n))return Y0[n]=!0;return I0[n]=!0,!1}function ph(n,e,t,l){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":if(l)return!1;if(t!==null)return!t.acceptsBooleans;return n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-";default:return!1}}function vh(n,e,t,l){if(e===null||typeof e>"u"||ph(n,e,t,l))return!0;if(l)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function re(n,e,t,l,r,u,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=l,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=u,this.removeEmptyString=o}function xf(n){return n[1].toUpperCase()}function bf(n,e,t,l){var r=Gn.hasOwnProperty(e)?Gn[e]:null;if(r!==null?r.type!==0:l||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")vh(e,t,r,l)&&(t=null),l||r===null?sh(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,l=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,l?n.setAttributeNS(l,e,t):n.setAttribute(e,t)))}function lr(n){if(n===null||typeof n!=="object")return null;return n=q0&&n[q0]||n["@@iterator"],typeof n==="function"?n:null}function dr(n){if(Vo===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Vo=e&&e[1]||""}return`
`+Vo+n}function Ko(n,e){if(!n||Ho)return"";Ho=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(_){var l=_}Reflect.construct(n,[],e)}else{try{e.call()}catch(_){l=_}n.call(e.prototype)}else{try{throw Error()}catch(_){l=_}n()}}catch(_){if(_&&l&&typeof _.stack==="string"){for(var r=_.stack.split(`
`),u=l.stack.split(`
`),o=r.length-1,c=u.length-1;1<=o&&0<=c&&r[o]!==u[c];)c--;for(;1<=o&&0<=c;o--,c--)if(r[o]!==u[c]){if(o!==1||c!==1)do if(o--,c--,0>c||r[o]!==u[c]){var p=`
`+r[o].replace(" at new "," at ");return n.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",n.displayName)),p}while(1<=o&&0<=c);break}}}finally{Ho=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?dr(n):""}function hh(n){switch(n.tag){case 5:return dr(n.type);case 16:return dr("Lazy");case 13:return dr("Suspense");case 19:return dr("SuspenseList");case 0:case 2:case 15:return n=Ko(n.type,!1),n;case 11:return n=Ko(n.type.render,!1),n;case 1:return n=Ko(n.type,!0),n;default:return""}}function of(n){if(n==null)return null;if(typeof n==="function")return n.displayName||n.name||null;if(typeof n==="string")return n;switch(n){case hl:return"Fragment";case vl:return"Portal";case lf:return"Profiler";case na:return"StrictMode";case rf:return"Suspense";case uf:return"SuspenseList"}if(typeof n==="object")switch(n.$$typeof){case bd:return(n.displayName||"Context")+".Consumer";case xd:return(n._context.displayName||"Context")+".Provider";case ea:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ta:return e=n.displayName||null,e!==null?e:of(n.type)||"Memo";case vt:e=n._payload,n=n._init;try{return of(n(e))}catch(t){}}return null}function mh(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return of(e);case 8:return e===na?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e==="function")return e.displayName||e.name||null;if(typeof e==="string")return e}return null}function Ft(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function e1(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function kh(n){var e=e1(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),l=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get==="function"&&typeof t.set==="function"){var{get:r,set:u}=t;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){l=""+o,u.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return l},setValue:function(o){l=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function $u(n){n._valueTracker||(n._valueTracker=kh(n))}function t1(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return n&&(l=e1(n)?n.checked?"true":"false":n.value),n=l,n!==t?(e.setValue(n),!0):!1}function ei(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch(e){return n.body}}function ff(n,e){var t=e.checked;return Un({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t!=null?t:n._wrapperState.initialChecked})}function y0(n,e){var t=e.defaultValue==null?"":e.defaultValue,l=e.checked!=null?e.checked:e.defaultChecked;t=Ft(e.value!=null?e.value:t),n._wrapperState={initialChecked:l,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function l1(n,e){e=e.checked,e!=null&&bf(n,"checked",e,!1)}function af(n,e){l1(n,e);var t=Ft(e.value),l=e.type;if(t!=null)if(l==="number"){if(t===0&&n.value===""||n.value!=t)n.value=""+t}else n.value!==""+t&&(n.value=""+t);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?df(n,e.type,t):e.hasOwnProperty("defaultValue")&&df(n,e.type,Ft(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function j0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var l=e.type;if(!(l!=="submit"&&l!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function df(n,e,t){if(e!=="number"||ei(n.ownerDocument)!==n)t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t)}function Cl(n,e,t,l){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&l&&(n[t].defaultSelected=!0)}else{t=""+Ft(t),e=null;for(r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,l&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function cf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(J(91));return Un({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function R0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(J(92));if(cr(t)){if(1<t.length)throw Error(J(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Ft(t)}}function r1(n,e){var t=Ft(e.value),l=Ft(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),l!=null&&(n.defaultValue=""+l)}function x0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function u1(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function sf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?u1(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}function Fr(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}function o1(n,e,t){return e==null||typeof e==="boolean"||e===""?"":t||typeof e!=="number"||e===0||_r.hasOwnProperty(n)&&_r[n]?(""+e).trim():e+"px"}function f1(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var l=t.indexOf("--")===0,r=o1(t,e[t],l);t==="float"&&(t="cssFloat"),l?n.setProperty(t,r):n[t]=r}}function pf(n,e){if(e){if(Nh[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(J(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(J(60));if(typeof e.dangerouslySetInnerHTML!=="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(J(61))}if(e.style!=null&&typeof e.style!=="object")throw Error(J(62))}}function vf(n,e){if(n.indexOf("-")===-1)return typeof e.is==="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}function la(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}function b0(n){if(n=Ir(n)){if(typeof mf!=="function")throw Error(J(280));var e=n.stateNode;e&&(e=Ui(e),mf(n.stateNode,n.type,e))}}function a1(n){Dl?Fl?Fl.push(n):Fl=[n]:Dl=n}function d1(){if(Dl){var n=Dl,e=Fl;if(Fl=Dl=null,b0(n),e)for(n=0;n<e.length;n++)b0(e[n])}}function c1(n,e){return n(e)}function s1(){}function p1(n,e,t){if(Bo)return n(e,t);Bo=!0;try{return c1(n,e,t)}finally{if(Bo=!1,Dl!==null||Fl!==null)s1(),d1()}}function Ur(n,e){var t=n.stateNode;if(t===null)return null;var l=Ui(t);if(l===null)return null;t=l[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break n;default:n=!1}if(n)return null;if(t&&typeof t!=="function")throw Error(J(231,e,typeof t));return t}function gh(n,e,t,l,r,u,o,c,p){var _=Array.prototype.slice.call(arguments,3);try{e.apply(t,_)}catch(z){this.onError(z)}}function Eh(n,e,t,l,r,u,o,c,p){Nr=!1,ti=null,gh.apply(Sh,arguments)}function wh(n,e,t,l,r,u,o,c,p){if(Eh.apply(this,arguments),Nr){if(Nr){var _=ti;Nr=!1,ti=null}else throw Error(J(198));li||(li=!0,_f=_)}}function rl(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function v1(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function nd(n){if(rl(n)!==n)throw Error(J(188))}function Lh(n){var e=n.alternate;if(!e){if(e=rl(n),e===null)throw Error(J(188));return e!==n?null:n}for(var t=n,l=e;;){var r=t.return;if(r===null)break;var u=r.alternate;if(u===null){if(l=r.return,l!==null){t=l;continue}break}if(r.child===u.child){for(u=r.child;u;){if(u===t)return nd(r),n;if(u===l)return nd(r),e;u=u.sibling}throw Error(J(188))}if(t.return!==l.return)t=r,l=u;else{for(var o=!1,c=r.child;c;){if(c===t){o=!0,t=r,l=u;break}if(c===l){o=!0,l=r,t=u;break}c=c.sibling}if(!o){for(c=u.child;c;){if(c===t){o=!0,t=u,l=r;break}if(c===l){o=!0,l=u,t=r;break}c=c.sibling}if(!o)throw Error(J(189))}}if(t.alternate!==l)throw Error(J(190))}if(t.tag!==3)throw Error(J(188));return t.stateNode.current===t?n:e}function h1(n){return n=Lh(n),n!==null?m1(n):null}function m1(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=m1(n);if(e!==null)return e;n=n.sibling}return null}function Uh(n){if(ye&&typeof ye.onCommitFiberRoot==="function")try{ye.onCommitFiberRoot(zi,n,void 0,(n.current.flags&128)===128)}catch(e){}}function Qh(n){return n>>>=0,n===0?32:31-($h(n)/Mh|0)|0}function sr(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ui(n,e){var t=n.pendingLanes;if(t===0)return 0;var l=0,r=n.suspendedLanes,u=n.pingedLanes,o=t&268435455;if(o!==0){var c=o&~r;c!==0?l=sr(c):(u&=o,u!==0&&(l=sr(u)))}else o=t&~r,o!==0?l=sr(o):u!==0&&(l=sr(u));if(l===0)return 0;if(e!==0&&e!==l&&(e&r)===0&&(r=l&-l,u=e&-e,r>=u||r===16&&(u&4194240)!==0))return e;if((l&4)!==0&&(l|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=l;0<e;)t=31-He(e),r=1<<t,l|=n[t],e&=~r;return l}function Th(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5000;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ph(n,e){for(var{suspendedLanes:t,pingedLanes:l,expirationTimes:r,pendingLanes:u}=n;0<u;){var o=31-He(u),c=1<<o,p=r[o];if(p===-1){if((c&t)===0||(c&l)!==0)r[o]=Th(c,e)}else p<=e&&(n.expiredLanes|=c);u&=~c}}function Nf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function g1(){var n=Qu;return Qu<<=1,(Qu&4194240)===0&&(Qu=64),n}function Jo(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Xr(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-He(e),n[e]=t}function Vh(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-He(t),u=1<<r;e[r]=0,l[r]=-1,n[r]=-1,t&=~u}}function ua(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var l=31-He(t),r=1<<l;r&e|n[l]&e&&(n[l]|=e),t&=~r}}function S1(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}function td(n,e){switch(n){case"focusin":case"focusout":gt=null;break;case"dragenter":case"dragleave":St=null;break;case"mouseover":case"mouseout":Et=null;break;case"pointerover":case"pointerout":$r.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mr.delete(e.pointerId)}}function rr(n,e,t,l,r,u){if(n===null||n.nativeEvent!==u)return n={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:u,targetContainers:[r]},e!==null&&(e=Ir(e),e!==null&&ia(e)),n;return n.eventSystemFlags|=l,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n}function Kh(n,e,t,l,r){switch(e){case"focusin":return gt=rr(gt,n,e,t,l,r),!0;case"dragenter":return St=rr(St,n,e,t,l,r),!0;case"mouseover":return Et=rr(Et,n,e,t,l,r),!0;case"pointerover":var u=r.pointerId;return $r.set(u,rr($r.get(u)||null,n,e,t,l,r)),!0;case"gotpointercapture":return u=r.pointerId,Mr.set(u,rr(Mr.get(u)||null,n,e,t,l,r)),!0}return!1}function C1(n){var e=Yt(n.target);if(e!==null){var t=rl(e);if(t!==null){if(e=t.tag,e===13){if(e=v1(t),e!==null){n.blockedOn=e,z1(n.priority,function(){w1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Xu(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Sf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var l=new t.constructor(t.type,t);hf=l,t.target.dispatchEvent(l),hf=null}else return e=Ir(t),e!==null&&ia(e),n.blockedOn=t,!1;e.shift()}return!0}function ld(n,e,t){Xu(n)&&t.delete(e)}function Bh(){gf=!1,gt!==null&&Xu(gt)&&(gt=null),St!==null&&Xu(St)&&(St=null),Et!==null&&Xu(Et)&&(Et=null),$r.forEach(ld),Mr.forEach(ld)}function ur(n,e){n.blockedOn===e&&(n.blockedOn=null,gf||(gf=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,Bh)))}function Qr(n){function e(r){return ur(r,n)}if(0<Pu.length){ur(Pu[0],n);for(var t=1;t<Pu.length;t++){var l=Pu[t];l.blockedOn===n&&(l.blockedOn=null)}}gt!==null&&ur(gt,n),St!==null&&ur(St,n),Et!==null&&ur(Et,n),$r.forEach(e),Mr.forEach(e);for(t=0;t<mt.length;t++)l=mt[t],l.blockedOn===n&&(l.blockedOn=null);for(;0<mt.length&&(t=mt[0],t.blockedOn===null);)C1(t),t.blockedOn===null&&mt.shift()}function Jh(n,e,t,l){var r=hn,u=Ul.transition;Ul.transition=null;try{hn=1,oa(n,e,t,l)}finally{hn=r,Ul.transition=u}}function Oh(n,e,t,l){var r=hn,u=Ul.transition;Ul.transition=null;try{hn=4,oa(n,e,t,l)}finally{hn=r,Ul.transition=u}}function oa(n,e,t,l){if(ii){var r=Sf(n,e,t,l);if(r===null)Ao(n,e,l,oi,t),td(n,l);else if(Kh(r,n,e,t,l))l.stopPropagation();else if(td(n,l),e&4&&-1<Hh.indexOf(n)){for(;r!==null;){var u=Ir(r);if(u!==null&&E1(u),u=Sf(n,e,t,l),u===null&&Ao(n,e,l,oi,t),u===r)break;r=u}r!==null&&l.stopPropagation()}else Ao(n,e,l,null,t)}}function Sf(n,e,t,l){if(oi=null,n=la(l),n=Yt(n),n!==null)if(e=rl(n),e===null)n=null;else if(t=e.tag,t===13){if(n=v1(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return oi=n,null}function D1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Dh()){case ra:return 1;case _1:return 4;case ri:case Fh:return 16;case N1:return 536870912;default:return 16}default:return 16}}function F1(){if(Au)return Au;var n,e=fa,t=e.length,l,r="value"in _t?_t.value:_t.textContent,u=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(l=1;l<=o&&e[t-l]===r[u-l];l++);return Au=r.slice(n,1<l?1-l:void 0)}function Iu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Vu(){return!0}function rd(){return!1}function ve(n){function e(t,l,r,u,o){this._reactName=t,this._targetInst=r,this.type=l,this.nativeEvent=u,this.target=o,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(t=n[c],this[c]=t?t(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Vu:rd,this.isPropagationStopped=rd,this}return Un(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!=="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Vu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!=="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Vu)},persist:function(){},isPersistent:Vu}),e}function bh(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=xh[n])?!!e[n]:!1}function da(){return bh}function $1(n,e){switch(n){case"keyup":return a2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M1(n){return n=n.detail,typeof n==="object"&&"data"in n?n.data:null}function c2(n,e){switch(n){case"compositionend":return M1(e);case"keypress":if(e.which!==32)return null;return ad=!0,fd;case"textInput":return n=e.data,n===fd&&ad?null:n;default:return null}}function s2(n,e){if(ml)return n==="compositionend"||!ca&&$1(n,e)?(n=F1(),Au=fa=_t=null,ml=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return U1&&e.locale!=="ko"?null:e.data;default:return null}}function dd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!p2[n.type]:e==="textarea"?!0:!1}function Q1(n,e,t,l){a1(l),e=fi(e,"onChange"),0<e.length&&(t=new aa("onChange","change",null,t,l),n.push({event:t,listeners:e}))}function v2(n){Z1(n,0)}function Di(n){var e=Nl(n);if(t1(e))return n}function h2(n,e){if(n==="change")return e}function cd(){Sr&&(Sr.detachEvent("onpropertychange",P1),Tr=Sr=null)}function P1(n){if(n.propertyName==="value"&&Di(Tr)){var e=[];Q1(e,Tr,n,la(n)),p1(v2,e)}}function m2(n,e,t){n==="focusin"?(cd(),Sr=e,Tr=t,Sr.attachEvent("onpropertychange",P1)):n==="focusout"&&cd()}function k2(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Di(Tr)}function _2(n,e){if(n==="click")return Di(e)}function N2(n,e){if(n==="input"||n==="change")return Di(e)}function g2(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}function Pr(n,e){if(Be(n,e))return!0;if(typeof n!=="object"||n===null||typeof e!=="object"||e===null)return!1;var t=Object.keys(n),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var r=t[l];if(!tf.call(e,r)||!Be(n[r],e[r]))return!1}return!0}function sd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function pd(n,e){var t=sd(n);n=0;for(var l;t;){if(t.nodeType===3){if(l=n+t.textContent.length,n<=e&&l>=e)return{node:t,offset:e-n};n=l}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=sd(t)}}function V1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?V1(n,e.parentNode):("contains"in n)?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function H1(){for(var n=window,e=ei();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href==="string"}catch(l){t=!1}if(t)n=e.contentWindow;else break;e=ei(n.document)}return e}function sa(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function S2(n){var e=H1(),t=n.focusedElem,l=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&V1(t.ownerDocument.documentElement,t)){if(l!==null&&sa(t)){if(e=l.start,n=l.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,u=Math.min(l.start,r);l=l.end===void 0?u:Math.min(l.end,r),!n.extend&&u>l&&(r=l,l=u,u=r),r=pd(t,u);var o=pd(t,l);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),u>l?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}e=[];for(n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});typeof t.focus==="function"&&t.focus();for(t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}function vd(n,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;wf||kl==null||kl!==ei(l)||(l=kl,("selectionStart"in l)&&sa(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Er&&Pr(Er,l)||(Er=l,l=fi(Ef,"onSelect"),0<l.length&&(e=new aa("onSelect","select",null,e,t),n.push({event:e,listeners:l}),e.target=kl)))}function Hu(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}function Fi(n){if(Zo[n])return Zo[n];if(!_l[n])return n;var e=_l[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in K1)return Zo[n]=e[t];return n}function $t(n,e){G1.set(n,e),ll(e,[n])}function md(n,e,t){var l=n.type||"unknown-event";n.currentTarget=t,wh(l,e,void 0,n),n.currentTarget=null}function Z1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var l=n[t],r=l.event;l=l.listeners;n:{var u=void 0;if(e)for(var o=l.length-1;0<=o;o--){var c=l[o],p=c.instance,_=c.currentTarget;if(c=c.listener,p!==u&&r.isPropagationStopped())break n;md(r,c,_),u=p}else for(o=0;o<l.length;o++){if(c=l[o],p=c.instance,_=c.currentTarget,c=c.listener,p!==u&&r.isPropagationStopped())break n;md(r,c,_),u=p}}}if(li)throw n=_f,li=!1,_f=null,n}function Nn(n,e){var t=e[$f];t===void 0&&(t=e[$f]=new Set);var l=n+"__bubble";t.has(l)||(X1(e,n,2,!1),t.add(l))}function Xo(n,e,t){var l=0;e&&(l|=4),X1(t,n,l,e)}function Vr(n){if(!n[Ku]){n[Ku]=!0,Rd.forEach(function(t){t!=="selectionchange"&&(w2.has(t)||Xo(t,!1,n),Xo(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ku]||(e[Ku]=!0,Xo("selectionchange",!1,e))}}function X1(n,e,t,l){switch(D1(e)){case 1:var r=Jh;break;case 4:r=Oh;break;default:r=oa}t=r.bind(null,e,t,n),r=void 0,!kf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),l?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Ao(n,e,t,l,r){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)n:for(;;){if(l===null)return;var o=l.tag;if(o===3||o===4){var c=l.stateNode.containerInfo;if(c===r||c.nodeType===8&&c.parentNode===r)break;if(o===4)for(o=l.return;o!==null;){var p=o.tag;if(p===3||p===4){if(p=o.stateNode.containerInfo,p===r||p.nodeType===8&&p.parentNode===r)return}o=o.return}for(;c!==null;){if(o=Yt(c),o===null)return;if(p=o.tag,p===5||p===6){l=u=o;continue n}c=c.parentNode}}l=l.return}p1(function(){var _=u,z=la(t),C=[];n:{var N=G1.get(n);if(N!==void 0){var P=aa,S=n;switch(n){case"keypress":if(Iu(t)===0)break n;case"keydown":case"keyup":P=e2;break;case"focusin":S="focus",P=Go;break;case"focusout":S="blur",P=Go;break;case"beforeblur":case"afterblur":P=Go;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":P=ud;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":P=Zh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":P=r2;break;case B1:case J1:case O1:P=Ih;break;case W1:P=i2;break;case"scroll":P=Wh;break;case"wheel":P=f2;break;case"copy":case"cut":case"paste":P=qh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":P=od}var i=(e&4)!==0,v=!i&&n==="scroll",h=i?N!==null?N+"Capture":null:N;i=[];for(var m=_,E;m!==null;){E=m;var F=E.stateNode;if(E.tag===5&&F!==null&&(E=F,h!==null&&(F=Ur(m,h),F!=null&&i.push(Hr(m,F,E)))),v)break;m=m.return}0<i.length&&(N=new P(N,S,null,t,z),C.push({event:N,listeners:i}))}}if((e&7)===0){n:{if(N=n==="mouseover"||n==="pointerover",P=n==="mouseout"||n==="pointerout",N&&t!==hf&&(S=t.relatedTarget||t.fromElement)&&(Yt(S)||S[it]))break n;if(P||N){if(N=z.window===z?z:(N=z.ownerDocument)?N.defaultView||N.parentWindow:window,P){if(S=t.relatedTarget||t.toElement,P=_,S=S?Yt(S):null,S!==null&&(v=rl(S),S!==v||S.tag!==5&&S.tag!==6))S=null}else P=null,S=_;if(P!==S){if(i=ud,F="onMouseLeave",h="onMouseEnter",m="mouse",n==="pointerout"||n==="pointerover")i=od,F="onPointerLeave",h="onPointerEnter",m="pointer";if(v=P==null?N:Nl(P),E=S==null?N:Nl(S),N=new i(F,m+"leave",P,t,z),N.target=v,N.relatedTarget=E,F=null,Yt(z)===_&&(i=new i(h,m+"enter",S,t,z),i.target=E,i.relatedTarget=v,F=i),v=F,P&&S)e:{i=P,h=S,m=0;for(E=i;E;E=sl(E))m++;E=0;for(F=h;F;F=sl(F))E++;for(;0<m-E;)i=sl(i),m--;for(;0<E-m;)h=sl(h),E--;for(;m--;){if(i===h||h!==null&&i===h.alternate)break e;i=sl(i),h=sl(h)}i=null}else i=null;P!==null&&kd(C,N,P,i,!1),S!==null&&v!==null&&kd(C,v,S,i,!0)}}}n:{if(N=_?Nl(_):window,P=N.nodeName&&N.nodeName.toLowerCase(),P==="select"||P==="input"&&N.type==="file")var V=h2;else if(dd(N))if(T1)V=N2;else{V=k2;var B=m2}else(P=N.nodeName)&&P.toLowerCase()==="input"&&(N.type==="checkbox"||N.type==="radio")&&(V=_2);if(V&&(V=V(n,_))){Q1(C,V,t,z);break n}B&&B(n,N,_),n==="focusout"&&(B=N._wrapperState)&&B.controlled&&N.type==="number"&&df(N,"number",N.value)}switch(B=_?Nl(_):window,n){case"focusin":if(dd(B)||B.contentEditable==="true")kl=B,Ef=_,Er=null;break;case"focusout":Er=Ef=kl=null;break;case"mousedown":wf=!0;break;case"contextmenu":case"mouseup":case"dragend":wf=!1,vd(C,t,z);break;case"selectionchange":if(E2)break;case"keydown":case"keyup":vd(C,t,z)}var G;if(ca)n:{switch(n){case"compositionstart":var I="onCompositionStart";break n;case"compositionend":I="onCompositionEnd";break n;case"compositionupdate":I="onCompositionUpdate";break n}I=void 0}else ml?$1(n,t)&&(I="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(I="onCompositionStart");if(I&&(U1&&t.locale!=="ko"&&(ml||I!=="onCompositionStart"?I==="onCompositionEnd"&&ml&&(G=F1()):(_t=z,fa=("value"in _t)?_t.value:_t.textContent,ml=!0)),B=fi(_,I),0<B.length&&(I=new id(I,n,null,t,z),C.push({event:I,listeners:B}),G?I.data=G:(G=M1(t),G!==null&&(I.data=G)))),G=d2?c2(n,t):s2(n,t))_=fi(_,"onBeforeInput"),0<_.length&&(z=new id("onBeforeInput","beforeinput",null,t,z),C.push({event:z,listeners:_}),z.data=G)}Z1(C,e)})}function Hr(n,e,t){return{instance:n,listener:e,currentTarget:t}}function fi(n,e){for(var t=e+"Capture",l=[];n!==null;){var r=n,u=r.stateNode;r.tag===5&&u!==null&&(r=u,u=Ur(n,t),u!=null&&l.unshift(Hr(n,u,r)),u=Ur(n,e),u!=null&&l.push(Hr(n,u,r))),n=n.return}return l}function sl(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n?n:null}function kd(n,e,t,l,r){for(var u=e._reactName,o=[];t!==null&&t!==l;){var c=t,p=c.alternate,_=c.stateNode;if(p!==null&&p===l)break;c.tag===5&&_!==null&&(c=_,r?(p=Ur(t,u),p!=null&&o.unshift(Hr(t,p,c))):r||(p=Ur(t,u),p!=null&&o.push(Hr(t,p,c)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}function _d(n){return(typeof n==="string"?n:""+n).replace(L2,`
`).replace(z2,"")}function Bu(n,e,t){if(e=_d(e),_d(n)!==e&&t)throw Error(J(425))}function ai(){}function Ff(n,e){return n==="textarea"||n==="noscript"||typeof e.children==="string"||typeof e.children==="number"||typeof e.dangerouslySetInnerHTML==="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}function F2(n){setTimeout(function(){throw n})}function Io(n,e){var t=e,l=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(l===0){n.removeChild(r),Qr(e);return}l--}else t!=="$"&&t!=="$?"&&t!=="$!"||l++;t=r}while(t);Qr(e)}function wt(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function gd(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}function Yt(n){var e=n[qe];if(e)return e;for(var t=n.parentNode;t;){if(e=t[it]||t[qe]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=gd(n);n!==null;){if(t=n[qe])return t;n=gd(n)}return e}n=t,t=n.parentNode}return null}function Ir(n){return n=n[qe]||n[it],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Nl(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(J(33))}function Ui(n){return n[Kr]||null}function Mt(n){return{current:n}}function gn(n){0>gl||(n.current=Mf[gl],Mf[gl]=null,gl--)}function kn(n,e){gl++,Mf[gl]=n.current,n.current=e}function Tl(n,e){var t=n.type.contextTypes;if(!t)return Ut;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===e)return l.__reactInternalMemoizedMaskedChildContext;var r={},u;for(u in t)r[u]=e[u];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function fe(n){return n=n.childContextTypes,n!==null&&n!==void 0}function di(){gn(oe),gn(yn)}function Sd(n,e,t){if(yn.current!==Ut)throw Error(J(168));kn(yn,e),kn(oe,t)}function A1(n,e,t){var l=n.stateNode;if(e=e.childContextTypes,typeof l.getChildContext!=="function")return t;l=l.getChildContext();for(var r in l)if(!(r in e))throw Error(J(108,mh(n)||"Unknown",r));return Un({},t,l)}function ci(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ut,xt=yn.current,kn(yn,n),kn(oe,oe.current),!0}function Ed(n,e,t){var l=n.stateNode;if(!l)throw Error(J(169));t?(n=A1(n,e,xt),l.__reactInternalMemoizedMergedChildContext=n,gn(oe),gn(yn),kn(yn,n)):gn(oe),kn(oe,t)}function I1(n){et===null?et=[n]:et.push(n)}function M2(n){$i=!0,I1(n)}function Qt(){if(!Yo&&et!==null){Yo=!0;var n=0,e=hn;try{var t=et;for(hn=1;n<t.length;n++){var l=t[n];do l=l(!0);while(l!==null)}et=null,$i=!1}catch(r){throw et!==null&&(et=et.slice(n+1)),k1(ra,Qt),r}finally{hn=e,Yo=!1}}return null}function At(n,e){Sl[El++]=pi,Sl[El++]=si,si=n,pi=e}function Y1(n,e,t){Ee[we++]=tt,Ee[we++]=lt,Ee[we++]=bt,bt=n;var l=tt;n=lt;var r=32-He(l)-1;l&=~(1<<r),t+=1;var u=32-He(e)+r;if(30<u){var o=r-r%5;u=(l&(1<<o)-1).toString(32),l>>=o,r-=o,tt=1<<32-He(e)+r|t<<r|l,lt=u+n}else tt=1<<u|t<<r|l,lt=n}function pa(n){n.return!==null&&(At(n,1),Y1(n,1,0))}function va(n){for(;n===si;)si=Sl[--El],Sl[El]=null,pi=Sl[--El],Sl[El]=null;for(;n===bt;)bt=Ee[--we],Ee[we]=null,lt=Ee[--we],Ee[we]=null,tt=Ee[--we],Ee[we]=null}function q1(n,e){var t=Le(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function wd(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,pe=n,se=wt(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,pe=n,se=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=bt!==null?{id:tt,overflow:lt}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Le(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,pe=n,se=null,!0):!1;default:return!1}}function Qf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Tf(n){if(Ln){var e=se;if(e){var t=e;if(!wd(n,e)){if(Qf(n))throw Error(J(418));e=wt(t.nextSibling);var l=pe;e&&wd(n,e)?q1(l,t):(n.flags=n.flags&-4097|2,Ln=!1,pe=n)}}else{if(Qf(n))throw Error(J(418));n.flags=n.flags&-4097|2,Ln=!1,pe=n}}}function Ld(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;pe=n}function Ju(n){if(n!==pe)return!1;if(!Ln)return Ld(n),Ln=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Ff(n.type,n.memoizedProps)),e&&(e=se)){if(Qf(n))throw y1(),Error(J(418));for(;e;)q1(n,e),e=wt(e.nextSibling)}if(Ld(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(J(317));n:{n=n.nextSibling;for(e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){se=wt(n.nextSibling);break n}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}se=null}}else se=pe?wt(n.stateNode.nextSibling):null;return!0}function y1(){for(var n=se;n;)n=wt(n.nextSibling)}function Pl(){se=pe=null,Ln=!1}function ha(n){Ve===null?Ve=[n]:Ve.push(n)}function or(n,e,t){if(n=t.ref,n!==null&&typeof n!=="function"&&typeof n!=="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(J(309));var l=t.stateNode}if(!l)throw Error(J(147,n));var r=l,u=""+n;if(e!==null&&e.ref!==null&&typeof e.ref==="function"&&e.ref._stringRef===u)return e.ref;return e=function(o){var c=r.refs;o===null?delete c[u]:c[u]=o},e._stringRef=u,e}if(typeof n!=="string")throw Error(J(284));if(!t._owner)throw Error(J(290,n))}return n}function Ou(n,e){throw n=Object.prototype.toString.call(e),Error(J(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function zd(n){var e=n._init;return e(n._payload)}function j1(n){function e(h,m){if(n){var E=h.deletions;E===null?(h.deletions=[m],h.flags|=16):E.push(m)}}function t(h,m){if(!n)return null;for(;m!==null;)e(h,m),m=m.sibling;return null}function l(h,m){for(h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function r(h,m){return h=Dt(h,m),h.index=0,h.sibling=null,h}function u(h,m,E){if(h.index=E,!n)return h.flags|=1048576,m;if(E=h.alternate,E!==null)return E=E.index,E<m?(h.flags|=2,m):E;return h.flags|=2,m}function o(h){return n&&h.alternate===null&&(h.flags|=2),h}function c(h,m,E,F){if(m===null||m.tag!==6)return m=nf(E,h.mode,F),m.return=h,m;return m=r(m,E),m.return=h,m}function p(h,m,E,F){var V=E.type;if(V===hl)return z(h,m,E.props.children,F,E.key);if(m!==null&&(m.elementType===V||typeof V==="object"&&V!==null&&V.$$typeof===vt&&zd(V)===m.type))return F=r(m,E.props),F.ref=or(h,m,E),F.return=h,F;return F=ni(E.type,E.key,E.props,null,h.mode,F),F.ref=or(h,m,E),F.return=h,F}function _(h,m,E,F){if(m===null||m.tag!==4||m.stateNode.containerInfo!==E.containerInfo||m.stateNode.implementation!==E.implementation)return m=ef(E,h.mode,F),m.return=h,m;return m=r(m,E.children||[]),m.return=h,m}function z(h,m,E,F,V){if(m===null||m.tag!==7)return m=Rt(E,h.mode,F,V),m.return=h,m;return m=r(m,E),m.return=h,m}function C(h,m,E){if(typeof m==="string"&&m!==""||typeof m==="number")return m=nf(""+m,h.mode,E),m.return=h,m;if(typeof m==="object"&&m!==null){switch(m.$$typeof){case Uu:return E=ni(m.type,m.key,m.props,null,h.mode,E),E.ref=or(h,null,m),E.return=h,E;case vl:return m=ef(m,h.mode,E),m.return=h,m;case vt:var F=m._init;return C(h,F(m._payload),E)}if(cr(m)||lr(m))return m=Rt(m,h.mode,E,null),m.return=h,m;Ou(h,m)}return null}function N(h,m,E,F){var V=m!==null?m.key:null;if(typeof E==="string"&&E!==""||typeof E==="number")return V!==null?null:c(h,m,""+E,F);if(typeof E==="object"&&E!==null){switch(E.$$typeof){case Uu:return E.key===V?p(h,m,E,F):null;case vl:return E.key===V?_(h,m,E,F):null;case vt:return V=E._init,N(h,m,V(E._payload),F)}if(cr(E)||lr(E))return V!==null?null:z(h,m,E,F,null);Ou(h,E)}return null}function P(h,m,E,F,V){if(typeof F==="string"&&F!==""||typeof F==="number")return h=h.get(E)||null,c(m,h,""+F,V);if(typeof F==="object"&&F!==null){switch(F.$$typeof){case Uu:return h=h.get(F.key===null?E:F.key)||null,p(m,h,F,V);case vl:return h=h.get(F.key===null?E:F.key)||null,_(m,h,F,V);case vt:var B=F._init;return P(h,m,E,B(F._payload),V)}if(cr(F)||lr(F))return h=h.get(E)||null,z(m,h,F,V,null);Ou(m,F)}return null}function S(h,m,E,F){for(var V=null,B=null,G=m,I=m=0,cn=null;G!==null&&I<E.length;I++){G.index>I?(cn=G,G=null):cn=G.sibling;var Q=N(h,G,E[I],F);if(Q===null){G===null&&(G=cn);break}n&&G&&Q.alternate===null&&e(h,G),m=u(Q,m,I),B===null?V=Q:B.sibling=Q,B=Q,G=cn}if(I===E.length)return t(h,G),Ln&&At(h,I),V;if(G===null){for(;I<E.length;I++)G=C(h,E[I],F),G!==null&&(m=u(G,m,I),B===null?V=G:B.sibling=G,B=G);return Ln&&At(h,I),V}for(G=l(h,G);I<E.length;I++)cn=P(G,h,I,E[I],F),cn!==null&&(n&&cn.alternate!==null&&G.delete(cn.key===null?I:cn.key),m=u(cn,m,I),B===null?V=cn:B.sibling=cn,B=cn);return n&&G.forEach(function(tn){return e(h,tn)}),Ln&&At(h,I),V}function i(h,m,E,F){var V=lr(E);if(typeof V!=="function")throw Error(J(150));if(E=V.call(E),E==null)throw Error(J(151));for(var B=V=null,G=m,I=m=0,cn=null,Q=E.next();G!==null&&!Q.done;I++,Q=E.next()){G.index>I?(cn=G,G=null):cn=G.sibling;var tn=N(h,G,Q.value,F);if(tn===null){G===null&&(G=cn);break}n&&G&&tn.alternate===null&&e(h,G),m=u(tn,m,I),B===null?V=tn:B.sibling=tn,B=tn,G=cn}if(Q.done)return t(h,G),Ln&&At(h,I),V;if(G===null){for(;!Q.done;I++,Q=E.next())Q=C(h,Q.value,F),Q!==null&&(m=u(Q,m,I),B===null?V=Q:B.sibling=Q,B=Q);return Ln&&At(h,I),V}for(G=l(h,G);!Q.done;I++,Q=E.next())Q=P(G,h,I,Q.value,F),Q!==null&&(n&&Q.alternate!==null&&G.delete(Q.key===null?I:Q.key),m=u(Q,m,I),B===null?V=Q:B.sibling=Q,B=Q);return n&&G.forEach(function(rn){return e(h,rn)}),Ln&&At(h,I),V}function v(h,m,E,F){if(typeof E==="object"&&E!==null&&E.type===hl&&E.key===null&&(E=E.props.children),typeof E==="object"&&E!==null){switch(E.$$typeof){case Uu:n:{for(var V=E.key,B=m;B!==null;){if(B.key===V){if(V=E.type,V===hl){if(B.tag===7){t(h,B.sibling),m=r(B,E.props.children),m.return=h,h=m;break n}}else if(B.elementType===V||typeof V==="object"&&V!==null&&V.$$typeof===vt&&zd(V)===B.type){t(h,B.sibling),m=r(B,E.props),m.ref=or(h,B,E),m.return=h,h=m;break n}t(h,B);break}else e(h,B);B=B.sibling}E.type===hl?(m=Rt(E.props.children,h.mode,F,E.key),m.return=h,h=m):(F=ni(E.type,E.key,E.props,null,h.mode,F),F.ref=or(h,m,E),F.return=h,h=F)}return o(h);case vl:n:{for(B=E.key;m!==null;){if(m.key===B)if(m.tag===4&&m.stateNode.containerInfo===E.containerInfo&&m.stateNode.implementation===E.implementation){t(h,m.sibling),m=r(m,E.children||[]),m.return=h,h=m;break n}else{t(h,m);break}else e(h,m);m=m.sibling}m=ef(E,h.mode,F),m.return=h,h=m}return o(h);case vt:return B=E._init,v(h,m,B(E._payload),F)}if(cr(E))return S(h,m,E,F);if(lr(E))return i(h,m,E,F);Ou(h,E)}return typeof E==="string"&&E!==""||typeof E==="number"?(E=""+E,m!==null&&m.tag===6?(t(h,m.sibling),m=r(m,E),m.return=h,h=m):(t(h,m),m=nf(E,h.mode,F),m.return=h,h=m),o(h)):t(h,m)}return v}function ka(){ma=wl=hi=null}function _a(n){var e=vi.current;gn(vi),n._currentValue=e}function Pf(n,e,t){for(;n!==null;){var l=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),n===t)break;n=n.return}}function $l(n,e){hi=n,ma=wl=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&e)!==0&&(ie=!0),n.firstContext=null)}function Ce(n){var e=n._currentValue;if(ma!==n)if(n={context:n,memoizedValue:e,next:null},wl===null){if(hi===null)throw Error(J(308));wl=n,hi.dependencies={lanes:0,firstContext:n}}else wl=wl.next=n;return e}function Na(n){qt===null?qt=[n]:qt.push(n)}function x1(n,e,t,l){var r=e.interleaved;return r===null?(t.next=t,Na(e)):(t.next=r.next,r.next=t),e.interleaved=t,ot(n,l)}function ot(n,e){n.lanes|=e;var t=n.alternate;t!==null&&(t.lanes|=e),t=n;for(n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}function ga(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function b1(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function rt(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Lt(n,e,t){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(sn&2)!==0){var r=l.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),l.pending=e,ot(n,t)}return r=l.interleaved,r===null?(e.next=e,Na(l)):(e.next=r.next,r.next=e),l.interleaved=e,ot(n,t)}function qu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var l=e.lanes;l&=n.pendingLanes,t|=l,e.lanes=t,ua(n,t)}}function Cd(n,e){var{updateQueue:t,alternate:l}=n;if(l!==null&&(l=l.updateQueue,t===l)){var r=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};u===null?r=u=o:u=u.next=o,t=t.next}while(t!==null);u===null?r=u=e:u=u.next=e}else r=u=e;t={baseState:l.baseState,firstBaseUpdate:r,lastBaseUpdate:u,shared:l.shared,effects:l.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function mi(n,e,t,l){var r=n.updateQueue;ht=!1;var{firstBaseUpdate:u,lastBaseUpdate:o}=r,c=r.shared.pending;if(c!==null){r.shared.pending=null;var p=c,_=p.next;p.next=null,o===null?u=_:o.next=_,o=p;var z=n.alternate;z!==null&&(z=z.updateQueue,c=z.lastBaseUpdate,c!==o&&(c===null?z.firstBaseUpdate=_:c.next=_,z.lastBaseUpdate=p))}if(u!==null){var C=r.baseState;o=0,z=_=p=null,c=u;do{var{lane:N,eventTime:P}=c;if((l&N)===N){z!==null&&(z=z.next={eventTime:P,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});n:{var S=n,i=c;switch(N=e,P=t,i.tag){case 1:if(S=i.payload,typeof S==="function"){C=S.call(P,C,N);break n}C=S;break n;case 3:S.flags=S.flags&-65537|128;case 0:if(S=i.payload,N=typeof S==="function"?S.call(P,C,N):S,N===null||N===void 0)break n;C=Un({},C,N);break n;case 2:ht=!0}}c.callback!==null&&c.lane!==0&&(n.flags|=64,N=r.effects,N===null?r.effects=[c]:N.push(c))}else P={eventTime:P,lane:N,tag:c.tag,payload:c.payload,callback:c.callback,next:null},z===null?(_=z=P,p=C):z=z.next=P,o|=N;if(c=c.next,c===null)if(c=r.shared.pending,c===null)break;else N=c,c=N.next,N.next=null,r.lastBaseUpdate=N,r.shared.pending=null}while(1);if(z===null&&(p=C),r.baseState=p,r.firstBaseUpdate=_,r.lastBaseUpdate=z,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else u===null&&(r.shared.lanes=0);el|=o,n.lanes=o,n.memoizedState=C}}function Dd(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var l=n[e],r=l.callback;if(r!==null){if(l.callback=null,l=t,typeof r!=="function")throw Error(J(191,r));r.call(l)}}}function yt(n){if(n===Yr)throw Error(J(174));return n}function Sa(n,e){switch(kn(Jr,e),kn(Br,n),kn(je,Yr),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:sf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=sf(e,n)}gn(je),kn(je,e)}function Hl(){gn(je),gn(Br),gn(Jr)}function nc(n){yt(Jr.current);var e=yt(je.current),t=sf(e,n.type);e!==t&&(kn(Br,n),kn(je,t))}function Ea(n){Br.current===n&&(gn(je),gn(Br))}function ki(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}function wa(){for(var n=0;n<qo.length;n++)qo[n]._workInProgressVersionPrimary=null;qo.length=0}function In(){throw Error(J(321))}function La(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Be(n[t],e[t]))return!1;return!0}function za(n,e,t,l,r,u){if(nl=u,Fn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,yu.current=n===null||n.memoizedState===null?K2:B2,n=t(l,r),wr){u=0;do{if(wr=!1,Or=0,25<=u)throw Error(J(301));u+=1,Hn=Pn=null,e.updateQueue=null,yu.current=J2,n=t(l,r)}while(wr)}if(yu.current=Ni,e=Pn!==null&&Pn.next!==null,nl=0,Hn=Pn=Fn=null,_i=!1,e)throw Error(J(300));return n}function Ca(){var n=Or!==0;return Or=0,n}function Ye(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Hn===null?Fn.memoizedState=Hn=n:Hn=Hn.next=n,Hn}function De(){if(Pn===null){var n=Fn.alternate;n=n!==null?n.memoizedState:null}else n=Pn.next;var e=Hn===null?Fn.memoizedState:Hn.next;if(e!==null)Hn=e,Pn=n;else{if(n===null)throw Error(J(310));Pn=n,n={memoizedState:Pn.memoizedState,baseState:Pn.baseState,baseQueue:Pn.baseQueue,queue:Pn.queue,next:null},Hn===null?Fn.memoizedState=Hn=n:Hn=Hn.next=n}return Hn}function Wr(n,e){return typeof e==="function"?e(n):e}function jo(n){var e=De(),t=e.queue;if(t===null)throw Error(J(311));t.lastRenderedReducer=n;var l=Pn,r=l.baseQueue,u=t.pending;if(u!==null){if(r!==null){var o=r.next;r.next=u.next,u.next=o}l.baseQueue=r=u,t.pending=null}if(r!==null){u=r.next,l=l.baseState;var c=o=null,p=null,_=u;do{var z=_.lane;if((nl&z)===z)p!==null&&(p=p.next={lane:0,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null}),l=_.hasEagerState?_.eagerState:n(l,_.action);else{var C={lane:z,action:_.action,hasEagerState:_.hasEagerState,eagerState:_.eagerState,next:null};p===null?(c=p=C,o=l):p=p.next=C,Fn.lanes|=z,el|=z}_=_.next}while(_!==null&&_!==u);p===null?o=l:p.next=c,Be(l,e.memoizedState)||(ie=!0),e.memoizedState=l,e.baseState=o,e.baseQueue=p,t.lastRenderedState=l}if(n=t.interleaved,n!==null){r=n;do u=r.lane,Fn.lanes|=u,el|=u,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Ro(n){var e=De(),t=e.queue;if(t===null)throw Error(J(311));t.lastRenderedReducer=n;var{dispatch:l,pending:r}=t,u=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do u=n(u,o.action),o=o.next;while(o!==r);Be(u,e.memoizedState)||(ie=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),t.lastRenderedState=u}return[u,l]}function ec(){}function tc(n,e){var t=Fn,l=De(),r=e(),u=!Be(l.memoizedState,r);if(u&&(l.memoizedState=r,ie=!0),l=l.queue,Da(uc.bind(null,t,l,n),[n]),l.getSnapshot!==e||u||Hn!==null&&Hn.memoizedState.tag&1){if(t.flags|=2048,Gr(9,rc.bind(null,t,l,r,e),void 0,null),Kn===null)throw Error(J(349));(nl&30)!==0||lc(t,e,r)}return r}function lc(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Fn.updateQueue,e===null?(e={lastEffect:null,stores:null},Fn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function rc(n,e,t,l){e.value=t,e.getSnapshot=l,ic(e)&&oc(n)}function uc(n,e,t){return t(function(){ic(e)&&oc(n)})}function ic(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Be(n,t)}catch(l){return!0}}function oc(n){var e=ot(n,1);e!==null&&Ke(e,n,1,-1)}function Fd(n){var e=Ye();return typeof n==="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wr,lastRenderedState:n},e.queue=n,n=n.dispatch=H2.bind(null,Fn,n),[e.memoizedState,n]}function Gr(n,e,t,l){return n={tag:n,create:e,destroy:t,deps:l,next:null},e=Fn.updateQueue,e===null?(e={lastEffect:null,stores:null},Fn.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(l=t.next,t.next=n,n.next=l,e.lastEffect=n)),n}function fc(){return De().memoizedState}function ju(n,e,t,l){var r=Ye();Fn.flags|=n,r.memoizedState=Gr(1|e,t,void 0,l===void 0?null:l)}function Mi(n,e,t,l){var r=De();l=l===void 0?null:l;var u=void 0;if(Pn!==null){var o=Pn.memoizedState;if(u=o.destroy,l!==null&&La(l,o.deps)){r.memoizedState=Gr(e,t,u,l);return}}Fn.flags|=n,r.memoizedState=Gr(1|e,t,u,l)}function Ud(n,e){return ju(8390656,8,n,e)}function Da(n,e){return Mi(2048,8,n,e)}function ac(n,e){return Mi(4,2,n,e)}function dc(n,e){return Mi(4,4,n,e)}function cc(n,e){if(typeof e==="function")return n=n(),e(n),function(){e(null)};if(e!==null&&e!==void 0)return n=n(),e.current=n,function(){e.current=null}}function sc(n,e,t){return t=t!==null&&t!==void 0?t.concat([n]):null,Mi(4,4,cc.bind(null,e,n),t)}function Fa(){}function pc(n,e){var t=De();e=e===void 0?null:e;var l=t.memoizedState;if(l!==null&&e!==null&&La(e,l[1]))return l[0];return t.memoizedState=[n,e],n}function vc(n,e){var t=De();e=e===void 0?null:e;var l=t.memoizedState;if(l!==null&&e!==null&&La(e,l[1]))return l[0];return n=n(),t.memoizedState=[n,e],n}function hc(n,e,t){if((nl&21)===0)return n.baseState&&(n.baseState=!1,ie=!0),n.memoizedState=t;return Be(t,e)||(t=g1(),Fn.lanes|=t,el|=t,n.baseState=!0),e}function P2(n,e){var t=hn;hn=t!==0&&4>t?t:4,n(!0);var l=yo.transition;yo.transition={};try{n(!1),e()}finally{hn=t,yo.transition=l}}function mc(){return De().memoizedState}function V2(n,e,t){var l=Ct(n);if(t={lane:l,action:t,hasEagerState:!1,eagerState:null,next:null},kc(n))_c(e,t);else if(t=x1(n,e,t,l),t!==null){var r=le();Ke(t,n,l,r),Nc(t,e,l)}}function H2(n,e,t){var l=Ct(n),r={lane:l,action:t,hasEagerState:!1,eagerState:null,next:null};if(kc(n))_c(e,r);else{var u=n.alternate;if(n.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var o=e.lastRenderedState,c=u(o,t);if(r.hasEagerState=!0,r.eagerState=c,Be(c,o)){var p=e.interleaved;p===null?(r.next=r,Na(e)):(r.next=p.next,p.next=r),e.interleaved=r;return}}catch(_){}finally{}t=x1(n,e,r,l),t!==null&&(r=le(),Ke(t,n,l,r),Nc(t,e,l))}}function kc(n){var e=n.alternate;return n===Fn||e!==null&&e===Fn}function _c(n,e){wr=_i=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Nc(n,e,t){if((t&4194240)!==0){var l=e.lanes;l&=n.pendingLanes,t|=l,e.lanes=t,ua(n,t)}}function Te(n,e){if(n&&n.defaultProps){e=Un({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Vf(n,e,t,l){e=n.memoizedState,t=t(l,e),t=t===null||t===void 0?e:Un({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}function $d(n,e,t,l,r,u,o){return n=n.stateNode,typeof n.shouldComponentUpdate==="function"?n.shouldComponentUpdate(l,u,o):e.prototype&&e.prototype.isPureReactComponent?!Pr(t,l)||!Pr(r,u):!0}function gc(n,e,t){var l=!1,r=Ut,u=e.contextType;return typeof u==="object"&&u!==null?u=Ce(u):(r=fe(e)?xt:yn.current,l=e.contextTypes,u=(l=l!==null&&l!==void 0)?Tl(n,r):Ut),e=new e(t,u),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Qi,n.stateNode=e,e._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=u),e}function Md(n,e,t,l){n=e.state,typeof e.componentWillReceiveProps==="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps==="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==n&&Qi.enqueueReplaceState(e,e.state,null)}function Hf(n,e,t,l){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},ga(n);var u=e.contextType;typeof u==="object"&&u!==null?r.context=Ce(u):(u=fe(e)?xt:yn.current,r.context=Tl(n,u)),r.state=n.memoizedState,u=e.getDerivedStateFromProps,typeof u==="function"&&(Vf(n,e,u,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps==="function"||typeof r.getSnapshotBeforeUpdate==="function"||typeof r.UNSAFE_componentWillMount!=="function"&&typeof r.componentWillMount!=="function"||(e=r.state,typeof r.componentWillMount==="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount==="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Qi.enqueueReplaceState(r,r.state,null),mi(n,t,r,l),r.state=n.memoizedState),typeof r.componentDidMount==="function"&&(n.flags|=4194308)}function Kl(n,e){try{var t="",l=e;do t+=hh(l),l=l.return;while(l);var r=t}catch(u){r=`
Error generating stack: `+u.message+`
`+u.stack}return{value:n,source:e,stack:r,digest:null}}function xo(n,e,t){return{value:n,source:null,stack:t!=null?t:null,digest:e!=null?e:null}}function Kf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}function Sc(n,e,t){t=rt(-1,t),t.tag=3,t.payload={element:null};var l=e.value;return t.callback=function(){Si||(Si=!0,Yf=l),Kf(n,e)},t}function Ec(n,e,t){t=rt(-1,t),t.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l==="function"){var r=e.value;t.payload=function(){return l(r)},t.callback=function(){Kf(n,e)}}var u=n.stateNode;return u!==null&&typeof u.componentDidCatch==="function"&&(t.callback=function(){Kf(n,e),typeof l!=="function"&&(zt===null?zt=new Set([this]):zt.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function Qd(n,e,t){var l=n.pingCache;if(l===null){l=n.pingCache=new O2;var r=new Set;l.set(e,r)}else r=l.get(e),r===void 0&&(r=new Set,l.set(e,r));r.has(t)||(r.add(t),n=n4.bind(null,n,e,t),e.then(n,n))}function Td(n){do{var e;if(e=n.tag===13)e=n.memoizedState,e=e!==null?e.dehydrated!==null?!0:!1:!0;if(e)return n;n=n.return}while(n!==null);return null}function Pd(n,e,t,l,r){if((n.mode&1)===0)return n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=rt(-1,1),e.tag=2,Lt(t,e,1))),t.lanes|=1),n;return n.flags|=65536,n.lanes=r,n}function te(n,e,t,l){e.child=n===null?R1(e,null,t,l):Vl(e,n.child,t,l)}function Vd(n,e,t,l,r){t=t.render;var u=e.ref;if($l(e,r),l=za(n,e,t,l,u,r),t=Ca(),n!==null&&!ie)return e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ft(n,e,r);return Ln&&t&&pa(e),e.flags|=1,te(n,e,l,r),e.child}function Hd(n,e,t,l,r){if(n===null){var u=t.type;if(typeof u==="function"&&!Ha(u)&&u.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0)return e.tag=15,e.type=u,wc(n,e,u,l,r);return n=ni(t.type,null,l,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n}if(u=n.child,(n.lanes&r)===0){var o=u.memoizedProps;if(t=t.compare,t=t!==null?t:Pr,t(o,l)&&n.ref===e.ref)return ft(n,e,r)}return e.flags|=1,n=Dt(u,l),n.ref=e.ref,n.return=e,e.child=n}function wc(n,e,t,l,r){if(n!==null){var u=n.memoizedProps;if(Pr(u,l)&&n.ref===e.ref)if(ie=!1,e.pendingProps=l=u,(n.lanes&r)!==0)(n.flags&131072)!==0&&(ie=!0);else return e.lanes=n.lanes,ft(n,e,r)}return Bf(n,e,t,l,r)}function Lc(n,e,t){var l=e.pendingProps,r=l.children,u=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},kn(zl,ce),ce|=t;else{if((t&1073741824)===0)return n=u!==null?u.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,kn(zl,ce),ce|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=u!==null?u.baseLanes:t,kn(zl,ce),ce|=l}else u!==null?(l=u.baseLanes|t,e.memoizedState=null):l=t,kn(zl,ce),ce|=l;return te(n,e,r,t),e.child}function zc(n,e){var t=e.ref;if(n===null&&t!==null||n!==null&&n.ref!==t)e.flags|=512,e.flags|=2097152}function Bf(n,e,t,l,r){var u=fe(t)?xt:yn.current;if(u=Tl(e,u),$l(e,r),t=za(n,e,t,l,u,r),l=Ca(),n!==null&&!ie)return e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ft(n,e,r);return Ln&&l&&pa(e),e.flags|=1,te(n,e,t,r),e.child}function Kd(n,e,t,l,r){if(fe(t)){var u=!0;ci(e)}else u=!1;if($l(e,r),e.stateNode===null)Ru(n,e),gc(e,t,l),Hf(e,t,l,r),l=!0;else if(n===null){var{stateNode:o,memoizedProps:c}=e;o.props=c;var p=o.context,_=t.contextType;typeof _==="object"&&_!==null?_=Ce(_):(_=fe(t)?xt:yn.current,_=Tl(e,_));var z=t.getDerivedStateFromProps,C=typeof z==="function"||typeof o.getSnapshotBeforeUpdate==="function";C||typeof o.UNSAFE_componentWillReceiveProps!=="function"&&typeof o.componentWillReceiveProps!=="function"||(c!==l||p!==_)&&Md(e,o,l,_),ht=!1;var N=e.memoizedState;o.state=N,mi(e,l,o,r),p=e.memoizedState,c!==l||N!==p||oe.current||ht?(typeof z==="function"&&(Vf(e,t,z,l),p=e.memoizedState),(c=ht||$d(e,t,c,l,N,p,_))?(C||typeof o.UNSAFE_componentWillMount!=="function"&&typeof o.componentWillMount!=="function"||(typeof o.componentWillMount==="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==="function"&&(e.flags|=4194308)):(typeof o.componentDidMount==="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=p),o.props=l,o.state=p,o.context=_,l=c):(typeof o.componentDidMount==="function"&&(e.flags|=4194308),l=!1)}else{o=e.stateNode,b1(n,e),c=e.memoizedProps,_=e.type===e.elementType?c:Te(e.type,c),o.props=_,C=e.pendingProps,N=o.context,p=t.contextType,typeof p==="object"&&p!==null?p=Ce(p):(p=fe(t)?xt:yn.current,p=Tl(e,p));var P=t.getDerivedStateFromProps;(z=typeof P==="function"||typeof o.getSnapshotBeforeUpdate==="function")||typeof o.UNSAFE_componentWillReceiveProps!=="function"&&typeof o.componentWillReceiveProps!=="function"||(c!==C||N!==p)&&Md(e,o,l,p),ht=!1,N=e.memoizedState,o.state=N,mi(e,l,o,r);var S=e.memoizedState;c!==C||N!==S||oe.current||ht?(typeof P==="function"&&(Vf(e,t,P,l),S=e.memoizedState),(_=ht||$d(e,t,_,l,N,S,p)||!1)?(z||typeof o.UNSAFE_componentWillUpdate!=="function"&&typeof o.componentWillUpdate!=="function"||(typeof o.componentWillUpdate==="function"&&o.componentWillUpdate(l,S,p),typeof o.UNSAFE_componentWillUpdate==="function"&&o.UNSAFE_componentWillUpdate(l,S,p)),typeof o.componentDidUpdate==="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate==="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!=="function"||c===n.memoizedProps&&N===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!=="function"||c===n.memoizedProps&&N===n.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=S),o.props=l,o.state=S,o.context=p,l=_):(typeof o.componentDidUpdate!=="function"||c===n.memoizedProps&&N===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!=="function"||c===n.memoizedProps&&N===n.memoizedState||(e.flags|=1024),l=!1)}return Jf(n,e,t,l,u,r)}function Jf(n,e,t,l,r,u){zc(n,e);var o=(e.flags&128)!==0;if(!l&&!o)return r&&Ed(e,t,!1),ft(n,e,u);l=e.stateNode,W2.current=e;var c=o&&typeof t.getDerivedStateFromError!=="function"?null:l.render();return e.flags|=1,n!==null&&o?(e.child=Vl(e,n.child,null,u),e.child=Vl(e,null,c,u)):te(n,e,c,u),e.memoizedState=l.state,r&&Ed(e,t,!0),e.child}function Cc(n){var e=n.stateNode;e.pendingContext?Sd(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Sd(n,e.context,!1),Sa(n,e.containerInfo)}function Bd(n,e,t,l,r){return Pl(),ha(r),e.flags|=256,te(n,e,t,l),e.child}function Wf(n){return{baseLanes:n,cachePool:null,transitions:null}}function Dc(n,e,t){var l=e.pendingProps,r=Dn.current,u=!1,o=(e.flags&128)!==0,c;if((c=o)||(c=n!==null&&n.memoizedState===null?!1:(r&2)!==0),c)u=!0,e.flags&=-129;else if(n===null||n.memoizedState!==null)r|=1;if(kn(Dn,r&1),n===null){if(Tf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null))return(e.mode&1)===0?e.lanes=1:n.data==="$!"?e.lanes=8:e.lanes=1073741824,null;return o=l.children,n=l.fallback,u?(l=e.mode,u=e.child,o={mode:"hidden",children:o},(l&1)===0&&u!==null?(u.childLanes=0,u.pendingProps=o):u=Vi(o,l,0,null),n=Rt(n,l,t,null),u.return=e,n.return=e,u.sibling=n,e.child=u,e.child.memoizedState=Wf(t),e.memoizedState=Of,n):Ua(e,o)}if(r=n.memoizedState,r!==null&&(c=r.dehydrated,c!==null))return G2(n,e,o,l,c,r,t);if(u){u=l.fallback,o=e.mode,r=n.child,c=r.sibling;var p={mode:"hidden",children:l.children};return(o&1)===0&&e.child!==r?(l=e.child,l.childLanes=0,l.pendingProps=p,e.deletions=null):(l=Dt(r,p),l.subtreeFlags=r.subtreeFlags&14680064),c!==null?u=Dt(c,u):(u=Rt(u,o,t,null),u.flags|=2),u.return=e,l.return=e,l.sibling=u,e.child=l,l=u,u=e.child,o=n.child.memoizedState,o=o===null?Wf(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},u.memoizedState=o,u.childLanes=n.childLanes&~t,e.memoizedState=Of,l}return u=n.child,n=u.sibling,l=Dt(u,{mode:"visible",children:l.children}),(e.mode&1)===0&&(l.lanes=t),l.return=e,l.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=l,e.memoizedState=null,l}function Ua(n,e){return e=Vi({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Wu(n,e,t,l){return l!==null&&ha(l),Vl(e,n.child,null,t),n=Ua(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function G2(n,e,t,l,r,u,o){if(t){if(e.flags&256)return e.flags&=-257,l=xo(Error(J(422))),Wu(n,e,o,l);if(e.memoizedState!==null)return e.child=n.child,e.flags|=128,null;return u=l.fallback,r=e.mode,l=Vi({mode:"visible",children:l.children},r,0,null),u=Rt(u,r,o,null),u.flags|=2,l.return=e,u.return=e,l.sibling=u,e.child=l,(e.mode&1)!==0&&Vl(e,n.child,null,o),e.child.memoizedState=Wf(o),e.memoizedState=Of,u}if((e.mode&1)===0)return Wu(n,e,o,null);if(r.data==="$!"){if(l=r.nextSibling&&r.nextSibling.dataset,l)var c=l.dgst;return l=c,u=Error(J(419)),l=xo(u,l,void 0),Wu(n,e,o,l)}if(c=(o&n.childLanes)!==0,ie||c){if(l=Kn,l!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(l.suspendedLanes|o))!==0?0:r,r!==0&&r!==u.retryLane&&(u.retryLane=r,ot(n,r),Ke(l,n,r,-1))}return Va(),l=xo(Error(J(421))),Wu(n,e,o,l)}if(r.data==="$?")return e.flags|=128,e.child=n.child,e=e4.bind(null,n),r._reactRetry=e,null;return n=u.treeContext,se=wt(r.nextSibling),pe=e,Ln=!0,Ve=null,n!==null&&(Ee[we++]=tt,Ee[we++]=lt,Ee[we++]=bt,tt=n.id,lt=n.overflow,bt=e),e=Ua(e,l.children),e.flags|=4096,e}function Jd(n,e,t){n.lanes|=e;var l=n.alternate;l!==null&&(l.lanes|=e),Pf(n.return,e,t)}function bo(n,e,t,l,r){var u=n.memoizedState;u===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:r}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=t,u.tailMode=r)}function Fc(n,e,t){var l=e.pendingProps,r=l.revealOrder,u=l.tail;if(te(n,e,l.children,t),l=Dn.current,(l&2)!==0)l=l&1|2,e.flags|=128;else{if(n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Jd(n,t,e);else if(n.tag===19)Jd(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(kn(Dn,l),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":t=e.child;for(r=null;t!==null;)n=t.alternate,n!==null&&ki(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),bo(e,!1,r,t,u);break;case"backwards":t=null,r=e.child;for(e.child=null;r!==null;){if(n=r.alternate,n!==null&&ki(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}bo(e,!0,t,null,u);break;case"together":bo(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ru(n,e){(e.mode&1)===0&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ft(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),el|=e.lanes,(t&e.childLanes)===0)return null;if(n!==null&&e.child!==n.child)throw Error(J(153));if(e.child!==null){n=e.child,t=Dt(n,n.pendingProps),e.child=t;for(t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Dt(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Z2(n,e,t){switch(e.tag){case 3:Cc(e),Pl();break;case 5:nc(e);break;case 1:fe(e.type)&&ci(e);break;case 4:Sa(e,e.stateNode.containerInfo);break;case 10:var l=e.type._context,r=e.memoizedProps.value;kn(vi,l._currentValue),l._currentValue=r;break;case 13:if(l=e.memoizedState,l!==null){if(l.dehydrated!==null)return kn(Dn,Dn.current&1),e.flags|=128,null;if((t&e.child.childLanes)!==0)return Dc(n,e,t);return kn(Dn,Dn.current&1),n=ft(n,e,t),n!==null?n.sibling:null}kn(Dn,Dn.current&1);break;case 19:if(l=(t&e.childLanes)!==0,(n.flags&128)!==0){if(l)return Fc(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),kn(Dn,Dn.current),l)break;else return null;case 22:case 23:return e.lanes=0,Lc(n,e,t)}return ft(n,e,t)}function fr(n,e){if(!Ln)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Yn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,l=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,l|=r.subtreeFlags&14680064,l|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,l|=r.subtreeFlags,l|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=l,n.childLanes=t,e}function X2(n,e,t){var l=e.pendingProps;switch(va(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yn(e),null;case 1:return fe(e.type)&&di(),Yn(e),null;case 3:if(l=e.stateNode,Hl(),gn(oe),gn(yn),wa(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),n===null||n.child===null)Ju(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ve!==null&&(jf(Ve),Ve=null));return Gf(n,e),Yn(e),null;case 5:Ea(e);var r=yt(Jr.current);if(t=e.type,n!==null&&e.stateNode!=null)$c(n,e,t,l,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!l){if(e.stateNode===null)throw Error(J(166));return Yn(e),null}if(n=yt(je.current),Ju(e)){l=e.stateNode,t=e.type;var u=e.memoizedProps;switch(l[qe]=e,l[Kr]=u,n=(e.mode&1)!==0,t){case"dialog":Nn("cancel",l),Nn("close",l);break;case"iframe":case"object":case"embed":Nn("load",l);break;case"video":case"audio":for(r=0;r<kr.length;r++)Nn(kr[r],l);break;case"source":Nn("error",l);break;case"img":case"image":case"link":Nn("error",l),Nn("load",l);break;case"details":Nn("toggle",l);break;case"input":y0(l,u),Nn("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!u.multiple},Nn("invalid",l);break;case"textarea":R0(l,u),Nn("invalid",l)}pf(t,u),r=null;for(var o in u)if(u.hasOwnProperty(o)){var c=u[o];o==="children"?typeof c==="string"?l.textContent!==c&&(u.suppressHydrationWarning!==!0&&Bu(l.textContent,c,n),r=["children",c]):typeof c==="number"&&l.textContent!==""+c&&(u.suppressHydrationWarning!==!0&&Bu(l.textContent,c,n),r=["children",""+c]):Dr.hasOwnProperty(o)&&c!=null&&o==="onScroll"&&Nn("scroll",l)}switch(t){case"input":$u(l),j0(l,u,!0);break;case"textarea":$u(l),x0(l);break;case"select":case"option":break;default:typeof u.onClick==="function"&&(l.onclick=ai)}l=r,e.updateQueue=l,l!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=u1(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is==="string"?n=o.createElement(t,{is:l.is}):(n=o.createElement(t),t==="select"&&(o=n,l.multiple?o.multiple=!0:l.size&&(o.size=l.size))):n=o.createElementNS(n,t),n[qe]=e,n[Kr]=l,Uc(n,e,!1,!1),e.stateNode=n;n:{switch(o=vf(t,l),t){case"dialog":Nn("cancel",n),Nn("close",n),r=l;break;case"iframe":case"object":case"embed":Nn("load",n),r=l;break;case"video":case"audio":for(r=0;r<kr.length;r++)Nn(kr[r],n);r=l;break;case"source":Nn("error",n),r=l;break;case"img":case"image":case"link":Nn("error",n),Nn("load",n),r=l;break;case"details":Nn("toggle",n),r=l;break;case"input":y0(n,l),r=ff(n,l),Nn("invalid",n);break;case"option":r=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},r=Un({},l,{value:void 0}),Nn("invalid",n);break;case"textarea":R0(n,l),r=cf(n,l),Nn("invalid",n);break;default:r=l}pf(t,r),c=r;for(u in c)if(c.hasOwnProperty(u)){var p=c[u];u==="style"?f1(n,p):u==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,p!=null&&i1(n,p)):u==="children"?typeof p==="string"?(t!=="textarea"||p!=="")&&Fr(n,p):typeof p==="number"&&Fr(n,""+p):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Dr.hasOwnProperty(u)?p!=null&&u==="onScroll"&&Nn("scroll",n):p!=null&&bf(n,u,p,o))}switch(t){case"input":$u(n),j0(n,l,!1);break;case"textarea":$u(n),x0(n);break;case"option":l.value!=null&&n.setAttribute("value",""+Ft(l.value));break;case"select":n.multiple=!!l.multiple,u=l.value,u!=null?Cl(n,!!l.multiple,u,!1):l.defaultValue!=null&&Cl(n,!!l.multiple,l.defaultValue,!0);break;default:typeof r.onClick==="function"&&(n.onclick=ai)}switch(t){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break n;case"img":l=!0;break n;default:l=!1}}l&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Yn(e),null;case 6:if(n&&e.stateNode!=null)Mc(n,e,n.memoizedProps,l);else{if(typeof l!=="string"&&e.stateNode===null)throw Error(J(166));if(t=yt(Jr.current),yt(je.current),Ju(e)){if(l=e.stateNode,t=e.memoizedProps,l[qe]=e,u=l.nodeValue!==t){if(n=pe,n!==null)switch(n.tag){case 3:Bu(l.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Bu(l.nodeValue,t,(n.mode&1)!==0)}}u&&(e.flags|=4)}else l=(t.nodeType===9?t:t.ownerDocument).createTextNode(l),l[qe]=e,e.stateNode=l}return Yn(e),null;case 13:if(gn(Dn),l=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ln&&se!==null&&(e.mode&1)!==0&&(e.flags&128)===0)y1(),Pl(),e.flags|=98560,u=!1;else if(u=Ju(e),l!==null&&l.dehydrated!==null){if(n===null){if(!u)throw Error(J(318));if(u=e.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(J(317));u[qe]=e}else Pl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Yn(e),u=!1}else Ve!==null&&(jf(Ve),Ve=null),u=!0;if(!u)return e.flags&65536?e:null}if((e.flags&128)!==0)return e.lanes=t,e;return l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(e.child.flags|=8192,(e.mode&1)!==0&&(n===null||(Dn.current&1)!==0?Vn===0&&(Vn=3):Va())),e.updateQueue!==null&&(e.flags|=4),Yn(e),null;case 4:return Hl(),Gf(n,e),n===null&&Vr(e.stateNode.containerInfo),Yn(e),null;case 10:return _a(e.type._context),Yn(e),null;case 17:return fe(e.type)&&di(),Yn(e),null;case 19:if(gn(Dn),u=e.memoizedState,u===null)return Yn(e),null;if(l=(e.flags&128)!==0,o=u.rendering,o===null)if(l)fr(u,!1);else{if(Vn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(o=ki(n),o!==null){e.flags|=128,fr(u,!1),l=o.updateQueue,l!==null&&(e.updateQueue=l,e.flags|=4),e.subtreeFlags=0,l=t;for(t=e.child;t!==null;)u=t,n=l,u.flags&=14680066,o=u.alternate,o===null?(u.childLanes=0,u.lanes=n,u.child=null,u.subtreeFlags=0,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=o.childLanes,u.lanes=o.lanes,u.child=o.child,u.subtreeFlags=0,u.deletions=null,u.memoizedProps=o.memoizedProps,u.memoizedState=o.memoizedState,u.updateQueue=o.updateQueue,u.type=o.type,n=o.dependencies,u.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return kn(Dn,Dn.current&1|2),e.child}n=n.sibling}u.tail!==null&&Mn()>Bl&&(e.flags|=128,l=!0,fr(u,!1),e.lanes=4194304)}else{if(!l)if(n=ki(o),n!==null){if(e.flags|=128,l=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),fr(u,!0),u.tail===null&&u.tailMode==="hidden"&&!o.alternate&&!Ln)return Yn(e),null}else 2*Mn()-u.renderingStartTime>Bl&&t!==1073741824&&(e.flags|=128,l=!0,fr(u,!1),e.lanes=4194304);u.isBackwards?(o.sibling=e.child,e.child=o):(t=u.last,t!==null?t.sibling=o:e.child=o,u.last=o)}if(u.tail!==null)return e=u.tail,u.rendering=e,u.tail=e.sibling,u.renderingStartTime=Mn(),e.sibling=null,t=Dn.current,kn(Dn,l?t&1|2:t&1),e;return Yn(e),null;case 22:case 23:return Pa(),l=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(e.flags|=8192),l&&(e.mode&1)!==0?(ce&1073741824)!==0&&(Yn(e),e.subtreeFlags&6&&(e.flags|=8192)):Yn(e),null;case 24:return null;case 25:return null}throw Error(J(156,e.tag))}function A2(n,e){switch(va(e),e.tag){case 1:return fe(e.type)&&di(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Hl(),gn(oe),gn(yn),wa(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 5:return Ea(e),null;case 13:if(gn(Dn),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(J(340));Pl()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return gn(Dn),null;case 4:return Hl(),null;case 10:return _a(e.type._context),null;case 22:case 23:return Pa(),null;case 24:return null;default:return null}}function Ll(n,e){var t=n.ref;if(t!==null)if(typeof t==="function")try{t(null)}catch(l){$n(n,e,l)}else t.current=null}function Zf(n,e,t){try{t()}catch(l){$n(n,e,l)}}function Y2(n,e){if(Cf=ii,n=H1(),sa(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var l=t.getSelection&&t.getSelection();if(l&&l.rangeCount!==0){t=l.anchorNode;var{anchorOffset:r,focusNode:u}=l;l=l.focusOffset;try{t.nodeType,u.nodeType}catch(F){t=null;break n}var o=0,c=-1,p=-1,_=0,z=0,C=n,N=null;e:for(;;){for(var P;;){if(C!==t||r!==0&&C.nodeType!==3||(c=o+r),C!==u||l!==0&&C.nodeType!==3||(p=o+l),C.nodeType===3&&(o+=C.nodeValue.length),(P=C.firstChild)===null)break;N=C,C=P}for(;;){if(C===n)break e;if(N===t&&++_===r&&(c=o),N===u&&++z===l&&(p=o),(P=C.nextSibling)!==null)break;C=N,N=C.parentNode}C=P}t=c===-1||p===-1?null:{start:c,end:p}}else t=null}t=t||{start:0,end:0}}else t=null;Df={focusedElem:n,selectionRange:t},ii=!1;for(q=e;q!==null;)if(e=q,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,q=n;else for(;q!==null;){e=q;try{var S=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var{memoizedProps:i,memoizedState:v}=S,h=e.stateNode,m=h.getSnapshotBeforeUpdate(e.elementType===e.type?i:Te(e.type,i),v);h.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var E=e.stateNode.containerInfo;E.nodeType===1?E.textContent="":E.nodeType===9&&E.documentElement&&E.removeChild(E.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(J(163))}}catch(F){$n(e,e.return,F)}if(n=e.sibling,n!==null){n.return=e.return,q=n;break}q=e.return}return S=Od,Od=!1,S}function Lr(n,e,t){var l=e.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var r=l=l.next;do{if((r.tag&n)===n){var u=r.destroy;r.destroy=void 0,u!==void 0&&Zf(e,t,u)}r=r.next}while(r!==l)}}function Ti(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var l=t.create;t.destroy=l()}t=t.next}while(t!==e)}}function Xf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e==="function"?e(n):e.current=n}}function Qc(n){var e=n.alternate;e!==null&&(n.alternate=null,Qc(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[qe],delete e[Kr],delete e[$f],delete e[U2],delete e[$2])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Tc(n){return n.tag===5||n.tag===3||n.tag===4}function Wd(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Tc(n.return))return null;n=n.return}n.sibling.return=n.return;for(n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2)continue n;if(n.child===null||n.tag===4)continue n;else n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Af(n,e,t){var l=n.tag;if(l===5||l===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!==null&&t!==void 0||e.onclick!==null||(e.onclick=ai));else if(l!==4&&(n=n.child,n!==null))for(Af(n,e,t),n=n.sibling;n!==null;)Af(n,e,t),n=n.sibling}function If(n,e,t){var l=n.tag;if(l===5||l===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(If(n,e,t),n=n.sibling;n!==null;)If(n,e,t),n=n.sibling}function pt(n,e,t){for(t=t.child;t!==null;)Pc(n,e,t),t=t.sibling}function Pc(n,e,t){if(ye&&typeof ye.onCommitFiberUnmount==="function")try{ye.onCommitFiberUnmount(zi,t)}catch(c){}switch(t.tag){case 5:qn||Ll(t,e);case 6:var l=On,r=Pe;On=null,pt(n,e,t),On=l,Pe=r,On!==null&&(Pe?(n=On,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):On.removeChild(t.stateNode));break;case 18:On!==null&&(Pe?(n=On,t=t.stateNode,n.nodeType===8?Io(n.parentNode,t):n.nodeType===1&&Io(n,t),Qr(n)):Io(On,t.stateNode));break;case 4:l=On,r=Pe,On=t.stateNode.containerInfo,Pe=!0,pt(n,e,t),On=l,Pe=r;break;case 0:case 11:case 14:case 15:if(!qn&&(l=t.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){r=l=l.next;do{var u=r,o=u.destroy;u=u.tag,o!==void 0&&((u&2)!==0?Zf(t,e,o):(u&4)!==0&&Zf(t,e,o)),r=r.next}while(r!==l)}pt(n,e,t);break;case 1:if(!qn&&(Ll(t,e),l=t.stateNode,typeof l.componentWillUnmount==="function"))try{l.props=t.memoizedProps,l.state=t.memoizedState,l.componentWillUnmount()}catch(c){$n(t,e,c)}pt(n,e,t);break;case 21:pt(n,e,t);break;case 22:t.mode&1?(qn=(l=qn)||t.memoizedState!==null,pt(n,e,t),qn=l):pt(n,e,t);break;default:pt(n,e,t)}}function Gd(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new I2),e.forEach(function(l){var r=t4.bind(null,n,l);t.has(l)||(t.add(l),l.then(r,r))})}}function Qe(n,e){var t=e.deletions;if(t!==null)for(var l=0;l<t.length;l++){var r=t[l];try{var u=n,o=e,c=o;n:for(;c!==null;){switch(c.tag){case 5:On=c.stateNode,Pe=!1;break n;case 3:On=c.stateNode.containerInfo,Pe=!0;break n;case 4:On=c.stateNode.containerInfo,Pe=!0;break n}c=c.return}if(On===null)throw Error(J(160));Pc(u,o,r),On=null,Pe=!1;var p=r.alternate;p!==null&&(p.return=null),r.return=null}catch(_){$n(r,e,_)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Vc(e,n),e=e.sibling}function Vc(n,e){var{alternate:t,flags:l}=n;switch(n.tag){case 0:case 11:case 14:case 15:if(Qe(e,n),Ie(n),l&4){try{Lr(3,n,n.return),Ti(3,n)}catch(i){$n(n,n.return,i)}try{Lr(5,n,n.return)}catch(i){$n(n,n.return,i)}}break;case 1:Qe(e,n),Ie(n),l&512&&t!==null&&Ll(t,t.return);break;case 5:if(Qe(e,n),Ie(n),l&512&&t!==null&&Ll(t,t.return),n.flags&32){var r=n.stateNode;try{Fr(r,"")}catch(i){$n(n,n.return,i)}}if(l&4&&(r=n.stateNode,r!=null)){var u=n.memoizedProps,o=t!==null?t.memoizedProps:u,c=n.type,p=n.updateQueue;if(n.updateQueue=null,p!==null)try{c==="input"&&u.type==="radio"&&u.name!=null&&l1(r,u),vf(c,o);var _=vf(c,u);for(o=0;o<p.length;o+=2){var z=p[o],C=p[o+1];z==="style"?f1(r,C):z==="dangerouslySetInnerHTML"?i1(r,C):z==="children"?Fr(r,C):bf(r,z,C,_)}switch(c){case"input":af(r,u);break;case"textarea":r1(r,u);break;case"select":var N=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!u.multiple;var P=u.value;P!=null?Cl(r,!!u.multiple,P,!1):N!==!!u.multiple&&(u.defaultValue!=null?Cl(r,!!u.multiple,u.defaultValue,!0):Cl(r,!!u.multiple,u.multiple?[]:"",!1))}r[Kr]=u}catch(i){$n(n,n.return,i)}}break;case 6:if(Qe(e,n),Ie(n),l&4){if(n.stateNode===null)throw Error(J(162));r=n.stateNode,u=n.memoizedProps;try{r.nodeValue=u}catch(i){$n(n,n.return,i)}}break;case 3:if(Qe(e,n),Ie(n),l&4&&t!==null&&t.memoizedState.isDehydrated)try{Qr(e.containerInfo)}catch(i){$n(n,n.return,i)}break;case 4:Qe(e,n),Ie(n);break;case 13:Qe(e,n),Ie(n),r=n.child,r.flags&8192&&(u=r.memoizedState!==null,r.stateNode.isHidden=u,!u||r.alternate!==null&&r.alternate.memoizedState!==null||(Qa=Mn())),l&4&&Gd(n);break;case 22:if(z=t!==null&&t.memoizedState!==null,n.mode&1?(qn=(_=qn)||z,Qe(e,n),qn=_):Qe(e,n),Ie(n),l&8192){if(_=n.memoizedState!==null,(n.stateNode.isHidden=_)&&!z&&(n.mode&1)!==0)for(q=n,z=n.child;z!==null;){for(C=q=z;q!==null;){switch(N=q,P=N.child,N.tag){case 0:case 11:case 14:case 15:Lr(4,N,N.return);break;case 1:Ll(N,N.return);var S=N.stateNode;if(typeof S.componentWillUnmount==="function"){l=N,t=N.return;try{e=l,S.props=e.memoizedProps,S.state=e.memoizedState,S.componentWillUnmount()}catch(i){$n(l,t,i)}}break;case 5:Ll(N,N.return);break;case 22:if(N.memoizedState!==null){Xd(C);continue}}P!==null?(P.return=N,q=P):Xd(C)}z=z.sibling}n:for(z=null,C=n;;){if(C.tag===5){if(z===null){z=C;try{r=C.stateNode,_?(u=r.style,typeof u.setProperty==="function"?u.setProperty("display","none","important"):u.display="none"):(c=C.stateNode,p=C.memoizedProps.style,o=p!==void 0&&p!==null&&p.hasOwnProperty("display")?p.display:null,c.style.display=o1("display",o))}catch(i){$n(n,n.return,i)}}}else if(C.tag===6){if(z===null)try{C.stateNode.nodeValue=_?"":C.memoizedProps}catch(i){$n(n,n.return,i)}}else if((C.tag!==22&&C.tag!==23||C.memoizedState===null||C===n)&&C.child!==null){C.child.return=C,C=C.child;continue}if(C===n)break n;for(;C.sibling===null;){if(C.return===null||C.return===n)break n;z===C&&(z=null),C=C.return}z===C&&(z=null),C.sibling.return=C.return,C=C.sibling}}break;case 19:Qe(e,n),Ie(n),l&4&&Gd(n);break;case 21:break;default:Qe(e,n),Ie(n)}}function Ie(n){var e=n.flags;if(e&2){try{n:{for(var t=n.return;t!==null;){if(Tc(t)){var l=t;break n}t=t.return}throw Error(J(160))}switch(l.tag){case 5:var r=l.stateNode;l.flags&32&&(Fr(r,""),l.flags&=-33);var u=Wd(n);If(n,u,r);break;case 3:case 4:var o=l.stateNode.containerInfo,c=Wd(n);Af(n,c,o);break;default:throw Error(J(161))}}catch(p){$n(n,n.return,p)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function q2(n,e,t){q=n,Hc(n,e,t)}function Hc(n,e,t){for(var l=(n.mode&1)!==0;q!==null;){var r=q,u=r.child;if(r.tag===22&&l){var o=r.memoizedState!==null||Gu;if(!o){var c=r.alternate,p=c!==null&&c.memoizedState!==null||qn;c=Gu;var _=qn;if(Gu=o,(qn=p)&&!_)for(q=r;q!==null;)o=q,p=o.child,o.tag===22&&o.memoizedState!==null?Ad(r):p!==null?(p.return=o,q=p):Ad(r);for(;u!==null;)q=u,Hc(u,e,t),u=u.sibling;q=r,Gu=c,qn=_}Zd(n,e,t)}else(r.subtreeFlags&8772)!==0&&u!==null?(u.return=r,q=u):Zd(n,e,t)}}function Zd(n){for(;q!==null;){var e=q;if((e.flags&8772)!==0){var t=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:qn||Ti(5,e);break;case 1:var l=e.stateNode;if(e.flags&4&&!qn)if(t===null)l.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Te(e.type,t.memoizedProps);l.componentDidUpdate(r,t.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var u=e.updateQueue;u!==null&&Dd(e,u,l);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Dd(e,o,t)}break;case 5:var c=e.stateNode;if(t===null&&e.flags&4){t=c;var p=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":p.autoFocus&&t.focus();break;case"img":p.src&&(t.src=p.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var _=e.alternate;if(_!==null){var z=_.memoizedState;if(z!==null){var C=z.dehydrated;C!==null&&Qr(C)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(J(163))}qn||e.flags&512&&Xf(e)}catch(N){$n(e,e.return,N)}}if(e===n){q=null;break}if(t=e.sibling,t!==null){t.return=e.return,q=t;break}q=e.return}}function Xd(n){for(;q!==null;){var e=q;if(e===n){q=null;break}var t=e.sibling;if(t!==null){t.return=e.return,q=t;break}q=e.return}}function Ad(n){for(;q!==null;){var e=q;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Ti(4,e)}catch(p){$n(e,t,p)}break;case 1:var l=e.stateNode;if(typeof l.componentDidMount==="function"){var r=e.return;try{l.componentDidMount()}catch(p){$n(e,r,p)}}var u=e.return;try{Xf(e)}catch(p){$n(e,u,p)}break;case 5:var o=e.return;try{Xf(e)}catch(p){$n(e,o,p)}}}catch(p){$n(e,e.return,p)}if(e===n){q=null;break}var c=e.sibling;if(c!==null){c.return=e.return,q=c;break}q=e.return}}function le(){return(sn&6)!==0?Mn():xu!==-1?xu:xu=Mn()}function Ct(n){if((n.mode&1)===0)return 1;if((sn&2)!==0&&Wn!==0)return Wn&-Wn;if(Q2.transition!==null)return bu===0&&(bu=g1()),bu;if(n=hn,n!==0)return n;return n=window.event,n=n===void 0?16:D1(n.type),n}function Ke(n,e,t,l){if(50<Cr)throw Cr=0,qf=null,Error(J(185));if(Xr(n,t,l),(sn&2)===0||n!==Kn)n===Kn&&((sn&2)===0&&(Pi|=t),Vn===4&&kt(n,Wn)),ae(n,l),t===1&&sn===0&&(e.mode&1)===0&&(Bl=Mn()+500,$i&&Qt())}function ae(n,e){var t=n.callbackNode;Ph(n,e);var l=ui(n,n===Kn?Wn:0);if(l===0)t!==null&&ed(t),n.callbackNode=null,n.callbackPriority=0;else if(e=l&-l,n.callbackPriority!==e){if(t!=null&&ed(t),e===1)n.tag===0?M2(Id.bind(null,n)):I1(Id.bind(null,n)),D2(function(){(sn&6)===0&&Qt()}),t=null;else{switch(S1(l)){case 1:t=ra;break;case 4:t=_1;break;case 16:t=ri;break;case 536870912:t=N1;break;default:t=ri}t=Xc(t,Kc.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Kc(n,e){if(xu=-1,bu=0,(sn&6)!==0)throw Error(J(327));var t=n.callbackNode;if(Ml()&&n.callbackNode!==t)return null;var l=ui(n,n===Kn?Wn:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||e)e=wi(n,l);else{e=l;var r=sn;sn|=2;var u=Jc();if(Kn!==n||Wn!==e)nt=null,Bl=Mn()+500,jt(n,e);do try{x2();break}catch(c){Bc(n,c)}while(1);ka(),gi.current=u,sn=r,Tn!==null?e=0:(Kn=null,Wn=0,e=Vn)}if(e!==0){if(e===2&&(r=Nf(n),r!==0&&(l=r,e=yf(n,r))),e===1)throw t=Zr,jt(n,0),kt(n,l),ae(n,Mn()),t;if(e===6)kt(n,l);else{if(r=n.current.alternate,(l&30)===0&&!j2(r)&&(e=wi(n,l),e===2&&(u=Nf(n),u!==0&&(l=u,e=yf(n,u))),e===1))throw t=Zr,jt(n,0),kt(n,l),ae(n,Mn()),t;switch(n.finishedWork=r,n.finishedLanes=l,e){case 0:case 1:throw Error(J(345));case 2:It(n,ue,nt);break;case 3:if(kt(n,l),(l&130023424)===l&&(e=Qa+500-Mn(),10<e)){if(ui(n,0)!==0)break;if(r=n.suspendedLanes,(r&l)!==l){le(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Uf(It.bind(null,n,ue,nt),e);break}It(n,ue,nt);break;case 4:if(kt(n,l),(l&4194240)===l)break;e=n.eventTimes;for(r=-1;0<l;){var o=31-He(l);u=1<<o,o=e[o],o>r&&(r=o),l&=~u}if(l=r,l=Mn()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3000>l?3000:4320>l?4320:1960*y2(l/1960))-l,10<l){n.timeoutHandle=Uf(It.bind(null,n,ue,nt),l);break}It(n,ue,nt);break;case 5:It(n,ue,nt);break;default:throw Error(J(329))}}}return ae(n,Mn()),n.callbackNode===t?Kc.bind(null,n):null}function yf(n,e){var t=zr;return n.current.memoizedState.isDehydrated&&(jt(n,e).flags|=256),n=wi(n,e),n!==2&&(e=ue,ue=t,e!==null&&jf(e)),n}function jf(n){ue===null?ue=n:ue.push.apply(ue,n)}function j2(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var l=0;l<t.length;l++){var r=t[l],u=r.getSnapshot;r=r.value;try{if(!Be(u(),r))return!1}catch(o){return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function kt(n,e){e&=~Ma,e&=~Pi,n.suspendedLanes|=e,n.pingedLanes&=~e;for(n=n.expirationTimes;0<e;){var t=31-He(e),l=1<<t;n[t]=-1,e&=~l}}function Id(n){if((sn&6)!==0)throw Error(J(327));Ml();var e=ui(n,0);if((e&1)===0)return ae(n,Mn()),null;var t=wi(n,e);if(n.tag!==0&&t===2){var l=Nf(n);l!==0&&(e=l,t=yf(n,l))}if(t===1)throw t=Zr,jt(n,0),kt(n,e),ae(n,Mn()),t;if(t===6)throw Error(J(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,It(n,ue,nt),ae(n,Mn()),null}function Ta(n,e){var t=sn;sn|=1;try{return n(e)}finally{sn=t,sn===0&&(Bl=Mn()+500,$i&&Qt())}}function tl(n){Nt!==null&&Nt.tag===0&&(sn&6)===0&&Ml();var e=sn;sn|=1;var t=ze.transition,l=hn;try{if(ze.transition=null,hn=1,n)return n()}finally{hn=l,ze.transition=t,sn=e,(sn&6)===0&&Qt()}}function Pa(){ce=zl.current,gn(zl)}function jt(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,C2(t)),Tn!==null)for(t=Tn.return;t!==null;){var l=t;switch(va(l),l.tag){case 1:l=l.type.childContextTypes,l!==null&&l!==void 0&&di();break;case 3:Hl(),gn(oe),gn(yn),wa();break;case 5:Ea(l);break;case 4:Hl();break;case 13:gn(Dn);break;case 19:gn(Dn);break;case 10:_a(l.type._context);break;case 22:case 23:Pa()}t=t.return}if(Kn=n,Tn=n=Dt(n.current,null),Wn=ce=e,Vn=0,Zr=null,Ma=Pi=el=0,ue=zr=null,qt!==null){for(e=0;e<qt.length;e++)if(t=qt[e],l=t.interleaved,l!==null){t.interleaved=null;var r=l.next,u=t.pending;if(u!==null){var o=u.next;u.next=r,l.next=o}t.pending=l}qt=null}return n}function Bc(n,e){do{var t=Tn;try{if(ka(),yu.current=Ni,_i){for(var l=Fn.memoizedState;l!==null;){var r=l.queue;r!==null&&(r.pending=null),l=l.next}_i=!1}if(nl=0,Hn=Pn=Fn=null,wr=!1,Or=0,$a.current=null,t===null||t.return===null){Vn=1,Zr=e,Tn=null;break}n:{var u=n,o=t.return,c=t,p=e;if(e=Wn,c.flags|=32768,p!==null&&typeof p==="object"&&typeof p.then==="function"){var _=p,z=c,C=z.tag;if((z.mode&1)===0&&(C===0||C===11||C===15)){var N=z.alternate;N?(z.updateQueue=N.updateQueue,z.memoizedState=N.memoizedState,z.lanes=N.lanes):(z.updateQueue=null,z.memoizedState=null)}var P=Td(o);if(P!==null){P.flags&=-257,Pd(P,o,c,u,e),P.mode&1&&Qd(u,_,e),e=P,p=_;var S=e.updateQueue;if(S===null){var i=new Set;i.add(p),e.updateQueue=i}else S.add(p);break n}else{if((e&1)===0){Qd(u,_,e),Va();break n}p=Error(J(426))}}else if(Ln&&c.mode&1){var v=Td(o);if(v!==null){(v.flags&65536)===0&&(v.flags|=256),Pd(v,o,c,u,e),ha(Kl(p,c));break n}}u=p=Kl(p,c),Vn!==4&&(Vn=2),zr===null?zr=[u]:zr.push(u),u=o;do{switch(u.tag){case 3:u.flags|=65536,e&=-e,u.lanes|=e;var h=Sc(u,p,e);Cd(u,h);break n;case 1:c=p;var{type:m,stateNode:E}=u;if((u.flags&128)===0&&(typeof m.getDerivedStateFromError==="function"||E!==null&&typeof E.componentDidCatch==="function"&&(zt===null||!zt.has(E)))){u.flags|=65536,e&=-e,u.lanes|=e;var F=Ec(u,c,e);Cd(u,F);break n}}u=u.return}while(u!==null)}Wc(t)}catch(V){e=V,Tn===t&&t!==null&&(Tn=t=t.return);continue}break}while(1)}function Jc(){var n=gi.current;return gi.current=Ni,n===null?Ni:n}function Va(){if(Vn===0||Vn===3||Vn===2)Vn=4;Kn===null||(el&268435455)===0&&(Pi&268435455)===0||kt(Kn,Wn)}function wi(n,e){var t=sn;sn|=2;var l=Jc();if(Kn!==n||Wn!==e)nt=null,jt(n,e);do try{R2();break}catch(r){Bc(n,r)}while(1);if(ka(),sn=t,gi.current=l,Tn!==null)throw Error(J(261));return Kn=null,Wn=0,Vn}function R2(){for(;Tn!==null;)Oc(Tn)}function x2(){for(;Tn!==null&&!zh();)Oc(Tn)}function Oc(n){var e=Zc(n.alternate,n,ce);n.memoizedProps=n.pendingProps,e===null?Wc(n):Tn=e,$a.current=null}function Wc(n){var e=n;do{var t=e.alternate;if(n=e.return,(e.flags&32768)===0){if(t=X2(t,e,ce),t!==null){Tn=t;return}}else{if(t=A2(t,e),t!==null){t.flags&=32767,Tn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Vn=6,Tn=null;return}}if(e=e.sibling,e!==null){Tn=e;return}Tn=e=n}while(e!==null);Vn===0&&(Vn=5)}function It(n,e,t){var l=hn,r=ze.transition;try{ze.transition=null,hn=1,b2(n,e,t,l)}finally{ze.transition=r,hn=l}return null}function b2(n,e,t,l){do Ml();while(Nt!==null);if((sn&6)!==0)throw Error(J(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(J(177));n.callbackNode=null,n.callbackPriority=0;var u=t.lanes|t.childLanes;if(Vh(n,u),n===Kn&&(Tn=Kn=null,Wn=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||Zu||(Zu=!0,Xc(ri,function(){return Ml(),null})),u=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||u){u=ze.transition,ze.transition=null;var o=hn;hn=1;var c=sn;sn|=4,$a.current=null,Y2(n,t),Vc(t,n),S2(Df),ii=!!Cf,Df=Cf=null,n.current=t,q2(t,n,r),Ch(),sn=c,hn=o,ze.transition=u}else n.current=t;if(Zu&&(Zu=!1,Nt=n,Ei=r),u=n.pendingLanes,u===0&&(zt=null),Uh(t.stateNode,l),ae(n,Mn()),e!==null)for(l=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],l(r.value,{componentStack:r.stack,digest:r.digest});if(Si)throw Si=!1,n=Yf,Yf=null,n;return(Ei&1)!==0&&n.tag!==0&&Ml(),u=n.pendingLanes,(u&1)!==0?n===qf?Cr++:(Cr=0,qf=n):Cr=0,Qt(),null}function Ml(){if(Nt!==null){var n=S1(Ei),e=ze.transition,t=hn;try{if(ze.transition=null,hn=16>n?16:n,Nt===null)var l=!1;else{if(n=Nt,Nt=null,Ei=0,(sn&6)!==0)throw Error(J(331));var r=sn;sn|=4;for(q=n.current;q!==null;){var u=q,o=u.child;if((q.flags&16)!==0){var c=u.deletions;if(c!==null){for(var p=0;p<c.length;p++){var _=c[p];for(q=_;q!==null;){var z=q;switch(z.tag){case 0:case 11:case 15:Lr(8,z,u)}var C=z.child;if(C!==null)C.return=z,q=C;else for(;q!==null;){z=q;var{sibling:N,return:P}=z;if(Qc(z),z===_){q=null;break}if(N!==null){N.return=P,q=N;break}q=P}}}var S=u.alternate;if(S!==null){var i=S.child;if(i!==null){S.child=null;do{var v=i.sibling;i.sibling=null,i=v}while(i!==null)}}q=u}}if((u.subtreeFlags&2064)!==0&&o!==null)o.return=u,q=o;else n:for(;q!==null;){if(u=q,(u.flags&2048)!==0)switch(u.tag){case 0:case 11:case 15:Lr(9,u,u.return)}var h=u.sibling;if(h!==null){h.return=u.return,q=h;break n}q=u.return}}var m=n.current;for(q=m;q!==null;){o=q;var E=o.child;if((o.subtreeFlags&2064)!==0&&E!==null)E.return=o,q=E;else n:for(o=m;q!==null;){if(c=q,(c.flags&2048)!==0)try{switch(c.tag){case 0:case 11:case 15:Ti(9,c)}}catch(V){$n(c,c.return,V)}if(c===o){q=null;break n}var F=c.sibling;if(F!==null){F.return=c.return,q=F;break n}q=c.return}}if(sn=r,Qt(),ye&&typeof ye.onPostCommitFiberRoot==="function")try{ye.onPostCommitFiberRoot(zi,n)}catch(V){}l=!0}return l}finally{hn=t,ze.transition=e}}return!1}function Yd(n,e,t){e=Kl(t,e),e=Sc(n,e,1),n=Lt(n,e,1),e=le(),n!==null&&(Xr(n,1,e),ae(n,e))}function $n(n,e,t){if(n.tag===3)Yd(n,n,t);else for(;e!==null;){if(e.tag===3){Yd(e,n,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError==="function"||typeof l.componentDidCatch==="function"&&(zt===null||!zt.has(l))){n=Kl(t,n),n=Ec(e,n,1),e=Lt(e,n,1),n=le(),e!==null&&(Xr(e,1,n),ae(e,n));break}}e=e.return}}function n4(n,e,t){var l=n.pingCache;l!==null&&l.delete(e),e=le(),n.pingedLanes|=n.suspendedLanes&t,Kn===n&&(Wn&t)===t&&(Vn===4||Vn===3&&(Wn&130023424)===Wn&&500>Mn()-Qa?jt(n,0):Ma|=t),ae(n,e)}function Gc(n,e){e===0&&((n.mode&1)===0?e=1:(e=Tu,Tu<<=1,(Tu&130023424)===0&&(Tu=4194304)));var t=le();n=ot(n,e),n!==null&&(Xr(n,e,t),ae(n,t))}function e4(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Gc(n,t)}function t4(n,e){var t=0;switch(n.tag){case 13:var{stateNode:l,memoizedState:r}=n;r!==null&&(t=r.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(J(314))}l!==null&&l.delete(e),Gc(n,t)}function Xc(n,e){return k1(n,e)}function l4(n,e,t,l){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Le(n,e,t,l){return new l4(n,e,t,l)}function Ha(n){return n=n.prototype,!(!n||!n.isReactComponent)}function r4(n){if(typeof n==="function")return Ha(n)?1:0;if(n!==void 0&&n!==null){if(n=n.$$typeof,n===ea)return 11;if(n===ta)return 14}return 2}function Dt(n,e){var t=n.alternate;return t===null?(t=Le(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ni(n,e,t,l,r,u){var o=2;if(l=n,typeof n==="function")Ha(n)&&(o=1);else if(typeof n==="string")o=5;else n:switch(n){case hl:return Rt(t.children,r,u,e);case na:o=8,r|=8;break;case lf:return n=Le(12,t,e,r|2),n.elementType=lf,n.lanes=u,n;case rf:return n=Le(13,t,e,r),n.elementType=rf,n.lanes=u,n;case uf:return n=Le(19,t,e,r),n.elementType=uf,n.lanes=u,n;case n1:return Vi(t,r,u,e);default:if(typeof n==="object"&&n!==null)switch(n.$$typeof){case xd:o=10;break n;case bd:o=9;break n;case ea:o=11;break n;case ta:o=14;break n;case vt:o=16,l=null;break n}throw Error(J(130,n==null?n:typeof n,""))}return e=Le(o,t,e,r),e.elementType=n,e.type=l,e.lanes=u,e}function Rt(n,e,t,l){return n=Le(7,n,l,e),n.lanes=t,n}function Vi(n,e,t,l){return n=Le(22,n,l,e),n.elementType=n1,n.lanes=t,n.stateNode={isHidden:!1},n}function nf(n,e,t){return n=Le(6,n,null,e),n.lanes=t,n}function ef(n,e,t){return e=Le(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function u4(n,e,t,l,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Jo(0),this.expirationTimes=Jo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jo(0),this.identifierPrefix=l,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Ka(n,e,t,l,r,u,o,c,p){return n=new u4(n,e,t,c,p),e===1?(e=1,u===!0&&(e|=8)):e=0,u=Le(3,null,null,e),n.current=u,u.stateNode=n,u.memoizedState={element:l,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ga(u),n}function i4(n,e,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:vl,key:l==null?null:""+l,children:n,containerInfo:e,implementation:t}}function Ac(n){if(!n)return Ut;n=n._reactInternals;n:{if(rl(n)!==n||n.tag!==1)throw Error(J(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break n;case 1:if(fe(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break n}}e=e.return}while(e!==null);throw Error(J(171))}if(n.tag===1){var t=n.type;if(fe(t))return A1(n,t,e)}return e}function Ic(n,e,t,l,r,u,o,c,p){return n=Ka(t,l,!0,n,r,u,o,c,p),n.context=Ac(null),t=n.current,l=le(),r=Ct(t),u=rt(l,r),u.callback=e!==void 0&&e!==null?e:null,Lt(t,u,r),n.current.lanes=r,Xr(n,r,l),ae(n,l),n}function Hi(n,e,t,l){var r=e.current,u=le(),o=Ct(r);return t=Ac(t),e.context===null?e.context=t:e.pendingContext=t,e=rt(u,o),e.payload={element:n},l=l===void 0?null:l,l!==null&&(e.callback=l),n=Lt(r,e,o),n!==null&&(Ke(n,r,o,u),qu(n,r,o)),o}function Li(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function qd(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Ba(n,e){qd(n,e),(n=n.alternate)&&qd(n,e)}function o4(){return null}function Ja(n){this._internalRoot=n}function Ki(n){this._internalRoot=n}function Oa(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Bi(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function yd(){}function f4(n,e,t,l,r){if(r){if(typeof l==="function"){var u=l;l=function(){var _=Li(o);u.call(_)}}var o=Ic(e,l,n,0,null,!1,!1,"",yd);return n._reactRootContainer=o,n[it]=o.current,Vr(n.nodeType===8?n.parentNode:n),tl(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof l==="function"){var c=l;l=function(){var _=Li(p);c.call(_)}}var p=Ka(n,0,!1,null,null,!1,!1,"",yd);return n._reactRootContainer=p,n[it]=p.current,Vr(n.nodeType===8?n.parentNode:n),tl(function(){Hi(e,p,t,l)}),p}function Ji(n,e,t,l,r){var u=t._reactRootContainer;if(u){var o=u;if(typeof r==="function"){var c=r;r=function(){var p=Li(o);c.call(p)}}Hi(e,o,n,r)}else o=f4(t,e,n,r,l);return Li(o)}var jd,zn,Rd,Dr,ut,tf,ch,I0,Y0,Gn,Rf,at,Uu,vl,hl,na,lf,xd,bd,ea,rf,uf,ta,vt,n1,q0,Un,Vo,Ho=!1,cr,Mu,i1,_r,_h,Nh,hf=null,mf=null,Dl=null,Fl=null,Bo=!1,kf=!1,Xt,Nr=!1,ti=null,li=!1,_f=null,Sh,k1,ed,zh,Ch,Mn,Dh,ra,_1,ri,Fh,N1,zi=null,ye=null,He,$h,Mh,Qu=64,Tu=4194304,hn=0,E1,ia,w1,L1,z1,gf=!1,Pu,gt=null,St=null,Et=null,$r,Mr,mt,Hh,Ul,ii=!0,oi=null,_t=null,fa=null,Au=null,Jl,aa,Ar,Wh,Oo,Wo,ir,Ci,ud,Gh,Zh,Xh,Go,Ah,Ih,Yh,qh,yh,id,jh,Rh,xh,n2,e2,t2,od,l2,r2,u2,i2,o2,f2,a2,ca,gr=null,d2,U1,fd,ad=!1,ml=!1,p2,Sr=null,Tr=null,T1=!1,pr,vr,Yu,Be,E2,kl=null,Ef=null,Er=null,wf=!1,_l,Zo,K1,B1,J1,O1,W1,G1,hd,mr,Lf,zf,hr,kr,w2,Ku,L2,z2,Cf=null,Df=null,Uf,C2,Nd,D2,Ol,qe,Kr,it,$f,U2,$2,Mf,gl=-1,Ut,yn,oe,xt,et=null,$i=!1,Yo=!1,Sl,El=0,si=null,pi=0,Ee,we=0,bt=null,tt=1,lt="",pe=null,se=null,Ln=!1,Ve=null,Q2,Vl,R1,vi,hi=null,wl=null,ma=null,qt=null,ht=!1,Yr,je,Br,Jr,Dn,qo,yu,yo,nl=0,Fn=null,Pn=null,Hn=null,_i=!1,wr=!1,Or=0,T2=0,Ni,K2,B2,J2,Qi,O2,W2,ie=!1,Of,Uc,Gf,$c,Mc,Gu=!1,qn=!1,I2,q=null,Od=!1,On=null,Pe=!1,y2,gi,$a,ze,sn=0,Kn=null,Tn=null,Wn=0,ce=0,zl,Vn=0,Zr=null,el=0,Pi=0,Ma=0,zr=null,ue=null,Qa=0,Bl=1/0,nt=null,Si=!1,Yf=null,zt=null,Zu=!1,Nt=null,Ei=0,Cr=0,qf=null,xu=-1,bu=0,Zc,Yc,a4,ar,d4,pl,qc,yc=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Oa(e))throw Error(J(200));return i4(n,e,null,t)},jc=function(n,e){if(!Oa(n))throw Error(J(299));var t=!1,l="",r=Yc;return e!==null&&e!==void 0&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Ka(n,1,!1,null,null,t,!1,l,r),n[it]=e.current,Vr(n.nodeType===8?n.parentNode:n),new Ja(e)},Rc=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0){if(typeof n.render==="function")throw Error(J(188));throw n=Object.keys(n).join(","),Error(J(268,n))}return n=h1(e),n=n===null?null:n.stateNode,n},xc=function(n){return tl(n)},bc=function(n,e,t){if(!Bi(e))throw Error(J(200));return Ji(null,n,e,!0,t)},ns=function(n,e,t){if(!Oa(n))throw Error(J(405));var l=t!=null&&t.hydratedSources||null,r=!1,u="",o=Yc;if(t!==null&&t!==void 0&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Ic(e,null,n,1,t!=null?t:null,r,!1,u,o),n[it]=e.current,Vr(n),l)for(n=0;n<l.length;n++)t=l[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Ki(e)},es=function(n,e,t){if(!Bi(e))throw Error(J(200));return Ji(null,n,e,!1,t)},ts=function(n){if(!Bi(n))throw Error(J(40));return n._reactRootContainer?(tl(function(){Ji(null,null,n,!1,function(){n._reactRootContainer=null,n[it]=null})}),!0):!1},ls,rs=function(n,e,t,l){if(!Bi(t))throw Error(J(200));if(n==null||n._reactInternals===void 0)throw Error(J(38));return Ji(n,e,t,!1,l)},us="18.3.1-next-f1338f8080-20240426";var is=Ip(()=>{jd=Gt(bl(),1),zn=Gt(A0(),1);Rd=new Set,Dr={};ut=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tf=Object.prototype.hasOwnProperty,ch=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,I0={},Y0={};Gn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Gn[n]=new re(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Gn[e]=new re(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Gn[n]=new re(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Gn[n]=new re(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Gn[n]=new re(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Gn[n]=new re(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Gn[n]=new re(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Gn[n]=new re(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Gn[n]=new re(n,5,!1,n.toLowerCase(),null,!1,!1)});Rf=/[\-:]([a-z])/g;"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Rf,xf);Gn[e]=new re(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Rf,xf);Gn[e]=new re(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Rf,xf);Gn[e]=new re(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Gn[n]=new re(n,1,!1,n.toLowerCase(),null,!1,!1)});Gn.xlinkHref=new re("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Gn[n]=new re(n,1,!1,n.toLowerCase(),null,!0,!0)});at=jd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Uu=Symbol.for("react.element"),vl=Symbol.for("react.portal"),hl=Symbol.for("react.fragment"),na=Symbol.for("react.strict_mode"),lf=Symbol.for("react.profiler"),xd=Symbol.for("react.provider"),bd=Symbol.for("react.context"),ea=Symbol.for("react.forward_ref"),rf=Symbol.for("react.suspense"),uf=Symbol.for("react.suspense_list"),ta=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),n1=Symbol.for("react.offscreen"),q0=Symbol.iterator;Un=Object.assign;cr=Array.isArray;i1=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,l,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,l,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{Mu=Mu||document.createElement("div"),Mu.innerHTML="<svg>"+e.valueOf().toString()+"</svg>";for(e=Mu.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});_r={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},_h=["Webkit","ms","Moz","O"];Object.keys(_r).forEach(function(n){_h.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),_r[e]=_r[n]})});Nh=Un({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});if(ut)try{Xt={},Object.defineProperty(Xt,"passive",{get:function(){kf=!0}}),window.addEventListener("test",Xt,Xt),window.removeEventListener("test",Xt,Xt)}catch(n){kf=!1}Sh={onError:function(n){Nr=!0,ti=n}};k1=zn.unstable_scheduleCallback,ed=zn.unstable_cancelCallback,zh=zn.unstable_shouldYield,Ch=zn.unstable_requestPaint,Mn=zn.unstable_now,Dh=zn.unstable_getCurrentPriorityLevel,ra=zn.unstable_ImmediatePriority,_1=zn.unstable_UserBlockingPriority,ri=zn.unstable_NormalPriority,Fh=zn.unstable_LowPriority,N1=zn.unstable_IdlePriority;He=Math.clz32?Math.clz32:Qh,$h=Math.log,Mh=Math.LN2;Pu=[],$r=new Map,Mr=new Map,mt=[],Hh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");Ul=at.ReactCurrentBatchConfig;Jl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},aa=ve(Jl),Ar=Un({},Jl,{view:0,detail:0}),Wh=ve(Ar),Ci=Un({},Ar,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:da,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){if("movementX"in n)return n.movementX;return n!==ir&&(ir&&n.type==="mousemove"?(Oo=n.screenX-ir.screenX,Wo=n.screenY-ir.screenY):Wo=Oo=0,ir=n),Oo},movementY:function(n){return"movementY"in n?n.movementY:Wo}}),ud=ve(Ci),Gh=Un({},Ci,{dataTransfer:0}),Zh=ve(Gh),Xh=Un({},Ar,{relatedTarget:0}),Go=ve(Xh),Ah=Un({},Jl,{animationName:0,elapsedTime:0,pseudoElement:0}),Ih=ve(Ah),Yh=Un({},Jl,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),qh=ve(Yh),yh=Un({},Jl,{data:0}),id=ve(yh),jh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};n2=Un({},Ar,{key:function(n){if(n.key){var e=jh[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Iu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Rh[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:da,charCode:function(n){return n.type==="keypress"?Iu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Iu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),e2=ve(n2),t2=Un({},Ci,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),od=ve(t2),l2=Un({},Ar,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:da}),r2=ve(l2),u2=Un({},Jl,{propertyName:0,elapsedTime:0,pseudoElement:0}),i2=ve(u2),o2=Un({},Ci,{deltaX:function(n){return"deltaX"in n?n.deltaX:("wheelDeltaX"in n)?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:("wheelDeltaY"in n)?-n.wheelDeltaY:("wheelDelta"in n)?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),f2=ve(o2),a2=[9,13,27,32],ca=ut&&"CompositionEvent"in window;ut&&"documentMode"in document&&(gr=document.documentMode);d2=ut&&"TextEvent"in window&&!gr,U1=ut&&(!ca||gr&&8<gr&&11>=gr),fd=String.fromCharCode(32);p2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};if(ut){if(ut){if(vr="oninput"in document,!vr)Yu=document.createElement("div"),Yu.setAttribute("oninput","return;"),vr=typeof Yu.oninput==="function";pr=vr}else pr=!1;T1=pr&&(!document.documentMode||9<document.documentMode)}Be=typeof Object.is==="function"?Object.is:g2;E2=ut&&"documentMode"in document&&11>=document.documentMode;_l={animationend:Hu("Animation","AnimationEnd"),animationiteration:Hu("Animation","AnimationIteration"),animationstart:Hu("Animation","AnimationStart"),transitionend:Hu("Transition","TransitionEnd")},Zo={},K1={};ut&&(K1=document.createElement("div").style,("AnimationEvent"in window)||(delete _l.animationend.animation,delete _l.animationiteration.animation,delete _l.animationstart.animation),("TransitionEvent"in window)||delete _l.transitionend.transition);B1=Fi("animationend"),J1=Fi("animationiteration"),O1=Fi("animationstart"),W1=Fi("transitionend"),G1=new Map,hd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");for(hr=0;hr<hd.length;hr++)mr=hd[hr],Lf=mr.toLowerCase(),zf=mr[0].toUpperCase()+mr.slice(1),$t(Lf,"on"+zf);$t(B1,"onAnimationEnd");$t(J1,"onAnimationIteration");$t(O1,"onAnimationStart");$t("dblclick","onDoubleClick");$t("focusin","onFocus");$t("focusout","onBlur");$t(W1,"onTransitionEnd");Ql("onMouseEnter",["mouseout","mouseover"]);Ql("onMouseLeave",["mouseout","mouseover"]);Ql("onPointerEnter",["pointerout","pointerover"]);Ql("onPointerLeave",["pointerout","pointerover"]);ll("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ll("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ll("onBeforeInput",["compositionend","keypress","textInput","paste"]);ll("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ll("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ll("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));kr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w2=new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));Ku="_reactListening"+Math.random().toString(36).slice(2);L2=/\r\n?/g,z2=/\u0000|\uFFFD/g;Uf=typeof setTimeout==="function"?setTimeout:void 0,C2=typeof clearTimeout==="function"?clearTimeout:void 0,Nd=typeof Promise==="function"?Promise:void 0,D2=typeof queueMicrotask==="function"?queueMicrotask:typeof Nd<"u"?function(n){return Nd.resolve(null).then(n).catch(F2)}:Uf;Ol=Math.random().toString(36).slice(2),qe="__reactFiber$"+Ol,Kr="__reactProps$"+Ol,it="__reactContainer$"+Ol,$f="__reactEvents$"+Ol,U2="__reactListeners$"+Ol,$2="__reactHandles$"+Ol;Mf=[];Ut={},yn=Mt(Ut),oe=Mt(!1),xt=Ut;Sl=[],Ee=[];Q2=at.ReactCurrentBatchConfig;Vl=j1(!0),R1=j1(!1),vi=Mt(null);Yr={},je=Mt(Yr),Br=Mt(Yr),Jr=Mt(Yr);Dn=Mt(0);qo=[];yu=at.ReactCurrentDispatcher,yo=at.ReactCurrentBatchConfig;Ni={readContext:Ce,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},K2={readContext:Ce,useCallback:function(n,e){return Ye().memoizedState=[n,e===void 0?null:e],n},useContext:Ce,useEffect:Ud,useImperativeHandle:function(n,e,t){return t=t!==null&&t!==void 0?t.concat([n]):null,ju(4194308,4,cc.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ju(4194308,4,n,e)},useInsertionEffect:function(n,e){return ju(4,2,n,e)},useMemo:function(n,e){var t=Ye();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var l=Ye();return e=t!==void 0?t(e):e,l.memoizedState=l.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},l.queue=n,n=n.dispatch=V2.bind(null,Fn,n),[l.memoizedState,n]},useRef:function(n){var e=Ye();return n={current:n},e.memoizedState=n},useState:Fd,useDebugValue:Fa,useDeferredValue:function(n){return Ye().memoizedState=n},useTransition:function(){var n=Fd(!1),e=n[0];return n=P2.bind(null,n[1]),Ye().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var l=Fn,r=Ye();if(Ln){if(t===void 0)throw Error(J(407));t=t()}else{if(t=e(),Kn===null)throw Error(J(349));(nl&30)!==0||lc(l,e,t)}r.memoizedState=t;var u={value:t,getSnapshot:e};return r.queue=u,Ud(uc.bind(null,l,u,n),[n]),l.flags|=2048,Gr(9,rc.bind(null,l,u,t,e),void 0,null),t},useId:function(){var n=Ye(),e=Kn.identifierPrefix;if(Ln){var t=lt,l=tt;t=(l&~(1<<32-He(l)-1)).toString(32)+t,e=":"+e+"R"+t,t=Or++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=T2++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},B2={readContext:Ce,useCallback:pc,useContext:Ce,useEffect:Da,useImperativeHandle:sc,useInsertionEffect:ac,useLayoutEffect:dc,useMemo:vc,useReducer:jo,useRef:fc,useState:function(){return jo(Wr)},useDebugValue:Fa,useDeferredValue:function(n){var e=De();return hc(e,Pn.memoizedState,n)},useTransition:function(){var n=jo(Wr)[0],e=De().memoizedState;return[n,e]},useMutableSource:ec,useSyncExternalStore:tc,useId:mc,unstable_isNewReconciler:!1},J2={readContext:Ce,useCallback:pc,useContext:Ce,useEffect:Da,useImperativeHandle:sc,useInsertionEffect:ac,useLayoutEffect:dc,useMemo:vc,useReducer:Ro,useRef:fc,useState:function(){return Ro(Wr)},useDebugValue:Fa,useDeferredValue:function(n){var e=De();return Pn===null?e.memoizedState=n:hc(e,Pn.memoizedState,n)},useTransition:function(){var n=Ro(Wr)[0],e=De().memoizedState;return[n,e]},useMutableSource:ec,useSyncExternalStore:tc,useId:mc,unstable_isNewReconciler:!1};Qi={isMounted:function(n){return(n=n._reactInternals)?rl(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var l=le(),r=Ct(n),u=rt(l,r);u.payload=e,t!==void 0&&t!==null&&(u.callback=t),e=Lt(n,u,r),e!==null&&(Ke(e,n,r,l),qu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var l=le(),r=Ct(n),u=rt(l,r);u.tag=1,u.payload=e,t!==void 0&&t!==null&&(u.callback=t),e=Lt(n,u,r),e!==null&&(Ke(e,n,r,l),qu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=le(),l=Ct(n),r=rt(t,l);r.tag=2,e!==void 0&&e!==null&&(r.callback=e),e=Lt(n,r,l),e!==null&&(Ke(e,n,l,t),qu(e,n,l))}};O2=typeof WeakMap==="function"?WeakMap:Map;W2=at.ReactCurrentOwner;Of={dehydrated:null,treeContext:null,retryLane:0};Uc=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Gf=function(){};$c=function(n,e,t,l){var r=n.memoizedProps;if(r!==l){n=e.stateNode,yt(je.current);var u=null;switch(t){case"input":r=ff(n,r),l=ff(n,l),u=[];break;case"select":r=Un({},r,{value:void 0}),l=Un({},l,{value:void 0}),u=[];break;case"textarea":r=cf(n,r),l=cf(n,l),u=[];break;default:typeof r.onClick!=="function"&&typeof l.onClick==="function"&&(n.onclick=ai)}pf(t,l);var o;t=null;for(_ in r)if(!l.hasOwnProperty(_)&&r.hasOwnProperty(_)&&r[_]!=null)if(_==="style"){var c=r[_];for(o in c)c.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else _!=="dangerouslySetInnerHTML"&&_!=="children"&&_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(Dr.hasOwnProperty(_)?u||(u=[]):(u=u||[]).push(_,null));for(_ in l){var p=l[_];if(c=r!=null?r[_]:void 0,l.hasOwnProperty(_)&&p!==c&&(p!=null||c!=null))if(_==="style")if(c){for(o in c)!c.hasOwnProperty(o)||p&&p.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in p)p.hasOwnProperty(o)&&c[o]!==p[o]&&(t||(t={}),t[o]=p[o])}else t||(u||(u=[]),u.push(_,t)),t=p;else _==="dangerouslySetInnerHTML"?(p=p?p.__html:void 0,c=c?c.__html:void 0,p!=null&&c!==p&&(u=u||[]).push(_,p)):_==="children"?typeof p!=="string"&&typeof p!=="number"||(u=u||[]).push(_,""+p):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&(Dr.hasOwnProperty(_)?(p!=null&&_==="onScroll"&&Nn("scroll",n),u||c===p||(u=[])):(u=u||[]).push(_,p))}t&&(u=u||[]).push("style",t);var _=u;if(e.updateQueue=_)e.flags|=4}};Mc=function(n,e,t,l){t!==l&&(e.flags|=4)};I2=typeof WeakSet==="function"?WeakSet:Set;y2=Math.ceil,gi=at.ReactCurrentDispatcher,$a=at.ReactCurrentOwner,ze=at.ReactCurrentBatchConfig,zl=Mt(0);Zc=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||oe.current)ie=!0;else{if((n.lanes&t)===0&&(e.flags&128)===0)return ie=!1,Z2(n,e,t);ie=(n.flags&131072)!==0?!0:!1}else ie=!1,Ln&&(e.flags&1048576)!==0&&Y1(e,pi,e.index);switch(e.lanes=0,e.tag){case 2:var l=e.type;Ru(n,e),n=e.pendingProps;var r=Tl(e,yn.current);$l(e,t),r=za(null,e,l,n,r,t);var u=Ca();return e.flags|=1,typeof r==="object"&&r!==null&&typeof r.render==="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,fe(l)?(u=!0,ci(e)):u=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,ga(e),r.updater=Qi,e.stateNode=r,r._reactInternals=e,Hf(e,l,n,t),e=Jf(null,e,l,!0,u,t)):(e.tag=0,Ln&&u&&pa(e),te(null,e,r,t),e=e.child),e;case 16:l=e.elementType;n:{switch(Ru(n,e),n=e.pendingProps,r=l._init,l=r(l._payload),e.type=l,r=e.tag=r4(l),n=Te(l,n),r){case 0:e=Bf(null,e,l,n,t);break n;case 1:e=Kd(null,e,l,n,t);break n;case 11:e=Vd(null,e,l,n,t);break n;case 14:e=Hd(null,e,l,Te(l.type,n),t);break n}throw Error(J(306,l,""))}return e;case 0:return l=e.type,r=e.pendingProps,r=e.elementType===l?r:Te(l,r),Bf(n,e,l,r,t);case 1:return l=e.type,r=e.pendingProps,r=e.elementType===l?r:Te(l,r),Kd(n,e,l,r,t);case 3:n:{if(Cc(e),n===null)throw Error(J(387));l=e.pendingProps,u=e.memoizedState,r=u.element,b1(n,e),mi(e,l,null,t);var o=e.memoizedState;if(l=o.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){r=Kl(Error(J(423)),e),e=Bd(n,e,l,t,r);break n}else if(l!==r){r=Kl(Error(J(424)),e),e=Bd(n,e,l,t,r);break n}else for(se=wt(e.stateNode.containerInfo.firstChild),pe=e,Ln=!0,Ve=null,t=R1(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Pl(),l===r){e=ft(n,e,t);break n}te(n,e,l,t)}e=e.child}return e;case 5:return nc(e),n===null&&Tf(e),l=e.type,r=e.pendingProps,u=n!==null?n.memoizedProps:null,o=r.children,Ff(l,r)?o=null:u!==null&&Ff(l,u)&&(e.flags|=32),zc(n,e),te(n,e,o,t),e.child;case 6:return n===null&&Tf(e),null;case 13:return Dc(n,e,t);case 4:return Sa(e,e.stateNode.containerInfo),l=e.pendingProps,n===null?e.child=Vl(e,null,l,t):te(n,e,l,t),e.child;case 11:return l=e.type,r=e.pendingProps,r=e.elementType===l?r:Te(l,r),Vd(n,e,l,r,t);case 7:return te(n,e,e.pendingProps,t),e.child;case 8:return te(n,e,e.pendingProps.children,t),e.child;case 12:return te(n,e,e.pendingProps.children,t),e.child;case 10:n:{if(l=e.type._context,r=e.pendingProps,u=e.memoizedProps,o=r.value,kn(vi,l._currentValue),l._currentValue=o,u!==null)if(Be(u.value,o)){if(u.children===r.children&&!oe.current){e=ft(n,e,t);break n}}else for(u=e.child,u!==null&&(u.return=e);u!==null;){var c=u.dependencies;if(c!==null){o=u.child;for(var p=c.firstContext;p!==null;){if(p.context===l){if(u.tag===1){p=rt(-1,t&-t),p.tag=2;var _=u.updateQueue;if(_!==null){_=_.shared;var z=_.pending;z===null?p.next=p:(p.next=z.next,z.next=p),_.pending=p}}u.lanes|=t,p=u.alternate,p!==null&&(p.lanes|=t),Pf(u.return,t,e),c.lanes|=t;break}p=p.next}}else if(u.tag===10)o=u.type===e.type?null:u.child;else if(u.tag===18){if(o=u.return,o===null)throw Error(J(341));o.lanes|=t,c=o.alternate,c!==null&&(c.lanes|=t),Pf(o,t,e),o=u.sibling}else o=u.child;if(o!==null)o.return=u;else for(o=u;o!==null;){if(o===e){o=null;break}if(u=o.sibling,u!==null){u.return=o.return,o=u;break}o=o.return}u=o}te(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,l=e.pendingProps.children,$l(e,t),r=Ce(r),l=l(r),e.flags|=1,te(n,e,l,t),e.child;case 14:return l=e.type,r=Te(l,e.pendingProps),r=Te(l.type,r),Hd(n,e,l,r,t);case 15:return wc(n,e,e.type,e.pendingProps,t);case 17:return l=e.type,r=e.pendingProps,r=e.elementType===l?r:Te(l,r),Ru(n,e),e.tag=1,fe(l)?(n=!0,ci(e)):n=!1,$l(e,t),gc(e,l,r),Hf(e,l,r,t),Jf(null,e,l,!0,n,t);case 19:return Fc(n,e,t);case 22:return Lc(n,e,t)}throw Error(J(156,e.tag))};Yc=typeof reportError==="function"?reportError:function(n){console.error(n)};Ki.prototype.render=Ja.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(J(409));Hi(n,e,null,null)};Ki.prototype.unmount=Ja.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;tl(function(){Hi(null,n,null,null)}),e[it]=null}};Ki.prototype.unstable_scheduleHydration=function(n){if(n){var e=L1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<mt.length&&e!==0&&e<mt[t].priority;t++);mt.splice(t,0,n),t===0&&C1(n)}};E1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=sr(e.pendingLanes);t!==0&&(ua(e,t|1),ae(e,Mn()),(sn&6)===0&&(Bl=Mn()+500,Qt()))}break;case 13:tl(function(){var l=ot(n,1);if(l!==null){var r=le();Ke(l,n,1,r)}}),Ba(n,1)}};ia=function(n){if(n.tag===13){var e=ot(n,134217728);if(e!==null){var t=le();Ke(e,n,134217728,t)}Ba(n,134217728)}};w1=function(n){if(n.tag===13){var e=Ct(n),t=ot(n,e);if(t!==null){var l=le();Ke(t,n,e,l)}Ba(n,e)}};L1=function(){return hn};z1=function(n,e){var t=hn;try{return hn=n,e()}finally{hn=t}};mf=function(n,e,t){switch(e){case"input":if(af(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]');for(e=0;e<t.length;e++){var l=t[e];if(l!==n&&l.form===n.form){var r=Ui(l);if(!r)throw Error(J(90));t1(l),af(l,r)}}}break;case"textarea":r1(n,t);break;case"select":e=t.value,e!=null&&Cl(n,!!t.multiple,e,!1)}};c1=Ta;s1=tl;a4={usingClientEntryPoint:!1,Events:[Ir,Nl,Ui,a1,d1,Ta]},ar={findFiberByHostInstance:Yt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},d4={bundleType:ar.bundleType,version:ar.version,rendererPackageName:ar.rendererPackageName,rendererConfig:ar.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:at.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=h1(n),n===null?null:n.stateNode},findFiberByHostInstance:ar.findFiberByHostInstance||o4,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){if(pl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!pl.isDisabled&&pl.supportsFiber)try{zi=pl.inject(d4),ye=pl}catch(n){}}qc=a4,ls=Ta});var as=_u((om,fs)=>{is();function os(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=="function")return;try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(os)}catch(n){console.error(n)}}os(),fs.exports=Wa});var ds=_u((s4)=>{var qr=Gt(as(),1);s4.createRoot=qr.createRoot,s4.hydrateRoot=qr.hydrateRoot;var c4});var ep=Gt(bl(),1),tp=Gt(ds(),1);var X=Gt(bl(),1);var cs=Gt(bl(),1),p4=Symbol.for("react.element"),v4=Symbol.for("react.fragment"),h4=Object.prototype.hasOwnProperty,m4=cs.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,k4={key:!0,ref:!0,__self:!0,__source:!0};function ss(n,e,t){var l,r={},u=null,o=null;t!==void 0&&(u=""+t),e.key!==void 0&&(u=""+e.key),e.ref!==void 0&&(o=e.ref);for(l in e)h4.call(e,l)&&!k4.hasOwnProperty(l)&&(r[l]=e[l]);if(n&&n.defaultProps)for(l in e=n.defaultProps,e)r[l]===void 0&&(r[l]=e[l]);return{$$typeof:p4,type:n,key:u,ref:o,props:r,_owner:m4.current}}var Ga=v4,k=ss,w=ss;
const __PizzaReact = X;
const __PizzaReactDefault = ep.default;
const __PizzaReactDOMClient = tp;
const __PizzaJsx = k;
const __PizzaJsxs = w;
const __PizzaFragment = Ga;
(() => {

const React = __PizzaReactDefault;
const { createRoot } = __PizzaReactDOMClient;


const { useEffect, useRef, useState } = __PizzaReact;


var STORAGE_KEY = "pizza-imperium-live-server-v1";
var ALLOWED = ["spieler-profile", "imperium-kampagne", "imperium-sandbox", "pizzeria-save"];
function seedDb() {
  return {
    collections: {
      "spieler-profile": [{
        id: "profil-obi-pizza-67",
        createdAt: 1735689600000,
        value: {
          pid: "p-obi-pizza-67",
          name: "ObiPizza67",
          avatar: { skin: 1, hairStyle: "short", hair: 0, shirt: 6 }
        }
      }],
      "imperium-kampagne": [],
      "imperium-sandbox": [],
      "pizzeria-save": []
    },
    idempotency: {}
  };
}
function loadDb() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const db2 = seedDb();
      saveDb(db2);
      return db2;
    }
    const db = JSON.parse(raw);
    if (!db || typeof db !== "object")
      return seedDb();
    db.collections ??= {};
    db.idempotency ??= {};
    for (const name of ALLOWED)
      db.collections[name] ??= [];
    return db;
  } catch {
    return seedDb();
  }
}
function saveDb(db) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}
var clone = (v) => JSON.parse(JSON.stringify(v));
async function api(action, args) {
  const collectionName = String(args.collection ?? "");
  if (!ALLOWED.includes(collectionName))
    throw new Error("Unbekannte Sammlung");
  const db = loadDb();
  const records = db.collections[collectionName];
  if (action === "records.list") {
    const limit = Math.max(1, Math.min(500, Number(args.limit ?? 100)));
    return { records: clone(records.slice(-limit)) };
  }
  if (action === "records.get") {
    const rec = records.find((r) => r.id === args.id);
    if (!rec)
      throw new Error("Nicht gefunden");
    return clone(rec);
  }
  if (action === "records.create") {
    const key = args.idempotency_key ? String(args.idempotency_key) : null;
    if (key && db.idempotency[key]) {
      const old = (db.collections[db.idempotency[key].collection] ?? []).find((r) => r.id === db.idempotency[key].id);
      if (old)
        return clone(old);
    }
    const rec = {
      id: `rec-${Date.now()}-${Math.floor(Math.random() * 1e9)}`,
      value: clone(args.value ?? {}),
      createdAt: Date.now()
    };
    records.push(rec);
    if (key)
      db.idempotency[key] = { collection: collectionName, id: rec.id };
    saveDb(db);
    return clone(rec);
  }
  if (action === "records.replace") {
    let rec = records.find((r) => r.id === args.id);
    if (!rec) {
      rec = { id: String(args.id), value: {}, createdAt: Date.now() };
      records.push(rec);
    }
    rec.value = clone(args.value ?? {});
    saveDb(db);
    return clone(rec);
  }
  if (action === "records.delete") {
    const before = records.length;
    db.collections[collectionName] = records.filter((r) => r.id !== args.id);
    saveDb(db);
    return { deleted: before !== db.collections[collectionName].length };
  }
  throw new Error(`Unbekannte Aktion: ${action}`);
}


const jsx = __PizzaJsx; const jsxs = __PizzaJsxs; const Fragment = __PizzaFragment;
var PIX_PALETTE = {
  K: "#2b1708",
  R: "#c93a2e",
  r: "#8e2a20",
  G: "#4c9440",
  g: "#2e5a2a",
  Y: "#e8a81c",
  y: "#ffd968",
  W: "#f7ead0",
  B: "#6b4226",
  b: "#c49a5e",
  S: "#f2c094",
  P: "#e84a6f",
  U: "#2e6f8e",
  u: "#9ad1ff",
  O: "#e86a1e",
  X: "#a8a29a",
  x: "#55504a",
  T: "#2a8a7a",
  V: "#7a4a9e"
};
var PIX_ICONS = {
  coin: ["...KKKKKK...", "..KYYYYYYK..", ".KYyYYYYyYK.", ".KYyKKKKyYK.", ".KYyKYYyYYK.", "KYyKKKKYYyYK", "KYyKYYYYyYYK", ".KYyKKKKyYK.", ".KYyYYYYyYK.", ".KYYyYYyYYK.", "..KYYYYYYK..", "...KKKKKK..."],
  star: [".....KK.....", "....KYYK....", "....KYYK....", "...KYYYYK...", "KKKYYYYYYKKK", ".KYYYYYYYYK.", "..KYYYYYYK..", "..KYYKKYYK..", ".KYYK..KYYK.", ".KYK....KYK.", "KK........KK", "............"],
  users: ["..KKK...KKK.", ".KSSSK.KSSSK", ".KSKSK.KSKSK", "..KKK...KKK.", ".KRRRK.KUUUK", "KRRRRRKUUUUK", "KRRKRRKUKUUK", "KRRRRRKUUUUK", "KRRRRRKUUUUK", ".KKKKK.KKKK.", "............", "............"],
  pause: [".KKK....KKK.", ".KYK....KYK.", ".KyK....KyK.", ".KYK....KYK.", ".KyK....KyK.", ".KYK....KYK.", ".KyK....KyK.", ".KYK....KYK.", ".KyK....KyK.", ".KKK....KKK.", "............", "............"],
  play: [".KK.........", ".KGGK.......", ".KGGGGK.....", ".KGGGGGGK...", ".KGGGGGGGGK.", ".KGGGGGGGGGK", ".KGGGGGGGGK.", ".KGGGGGGK...", ".KGGGGK.....", ".KGGK.......", ".KK.........", "............"],
  fast: ["KK....KK....", "KGK...KGK...", "KGGK..KGGK..", "KGGGK.KGGGK.", "KGGGGKKGGGGK", "KGGGGGKGKKGK", "KGGGGKKGGGGK", "KGGGK.KGGGK.", "KGGK..KGGK..", "KGK...KGK...", "KK....KK....", "............"],
  volume: ["....KK......", "...KXXK..K..", "..KXXXK.K.K.", ".KXXXXK..K..", "KXXXXXXK.K.K", "KXXXXXXK..K.", "KXXXXXXK.K.K", ".KXXXXK..K..", "..KXXXK.K.K.", "...KXXK..K..", "....KK......", "............"],
  mute: ["....KK......", "...KXXK.K.K.", "..KXXXK..K..", ".KXXXXK.KK..", "KXXXXXXKK...", "KXXXXXXK....", "KXXXXXXKK...", ".KXXXXK.KK..", "..KXXXK..K..", "...KXXK.K.K.", "....KK......", "............"],
  help: ["...KKKKKK...", "..KUUUUUUK..", ".KUWWWWWWUK.", ".KUWKKKKWUK.", "KUWKWWKWKUK.", "KUWKKKKWUK..", "KUWWKKWWUK..", ".KUWWWWUUK..", ".KUWWKKWUK..", "..KUWWKUK...", "...KKKKKK...", "............"],
  hammer: ["..KKKKKK....", ".KXXXXXXK...", "KXxXXXXxXK..", "KXXXXXXXXK..", ".KKKKKKKK...", "....KBBK....", "...KBBK.....", "..KBBK......", ".KBBK.......", ".KBK........", "KKK.........", "............"],
  utensils: [".KK..K...KK.", ".KWK.K..KWK.", ".KWK.K.KWWK.", ".KWK.KKWWK..", "..KK.KWWK...", "...K.KWK....", "...K.KWK....", "...K.KWK....", "...K.KWK....", "...K.KWK....", "..KKK.KKK...", "............"],
  trend: ["..........KK", ".........KYK", "........KYKK", ".......KY.K.", ".KK...KY....", "KGGK.KY.....", "KGGKKY......", "KGGGGK......", "KKKKKKKKKKKK", "K..........K", "KKKKKKKKKKKK", "............"],
  target: ["..KKKKKKKK..", ".KRRRRRRRRK.", "KRWWWWWWWWRK", "KRWKKKKKKWRK", "KRWKRRRRKWRK", "KRWKRyyRKWRK", "KRWKRRRRKWRK", "KRWKKKKKKWRK", "KRWWWWWWWWRK", ".KRRRRRRRRK.", "..KKKKKKKK..", "............"],
  trash: ["....KKKK....", "...KXXXXK...", ".KKKKKKKKKK.", "..KXXXXXXK..", "..KXKXXKXK..", "..KXKXXKXK..", "..KXKXXKXK..", "..KXKXXKXK..", "...KXXXXK...", "...KKKKKK...", "............", "............"],
  save: [".KKKKKKKKK..", ".KUUUUUUXK..", ".KUKKKKUXK..", ".KUKWWKUXK..", ".KUKKKKUXK..", ".KUUUUUUUK..", ".KUKKKKKUK..", ".KUKWWWWUK..", ".KUKWKKWUK..", ".KUKWWWWUK..", ".KKKKKKKKK..", "............"],
  rotate: ["...KKKKK....", "..KGGGGGK.K.", ".KGGK.KGGKKK", "KGGK...KGGK.", "KGK.....KK..", "KGK.........", "KGGK........", ".KGGK...KK..", "..KGGGGGGK..", "...KKKKKK...", "............", "............"],
  x: ["KK........KK", "KRK......KRK", ".KRK....KRK.", "..KRK..KRK..", "...KRKKRK...", "....KRRK....", "...KRKKRK...", "..KRK..KRK..", ".KRK....KRK.", "KRK......KRK", "KK........KK", "............"],
  plus: ["....KKKK....", "....KGGK....", "....KGGK....", "....KGGK....", "KKKKGGGGKKKK", "KGGGGGGGGGGK", "KGGGGGGGGGGK", "KKKKGGGGKKKK", "....KGGK....", "....KGGK....", "....KGGK....", "....KKKK...."],
  minus: ["............", "............", "............", "............", "KKKKKKKKKKKK", "KRRRRRRRRRRK", "KRRRRRRRRRRK", "KKKKKKKKKKKK", "............", "............", "............", "............"],
  chef: ["...KKKKKK...", "..KWWWWWWK..", ".KWWWWWWWWK.", "KWWKWWWWKWWK", "KWWWWWWWWWWK", ".KWWWWWWWWK.", "..KKKKKKKK..", "..KWWWWWWK..", "..KWKWWKWK..", "..KWWWWWWK..", "..KKKKKKKK..", "............"],
  flame: [".....KK.....", "....KYYK....", "....KYYK....", "...KYOOYK...", "...KOOOOK...", "..KOORRROK..", "..KORRRROK..", ".KORRY YROK.", ".KORYyyYROK.", "..KORRRROK..", "...KKKKKK...", "............"],
  sparkles: [".....KK.....", "....KYYK....", "....KYYK....", ".K.KYYYYK.K.", "..KYYYYYYK..", "KKYYYYYYYYKK", "..KYYYYYYK..", ".K.KYYYYK.K.", "....KYYK....", "....KYYK....", ".....KK.....", "............"],
  leaf: [".......KKKK.", ".....KKGGGGK", "....KGGgGGGK", "...KGGgGGGK.", "..KGGgGGK...", ".KGGgGGK....", "KGGgGK......", "KGgGK.......", "KKK.........", "............", "............", "............"],
  lamp: ["....KKKK....", "...KRRRRK...", "..KRRyyRRK..", ".KRRyyyyRRK.", "KKKKKKKKKKKK", "....KBBK....", "....KBBK....", "....KBBK....", "....KBBK....", "...KKBBKK...", "..KBBBBBBK..", "..KKKKKKKK.."],
  image: ["KKKKKKKKKKKK", "KuuuuuuuuuuK", "KuYYuuuuuuuK", "KuYYuuKKuuuK", "KuuuuKGGKuuK", "KuuuKGGGGKUK", "KuuKGGgGGGGK", "KuKGGgGGgGGK", "KKKKKKKKKKKK", "KBBBBBBBBBBK", "KKKKKKKKKKKK", "............"],
  cup: ["...KKKKKK...", "..KPPPPPPK.K", "..KPWWWWPKK.", "..KPWPPWPK..", "..KPWPPWPK..", "...KPPPPK...", "...KPWPPK...", "....KPPK....", "...KKKKKK...", "..KuuuuuuK..", "..KKKKKKKK..", "............"],
  store: [".KKKKKKKKKK.", "KRRKWWKRRKWK", "KRRKWWKRRKWK", ".KKKKKKKKKK.", "..KWWWWWWK..", "..KWKKKKWK..", "..KWKuuKWK..", "..KWKuuKWK..", "..KWKKKKWK..", "..KWWWWWWK..", "..KKKKKKKK..", "............"],
  pizza: ["KKKKKKKKKKKK", "KbbbbbbbbbbK", ".KYYYYYYYYK.", "..KYRRYYRK..", "...KYYYYK...", "...KYGGYK...", "....KYYK....", "....KYRK....", ".....KK.....", ".....KK.....", "............", "............"],
  calendar: [".KK......KK.", ".KXK....KXK.", "KKKKKKKKKKKK", "KRRRRRRRRRRK", "KRRWRRWRRWRK", "KKKKKKKKKKKK", "KWKWKWKWKWK.", "KKKKKKKKKKKK", "KWKWKRRKWK..", "KKKKKKKKKKKK", "............", "............"],
  check: ["..........KK", ".........KGK", "........KGK.", ".......KGK..", "KK....KGK...", "KGK..KGK....", ".KGKKGK.....", "..KGGK......", "...KK.......", "............", "............", "............"],
  coffee: ["...K..K.....", "..K....K....", ".KKKKKKKKK..", ".KBBBBBBBK.K", ".KBbbbbbBKK.", ".KBbbbbbBK..", ".KBBBBBBBK..", "..KKKKKKK...", ".KXXXXXXXXK.", "..KKKKKKKK..", "............", "............"],
  icecream: ["....KKKK....", "...KPPPPK...", "..KPWPPPPK..", "..KPPPPPWK..", "...KPPPPK...", "..KKKKKKKK..", "...KbbbbK...", "....KbbK....", "....KbK.....", ".....KK.....", "............", "............"],
  burger: ["...KKKKKK...", "..KbbbbbbK..", ".KbYbbYbbbK.", "KKKKKKKKKKKK", "KGGgGGgGGgGK", "KRRRRRRRRRRK", "KBBBBBBBBBBK", "KKKKKKKKKKKK", ".KbbbbbbbbK.", "..KKKKKKKK..", "............", "............"],
  fish: ["....KK......", "..KKUUUK....", ".KUUUUUUK.K.", "KUWKUUUUUKK.", "KUUUUUUUUUK.", "KUuUUuUUUKK.", ".KUUUUUUK.K.", "..KKUUUK....", "....KK......", "............", "............", "............"],
  building: ["..KKKKKKKK..", "..KXXXXXXK..", "..KXYYXXYK..", "..KXXXXXXK..", "..KXYXXYYK..", "..KXXXXXXK..", "KKKXYYXXYKKK", "KXXKXXXXKXXK", "KXYKXKKXKYXK", "KXXKXKKXKXXK", "KKKKKKKKKKKK", "............"],
  home: [".....KK.....", "....KRRK....", "...KRRRRK...", "..KRRRRRRK..", ".KRRRRRRRRK.", "KKKKKKKKKKKK", ".KWWWWWWWWK.", ".KWKWWWWKWK.", ".KWKWKKWKWK.", ".KWWWK.KWWK.", ".KKKKKKKKKK.", "............"],
  wrench: ["..KKK.......", ".KXXXK......", "KXXKXK......", "KXKKK.......", ".KXXK.......", "..KXXK......", "...KXXK.....", "....KXXK....", ".....KXXK...", "......KXXK..", ".......KKK..", "............"],
  alert: [".....KK.....", "....KYYK....", "....KYYK....", "...KYKKYK...", "...KYKKYK...", "..KYYKKYYK..", "..KYYKKYYK..", ".KYYYKKYYYK.", ".KYYYYYYYYK.", "KKYYYK KYYKK", "KYYYYYYYYYYK", "KKKKKKKKKKKK"],
  briefcase: ["....KKKK....", "...KBBBBK...", "KKKKKKKKKKKK", "KBBBBBBBBBBK", "KbbbbbbbbbbK", "KKKKKYYKKKKK", "KBBBBKYYKBBK", "KBBBBBBBBBBK", "KBBBBBBBBBBK", "KKKKKKKKKKKK", "............", "............"],
  wallet: [".KKKKKKKK...", ".KBBBBBBKK..", "KKKKKKKKKKKK", "KBBBBBBBBBBK", "KbbbbbbbbbbK", "KbbbbKKKKKKK", "KbbbbKYYKYK.", "KbbbbKKKKKKK", "KBBBBBBBBBBK", "KKKKKKKKKKKK", "............", "............"],
  zoomIn: ["...KKKKK....", "..KuuuuuK...", ".KuuKuuuK...", ".KuuKuuuK...", "KuuKKKKKuuK.", "KuuuuKuuuuK.", ".KuuKuuuK...", ".KuuuKuuK...", "..KuuuuuKK..", "...KKKKKXXK.", "........KXXK", ".........KKK"],
  zoomOut: ["...KKKKK....", "..KuuuuuK...", ".KuuuuuuuK..", ".KuuuuuuuK..", "KuuKKKKKuuK.", "KuuuuuuuuuK.", ".KuuuuuuuK..", ".KuuuuuuuK..", "..KuuuuuKK..", "...KKKKKXXK.", "........KXXK", ".........KKK"],
  doorOpen: [".KKKKKKKK...", ".KBBBBBBK...", ".KBKKKKBK...", ".KBKuuKBK...", ".KBKuuKBYK..", ".KBKuuKBK...", ".KBKuuKBK...", ".KBKKKKBK...", ".KBBBBBBK...", ".KKKKKKKK...", "............", "............"],
  doorClosed: [".KKKKKKKK...", ".KBBBBBBK...", ".KBKKKKBK...", ".KBKBBKBK...", ".KBKBBKBYK..", ".KBKBBKBK...", ".KBKBBKBK...", ".KBKKKKBK...", ".KBBBBBBK...", ".KKKKKKKK...", "............", "............"],
  grad: [".....KK.....", "..KKKKKKKK..", "KXXXXXXXXXXK", ".KKKKKKKKKK.", "...KXXXXK.K.", "...KXXXXK.K.", "...KXXXXKKY.", "....KKKK..Y.", "..........Y.", ".........KK.", "............", "............"],
  settings: ["....KKKK....", "....KXXK....", ".KKKXXXXKKK.", ".KXXXXXXXXK.", "..KXXKKXXK..", "KKKXK..KXKKK", "KKKXK..KXKKK", "..KXXKKXXK..", ".KXXXXXXXXK.", ".KKKXXXXKKK.", "....KXXK....", "....KKKK...."],
  crown: ["KK..KK..KK..", "KYK.KYK.KYK.", "KYYKKYYKKYYK", "KYYYYYYYYYYK", "KYRYYGGYYRYK", "KYYYYYYYYYYK", "KKKKKKKKKKKK", "............", "............", "............", "............", "............"],
  music: ["......KKKKK.", "......KPPPPK", "......KP.KPK", "......KP....", "......KP....", "......KP....", "...KKKKP....", "..KPPPPK....", ".KPWPPPK....", ".KPPPPK.....", "..KKKK......", "............"],
  gamepad: ["............", ".KKKKKKKKKK.", "KXXXXXXXXXXK", "KXKXXKXXYXXK", "KXKKKXXRXPXK", "KXKXXKXXGXXK", "KXXXXXXXXXXK", ".KKK....KKK.", "............", "............", "............", "............"],
  book: [".KKKK.KKKK..", "KWWWWKWWWWK.", "KWKKWK WKKWK", "KWWWWKWWWWK.", "KWKKWKWKKWK.", "KWWWWKWWWWK.", "KWWWWKWWWWK.", ".KKKK.KKKK..", "............", "............", "............", "............"],
  clock: ["...KKKKKK...", "..KWWWWWWK..", ".KWWWKWWWWK.", ".KWWWKWWWWK.", "KWWWWKWWWWWK", "KWWWWKKKKWWK", "KWWWWWWWWWWK", ".KWWWWWWWWK.", ".KWWWWWWWWK.", "..KWWWWWWK..", "...KKKKKK...", "............"],
  bulb: ["....KKKK....", "...KYYYYK...", "..KYyYYyYK..", "..KYyKKyYK..", "..KYYKKYYK..", "...KYYYYK...", "....KXXK....", "....KXXK....", "....KKKK....", "............", "............", "............"],
  waves: ["............", "..KK...KK...", ".KuuK.KuuK..", "KuuuuKuuuuK.", "............", "..KK...KK...", ".KUU K.KUU K", "KUUUUKUUUUK.", "............", "..KK...KK...", ".KuuK.KuuK..", "KuuuuKuuuuK."],
  trophy: ["KKKKKKKKKKKK", "KYYYYYYYYYYK", "KYKYYYYYYKYK", ".KYKYYYYKYK.", "..KYYYYYYK..", "...KYYYYK...", "....KYYK....", "....KYYK....", "...KKKKKK...", "..KBBBBBBK..", "..KKKKKKKK..", "............"],
  umbrella: [".....KK.....", "...KKRRKK...", "..KRRWWRRK..", ".KRRWWWWRRK.", "KRRWWRRWWRRK", "KKKKKKKKKKKK", ".....KBK....", ".....KBK....", ".....KBK....", ".....KBK....", "....KBK.....", ".....KK....."],
  flower: ["....KKKK....", "...KPPPPK...", "..KPPYYPPK..", "KPPKYYYYKPPK", "KPPKYYYYKPPK", "..KPPYYPPK..", "...KPPPPK...", "....KKKK....", ".....KGK....", ".K...KGK.K..", ".KGKKGK.KGK.", "..KKKKKKKK.."],
  landmark: [".....KK.....", "....KYYK....", "...KXXXXK...", "..KXXXXXXK..", ".KKKKKKKKKK.", ".KXKXKXKXK..", ".KXKXKXKXK..", ".KXKXKXKXK..", ".KXKXKXKXK..", "KKKKKKKKKKKK", "KXXXXXXXXXXK", "KKKKKKKKKKKK"],
  pin: ["...KKKKKK...", "..KRRRRRRK..", ".KRRWWRRRRK.", ".KRWWRRRRRK.", "KRRRRRRRRRRK", "KRRRRRRRRRRK", ".KRRRRRRRRK.", "..KRRRRRRK..", "...KRRRRK...", "....KRRK....", ".....KK.....", "............"],
  chevUp: ["............", ".....KK.....", "....KYYK....", "...KYYKYK...", "..KYYK.KYK..", ".KYYK...KYK.", "KYYK.....KYK", "KKK.......KK", "............", "............", "............", "............"],
  chevDown: ["............", "KKK.......KK", "KYYK.....KYK", ".KYYK...KYK.", "..KYYK.KYK..", "...KYYKYK...", "....KYYK....", ".....KK.....", "............", "............", "............", "............"],
  folder: [".KKKK.......", "KyyyyK......", "KyyyyKKKKKKK", "KyYYYYYYYYYK", "KyYYYYYYYYYK", "KyYYYYYYYYYK", "KYYYYYYYYYYK", "KKKKKKKKKKKK", "............", "............", "............", "............"],
  shield: [".KKKKKKKKKK.", "KUUUUUUUUUUK", "KUUUKYYKUUUK", "KUUUKYYKUUUK", "KUUUKYYKUUUK", ".KUUUUUUUUK.", ".KUUUUUUUUK.", "..KUUUUUUK..", "...KUUUUK...", "....KUUK....", ".....KK.....", "............"],
  package: ["..KKKKKKKK..", ".KbbbbbbbbK.", "KbKKKKKKKKbK", "KbbKbbbbKbbK", "KbbKbbbbKbbK", "KKKKKKKKKKKK", "KbbbbKbbbbK.", "KbbbbKbbbbK.", "KbbbbKbbbbK.", ".KKKKKKKKKK.", "............", "............"],
  signpost: ["....KKKK....", "....KBBK....", ".KKKKKKKKKK.", "KWWWWWWWWWBK", "KWKKWKKWWWBK", "KWWWWWWWWWBK", ".KKKKKKKKKK.", "....KBBK....", "....KBBK....", "...KKBBKK...", "..KBBBBBBK..", "..KKKKKKKK.."]
};
function makePixIcon(name) {
  return function PixIcon({ className }) {
    const ref = useRef(null);
    const grey = !!className && className.includes("text-stone-500");
    useEffect(() => {
      const canvas = ref.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx)
        return;
      const map = PIX_ICONS[name] ?? PIX_ICONS.sparkles;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      map.forEach((row, y) => {
        for (let x = 0;x < row.length; x++) {
          const ch = row[x];
          const col = PIX_PALETTE[ch];
          if (!col)
            continue;
          ctx.fillStyle = grey && (ch === "Y" || ch === "y") ? "#6b6259" : col;
          ctx.fillRect(x, y, 1, 1);
        }
      });
    }, [grey]);
    return /* @__PURE__ */ jsx("canvas", {
      ref,
      width: 12,
      height: 12,
      "aria-hidden": true,
      className: `pix-icon ${className ?? "h-5 w-5"}`
    });
  };
}
var Coins = makePixIcon("coin");
var Star = makePixIcon("star");
var Users = makePixIcon("users");
var Pause = makePixIcon("pause");
var Play = makePixIcon("play");
var FastForward = makePixIcon("fast");
var Volume2 = makePixIcon("volume");
var VolumeX = makePixIcon("mute");
var HelpCircle = makePixIcon("help");
var Hammer = makePixIcon("hammer");
var UtensilsCrossed = makePixIcon("utensils");
var TrendingUp = makePixIcon("trend");
var Target = makePixIcon("target");
var Trash2 = makePixIcon("trash");
var Save = makePixIcon("save");
var RotateCcw = makePixIcon("rotate");
var X = makePixIcon("x");
var Plus = makePixIcon("plus");
var Minus = makePixIcon("minus");
var ChefHat = makePixIcon("chef");
var Flame = makePixIcon("flame");
var Sparkles = makePixIcon("sparkles");
var Leaf = makePixIcon("leaf");
var Lamp = makePixIcon("lamp");
var ImageIcon = makePixIcon("image");
var CupSoda = makePixIcon("cup");
var Store = makePixIcon("store");
var Pizza = makePixIcon("pizza");
var CalendarDays = makePixIcon("calendar");
var Check = makePixIcon("check");
var Coffee = makePixIcon("coffee");
var IceCreamCone = makePixIcon("icecream");
var Beef = makePixIcon("burger");
var Fish = makePixIcon("fish");
var Building2 = makePixIcon("building");
var Home = makePixIcon("home");
var Wrench = makePixIcon("wrench");
var TriangleAlert = makePixIcon("alert");
var Briefcase = makePixIcon("briefcase");
var Wallet = makePixIcon("wallet");
var ZoomIn = makePixIcon("zoomIn");
var ZoomOut = makePixIcon("zoomOut");
var DoorOpen = makePixIcon("doorOpen");
var DoorClosed = makePixIcon("doorClosed");
var GraduationCap = makePixIcon("grad");
var Settings = makePixIcon("settings");
var Crown = makePixIcon("crown");
var Music = makePixIcon("music");
var Gamepad2 = makePixIcon("gamepad");
var BookOpen = makePixIcon("book");
var Clock = makePixIcon("clock");
var Lightbulb = makePixIcon("bulb");
var Waves = makePixIcon("waves");
var Trophy = makePixIcon("trophy");
var Umbrella = makePixIcon("umbrella");
var Flower2 = makePixIcon("flower");
var Landmark = makePixIcon("landmark");
var MapPin = makePixIcon("pin");
var ChevronUp = makePixIcon("chevUp");
var ChevronDown = makePixIcon("chevDown");
var Shield = makePixIcon("shield");
var Package = makePixIcon("package");
var Signpost = makePixIcon("signpost");
var DAY_LEN = 90;
var SIGN_VARIANTS = [
  { id: "kueche", label: "Küche", lines: ["KÜCHE"], bg: "#f7ead0", fg: "#9c2a20", cost: 35 },
  { id: "personal", label: "Nur Personal", lines: ["NUR", "PERSONAL"], bg: "#2b1708", fg: "#ffd968", cost: 35 },
  { id: "vip", label: "VIP-Bereich", lines: ["VIP"], bg: "#3a1e4a", fg: "#ffd968", cost: 45 },
  { id: "wc", label: "WC", lines: ["WC"], bg: "#2e6f8e", fg: "#ffffff", cost: 30 },
  { id: "ausgang", label: "Ausgang", lines: ["AUSGANG", ">>>"], bg: "#2e5a2a", fg: "#ffffff", cost: 35 },
  { id: "offen", label: "Offen/Geschlossen", lines: ["OFFEN"], bg: "#f7ead0", fg: "#2e5a2a", cost: 30 }
];
var signLabel = (id, designs) => SIGN_VARIANTS.find((v) => v.id === id)?.label ?? designs.find((d) => d.id === id)?.name ?? "Schild";
var SIZES = [
  { name: "Garage", cols: 12, rows: 9, floors: 1, cost: 0, unlock: 0 },
  { name: "Kleine Filiale", cols: 16, rows: 11, floors: 1, cost: 500, unlock: 300 },
  { name: "Restaurant", cols: 20, rows: 14, floors: 1, cost: 1500, unlock: 1500 },
  { name: "Großes Restaurant", cols: 26, rows: 18, floors: 2, cost: 4000, unlock: 4000 },
  { name: "Einkaufszentrum", cols: 34, rows: 22, floors: 3, cost: 9000, unlock: 9000 }
];
var TYPES = {
  pizza: {
    name: "Pizzeria",
    deviceName: "Pizzaofen",
    deviceEffect: "Backt 1 Pizza gleichzeitig",
    unlock: 0,
    premium: 0,
    icon: Pizza,
    floorA: "#ecd9ae",
    floorB: "#e0c894",
    wall: "#8e4430",
    accent: "#c93a2e",
    dishes: [
      { name: "Margherita", desc: "Tomate, Mozzarella, Basilikum", price: 8, bake: 0.85, color: "#3f7d3a" },
      { name: "Salami", desc: "Würzige Salami, viel Käse", price: 11, bake: 1, color: "#a52a21" },
      { name: "Funghi", desc: "Champignons, Kräuter", price: 10, bake: 1, color: "#8a6b4a" },
      { name: "Diavolo", desc: "Scharfe Salami, Chili, Honig", price: 12, bake: 1.15, color: "#d43a1e" },
      { name: "Hawaii", desc: "Ananas. Ja, wirklich.", price: 10, bake: 1, color: "#f2c531" }
    ]
  },
  cafe: {
    name: "Café",
    deviceName: "Kaffeemaschine",
    deviceEffect: "Brüht Kaffee & Co.",
    unlock: 800,
    premium: 150,
    icon: Coffee,
    floorA: "#e8dcc8",
    floorB: "#d8c4a4",
    wall: "#6e4c34",
    accent: "#8a5a2e",
    dishes: [
      { name: "Espresso", desc: "Klein, stark, ehrlich", price: 3, bake: 0.5, color: "#3a2113" },
      { name: "Cappuccino", desc: "Mit Milchschaum-Herz", price: 5, bake: 0.7, color: "#c98a5e" },
      { name: "Croissant", desc: "Buttrig und blättrig", price: 4, bake: 0.6, color: "#e8a81c" },
      { name: "Käsekuchen", desc: "Omas Geheimrezept", price: 6, bake: 0.8, color: "#f2d98a" },
      { name: "Frühstück", desc: "Ei, Brot, Marmelade, Saft", price: 11, bake: 1.2, color: "#e86a1e" }
    ]
  },
  eis: {
    name: "Eisdiele",
    deviceName: "Eistheke",
    deviceEffect: "Portioniert Eisbecher",
    unlock: 2000,
    premium: 250,
    icon: IceCreamCone,
    floorA: "#d8ecf2",
    floorB: "#bcdce8",
    wall: "#4a7a94",
    accent: "#e84a6f",
    dishes: [
      { name: "Vanillebecher", desc: "Mit warmer Schokosoße", price: 6, bake: 0.6, color: "#f7ead0" },
      { name: "Erdbeerbecher", desc: "Frische Erdbeeren", price: 7, bake: 0.7, color: "#e84a6f" },
      { name: "Spaghetti-Eis", desc: "Der Klassiker", price: 8, bake: 0.9, color: "#f2e3c2" },
      { name: "Waffel Spezial", desc: "Waffel, Eis, Sahne", price: 9, bake: 1, color: "#d99a4e" },
      { name: "Milchshake", desc: "Dick, kalt, lecker", price: 6, bake: 0.7, color: "#9ad1ff" }
    ]
  },
  burger: {
    name: "Burger-Laden",
    deviceName: "Grill",
    deviceEffect: "Grillt Pattys auf den Punkt",
    unlock: 4000,
    premium: 400,
    icon: Beef,
    floorA: "#e0d0b0",
    floorB: "#cbb488",
    wall: "#54301f",
    accent: "#e86a1e",
    dishes: [
      { name: "Classic Burger", desc: "Rind, Salat, Haussoße", price: 10, bake: 1, color: "#8a5a2e" },
      { name: "Cheeseburger", desc: "Doppelt Käse", price: 12, bake: 1.1, color: "#f2a81c" },
      { name: "Pommes", desc: "Knusprig, mit Mayo", price: 5, bake: 0.7, color: "#f2c531" },
      { name: "Veggie Burger", desc: "Gemüse-Patty, Avocado", price: 11, bake: 1, color: "#4c9440" },
      { name: "BBQ Tower", desc: "Drei Pattys. Mutig.", price: 16, bake: 1.4, color: "#a52a21" }
    ]
  },
  sushi: {
    name: "Sushi-Bar",
    deviceName: "Sushi-Theke",
    deviceEffect: "Rollt Maki & Nigiri",
    unlock: 7000,
    premium: 600,
    icon: Fish,
    floorA: "#d8e2d4",
    floorB: "#bcccb4",
    wall: "#2e4a3a",
    accent: "#2a8a7a",
    dishes: [
      { name: "Maki Lachs", desc: "8 Stück, frisch gerollt", price: 12, bake: 0.9, color: "#f28a6a" },
      { name: "Nigiri Set", desc: "Lachs, Thunfisch, Garnele", price: 15, bake: 1, color: "#e86a5a" },
      { name: "California Roll", desc: "Avocado, Gurke, Sesam", price: 13, bake: 1, color: "#4c9440" },
      { name: "Miso-Suppe", desc: "Warm und wohltuend", price: 6, bake: 0.6, color: "#c98a5e" },
      { name: "Sashimi Platte", desc: "Für Kenner", price: 19, bake: 1.2, color: "#d64533" }
    ]
  }
};
var TYPE_KEYS = Object.keys(TYPES);
var DECO = [
  { type: "plant", name: "Pflanze", cost: 25, effect: "+2 Attraktivität", attract: 2, icon: Leaf },
  { type: "palm", name: "Große Palme", cost: 90, effect: "+5 Attraktivität", attract: 5, icon: Flower2 },
  { type: "lamp", name: "Lampe", cost: 35, effect: "+2 Attraktivität, Abendlicht", attract: 2, icon: Lamp },
  { type: "neon", name: "Neon-Schild", cost: 120, effect: "+6 Attraktivität, nur neben die Tür", attract: 6, icon: Lightbulb, wall: true },
  { type: "poster", name: "Wandposter", cost: 40, effect: "+3 Attraktivität, nur an Wände", attract: 3, icon: ImageIcon, wall: true },
  { type: "clock", name: "Wanduhr", cost: 55, effect: "+3 Attraktivität (Wand)", attract: 3, icon: Clock, wall: true },
  { type: "lights", name: "Lichterkette", cost: 70, effect: "+4 Attraktivität (Wand)", attract: 4, icon: Sparkles, wall: true },
  { type: "rug", name: "Teppich", cost: 60, effect: "+3 Attraktivität, begehbar", attract: 3, icon: Sparkles },
  { type: "bookshelf", name: "Bücherregal", cost: 110, effect: "+5 Attraktivität", attract: 5, icon: BookOpen },
  { type: "aquarium", name: "Aquarium", cost: 220, effect: "+8 Attraktivität", attract: 8, icon: Waves },
  { type: "jukebox", name: "Jukebox", cost: 180, effect: "+7 Attraktivität", attract: 7, icon: Music },
  { type: "arcade", name: "Arcade-Automat", cost: 200, effect: "+7 Attraktivität", attract: 7, icon: Gamepad2 },
  { type: "umbrella", name: "Terrassen-Schirm", cost: 80, effect: "+4 Attraktivität", attract: 4, icon: Umbrella },
  { type: "fountain", name: "Brunnen", cost: 300, effect: "+10 Attraktivität", attract: 10, icon: Waves },
  { type: "statue", name: "Statue", cost: 250, effect: "+9 Attraktivität", attract: 9, icon: Landmark },
  { type: "piano", name: "Klavier", cost: 350, effect: "+12 Attraktivität", attract: 12, icon: Music }
];
var BASE_SHOP = [
  { type: "table", name: "Tisch + Stühle", cost: 60, effect: "Platz für 1 Gast", attract: 0, icon: UtensilsCrossed },
  { type: "counter", name: "Theke", cost: 90, effect: "+2 Attraktivität", attract: 2, icon: Store },
  { type: "drinks", name: "Getränkeautomat", cost: 150, effect: "Gäste kaufen oft +5 €", attract: 1, icon: CupSoda }
];
var ALL_ITEMS = [
  ...BASE_SHOP,
  ...DECO,
  { type: "device", name: "Gerät", cost: 180, effect: "", attract: 0, icon: Flame },
  { type: "workbench", name: "Werkbank", cost: 0, effect: "Aus Garage-Zeiten", attract: 0, icon: Hammer },
  { type: "bike", name: "Fahrrad", cost: 0, effect: "Dein altes Rad", attract: 1, icon: Sparkles },
  { type: "boxes", name: "Kartons", cost: 0, effect: "Noch nicht ausgepackt", attract: 0, icon: Store },
  { type: "sign", name: "Schild", cost: 35, effect: "Trennt Bereiche ab", attract: 1, icon: Signpost }
];
var itemOf = (t) => ALL_ITEMS.find((i) => i.type === t);
var attractOf = (t) => itemOf(t).attract;
var WAGES = { cook: 45, waiter: 35, manager: 90, security: 55 };
var HIRE_FEE = { cook: 30, waiter: 20, manager: 80, security: 40 };
var LOOKS = [
  { skin: "#f2c094", skinShade: "#d99a68", hair: "#3a2415", hairDark: "#241207", shirt: "#c93a2e", shirtDark: "#9c2a20", pants: "#2e4057", style: "short" },
  { skin: "#8a5a3b", skinShade: "#6e452a", hair: "#14100c", hairDark: "#000000", shirt: "#3f7d3a", shirtDark: "#2e5a2a", pants: "#4a3220", style: "long" },
  { skin: "#f7d7b0", skinShade: "#e0b184", hair: "#c98a2d", hairDark: "#9c6620", shirt: "#e8a81c", shirtDark: "#b87e12", pants: "#6b2d4a", style: "ponytail" },
  { skin: "#c98a5e", skinShade: "#a86e42", hair: "#5a3a1e", hairDark: "#3a2415", shirt: "#2e6f8e", shirtDark: "#1e4a66", pants: "#333333", style: "beard" },
  { skin: "#f2c094", skinShade: "#d99a68", hair: "#7a7a7a", hairDark: "#55504a", shirt: "#7a4a9e", shirtDark: "#5a3478", pants: "#2e4057", style: "bald" },
  { skin: "#6e452a", skinShade: "#54301f", hair: "#0d0d0d", hairDark: "#000000", shirt: "#e6e0d0", shirtDark: "#c9bfa4", pants: "#8a3a2a", style: "cap" },
  { skin: "#f7d7b0", skinShade: "#e0b184", hair: "#a52a21", hairDark: "#7e1e14", shirt: "#2a8a7a", shirtDark: "#1e665a", pants: "#3a3a5a", style: "long" },
  { skin: "#d9a066", skinShade: "#b87e42", hair: "#241812", hairDark: "#120a06", shirt: "#d46a9e", shirtDark: "#a84a78", pants: "#2e5a3a", style: "short" }
];
function personRows(style, role, frame, seated) {
  const hair = role === "cook" ? "hat" : role === "security" ? "cap" : role === "waiter" && style === "cap" ? "short" : style;
  const tail = hair === "ponytail";
  const rows = [];
  if (hair === "hat")
    rows.push("......KKKKKKKK......", ".....KWWWWWWWWK.....", "....KWWWWWWWWWWK....", ".....KWWWWWWWWK.....", ".....KSSSSSSSSK.....");
  else if (hair === "bald")
    rows.push("......KKKKKKKK......", ".....KSSSSSSSSK.....", ".....KSWSSSSSSK.....", ".....KSSSSSSSSK.....", ".....KSSSSSSSSK.....");
  else if (hair === "cap")
    rows.push("......KKKKKKKK......", ".....KBBBBBBBBK.....", "....KBBBBBBBBBBK....", ".....KSSSSSSSSK.....", ".....KSSSSSSSSK.....");
  else
    rows.push("......KKKKKKKK......", tail ? ".....KHHHHHHHHK..K.." : ".....KHHHHHHHHK.....", tail ? ".....KHHhHHHHhK.KK.." : ".....KHHhHHHHhK.....", tail ? ".....KHSSSSSSHK.KK.." : ".....KHSSSSSSHK.....", hair === "long" ? ".....KHSSSSSSHK....." : tail ? ".....KSSSSSSSSK.KK.." : ".....KSSSSSSSSK.....");
  rows.push(hair === "long" ? ".....KHSESSESHK....." : tail ? ".....KSSESSESSK.KK.." : ".....KSSESSESSK.....", hair === "beard" ? ".....KShhMMhhSK....." : hair === "long" ? ".....KHCSSMSCHK....." : tail ? ".....KCSSMMSSCK.KK.." : ".....KCSSMMSSCK.....", hair === "beard" ? "......KhhhhhhK......" : hair === "long" ? ".....KHKSSSSKHK....." : tail ? "......KSSSSSSK..KK.." : "......KSSSSSSK......", hair === "long" ? ".....KH.KSSK.HK....." : tail ? "........KSSK...KK..." : "........KSSK........");
  const detail = {
    guest: ["TTTTTTTTTT", "tttttttttt", "TtTTTTTTtT", "TTTTTTTTTT"],
    cook: ["WWWRRRRWWW", "WWWWKKWWWW", "WWWWKKWWWW", "WWWWWWWWWW"],
    waiter: ["WWWRRRRWWW", "WWWWWWWWWW", "AAAAAAAAAA", "AAAAAAAAAA"],
    manager: ["NNNWRRWNNN", "NNNNRRNNNN", "NNNNRRNNNN", "NNNNNNNNNN"],
    security: ["NNNNYYNNNN", "NNNNAANNNN", "NNNNNNNNNN", "NNNYYYYNNN"]
  };
  const top = role === "guest" ? "TTTTTTTTTT" : role === "manager" || role === "security" ? "NNNNNNNNNN" : "WWWWWWWWWW";
  const bottom = role === "guest" ? "TTTTTTTT" : role === "manager" || role === "security" ? "NNNNNNNN" : role === "waiter" ? "AAAAAAAA" : "WWWWWWWW";
  rows.push(`..KTK${top}KTK..`);
  const armL = seated || frame === 0 ? ["T", "T", "S", "S"] : frame === 1 ? ["T", "S", "S", "."] : ["T", "T", "T", "S"];
  const armR = seated || frame === 0 ? ["T", "T", "S", "S"] : frame === 1 ? ["T", "T", "T", "S"] : ["T", "S", "S", "."];
  detail[role].forEach((d, i) => rows.push(`..K${armL[i]}K${d}K${armR[i]}K..`));
  const handL = !seated && frame === 1 ? "." : "S";
  const handR = !seated && frame === 2 ? "." : "S";
  rows.push(`..K${handL}KK${bottom}KK${handR}K..`);
  if (seated)
    rows.push("....KPPPPPPPPPPK....", "....KPPPK..KPPPK....", "....KPPPK..KPPPK....", "...KOOOOK..KOOOOK...");
  else if (frame === 1)
    rows.push("....KPPPPKKPPPPK....", "....KPPPPK.KPPK.....", "....KPPPPK.KOOK.....", "...KOOOOOK..........");
  else if (frame === 2)
    rows.push("....KPPPPKKPPPPK....", ".....KPPK.KPPPPK....", ".....KOOK.KPPPPK....", "..........KOOOOOK...");
  else
    rows.push("....KPPPPKKPPPPK....", "....KPPPPKKPPPPK....", ".....KPPPKKPPPK.....", "....KOOOOKKOOOOK....");
  return rows;
}
var key = (x, y, f) => `${x},${y},${f}`;
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var rand = (a, b) => a + Math.random() * (b - a);
var fmt = (n) => `${Math.round(n).toLocaleString("de-DE")} €`;
var storageCap = (b) => [0, 10, 20, 35][clamp(b.storage || 0, 0, 3)];
var sizeOf = (b) => SIZES[b.size];
var doorX = (b) => Math.floor(sizeOf(b).cols / 2);
var stairPos = (b) => ({ x: sizeOf(b).cols - 2, y: 2 });
var countObj = (b, t) => b.objects.filter((o) => o.type === t).length;
var attractiveness = (b) => b.objects.reduce((s, o) => s + attractOf(o.type), 0);
var branchRating = (b) => b.ratingCount ? b.ratingSum / b.ratingCount : 0;
var avgPrice = (b) => {
  const d = TYPES[b.type].dishes;
  return d.reduce((s, x) => s + (b.prices[x.name] ?? x.price), 0) / d.length;
};
var wagesOf = (b) => b.staff.cook * WAGES.cook + b.staff.waiter * WAGES.waiter + b.staff.manager * WAGES.manager + (b.staff.security || 0) * WAGES.security;
var rentOf = (b) => [10, 40, 90, 200, 450][b.size];
var activeBranch = (g) => g.branches.find((b) => b.id === g.activeId) ?? g.branches[0];
var empireLevel = (g) => [0, 800, 2000, 4000, 7000, 12000].filter((t) => g.totalEarned >= t).length;
var typeUnlocked = (g, t) => g.mode === "sandbox" || g.totalEarned >= TYPES[t].unlock;
var sizeUnlocked = (g, s) => g.mode === "sandbox" || g.totalEarned >= SIZES[s].unlock;
var passiveRate = (b) => (countObj(b, "table") * 0.055 + countObj(b, "device") * 0.05) * (avgPrice(b) / 10) * 0.6;
function starterObjects(type, size, rich) {
  const s = SIZES[size];
  const objs = [];
  const add = (x, y, floor, t) => {
    if (x >= 1 && x < s.cols - 1 && y >= 1 && y < s.rows - 1 && floor < s.floors && !objs.some((o) => o.x === x && o.y === y && o.floor === floor) && !(x === s.cols - 2 && y === 2))
      objs.push({ x, y, floor, type: t });
  };
  if (size === 0) {
    add(2, 2, 0, "device");
    add(4, 2, 0, "counter");
    add(5, 5, 0, "table");
    add(9, 2, 0, "boxes");
    add(9, 6, 0, "bike");
    add(1, 6, 0, "plant");
    add(1, 2, 0, "workbench");
    return objs;
  }
  const devices = rich ? 3 : size >= 3 ? 2 : 1;
  for (let i = 0;i < devices; i++)
    add(2 + i * 2, 2, 0, "device");
  add(2 + devices * 2, 2, 0, "counter");
  add(3 + devices * 2, 2, 0, "counter");
  add(s.cols - 3, 2, 0, "drinks");
  for (let f = 0;f < s.floors; f++) {
    const tablesX = rich ? Math.floor((s.cols - 6) / 3) : Math.min(4, Math.floor((s.cols - 6) / 3));
    const rowsT = rich ? Math.floor((s.rows - 7) / 3) : 2;
    for (let i = 0;i < tablesX; i++)
      for (let j = 0;j < rowsT; j++)
        add(3 + i * 3, 5 + j * 3, f, "table");
    add(1, s.rows - 2, f, rich ? "palm" : "plant");
    add(s.cols - 2, s.rows - 2, f, "lamp");
    if (rich) {
      add(1, 4, f, "aquarium");
      add(s.cols - 2, 5, f, "jukebox");
      add(2, s.rows - 2, f, "rug");
    }
    if (f > 0) {
      add(2, 2, f, "counter");
      add(4, 2, f, "device");
    }
  }
  return objs;
}
function makeBranch(id, name, type, size, rich = false, empty = false) {
  const prices = {};
  TYPES[type].dishes.forEach((d) => {
    prices[d.name] = d.price;
  });
  return {
    id,
    name,
    type,
    size,
    objects: empty ? [] : starterObjects(type, size, rich),
    staff: !empty && rich ? { cook: 2, waiter: 2, manager: 0, security: 0 } : { cook: 0, waiter: 0, manager: 0, security: 0 },
    prices,
    earned: 0,
    ratingSum: 0,
    ratingCount: 0,
    open: size !== 0 || rich,
    passiveAcc: 0,
    office: false,
    storage: 0,
    supplies: 0
  };
}
function newCampaign() {
  const garage = makeBranch(1, "Garage bei Mama & Papa", "pizza", 0);
  garage.open = false;
  return {
    mode: "campaign",
    money: 5000,
    day: 1,
    dayTime: 0,
    totalTime: 0,
    branches: [garage],
    activeId: 1,
    claimed: [],
    totalEarned: 0,
    served: 0,
    customersServed: 0,
    lost: 0,
    dayIncome: 0,
    lastFinance: "Noch kein Tag abgeschlossen.",
    spawnT: 2,
    eventT: 300,
    nextId: 100,
    lastEventKind: null,
    tutorialStep: 0,
    tutorialDone: false,
    tut: { table: false, device: false, deco: false, hired: false },
    signDesigns: []
  };
}
function newSandbox() {
  const mall = makeBranch(1, "Sandbox-Einkaufszentrum", "pizza", 4, false, true);
  return {
    mode: "sandbox",
    money: 999999,
    day: 1,
    dayTime: 0,
    totalTime: 0,
    branches: [mall],
    activeId: 1,
    claimed: [],
    totalEarned: 0,
    served: 0,
    customersServed: 0,
    lost: 0,
    dayIncome: 0,
    lastFinance: "Sandbox: keine Kosten, kein Bankrott.",
    spawnT: 1,
    eventT: 1200,
    nextId: 100,
    lastEventKind: null,
    tutorialStep: 99,
    tutorialDone: true,
    tut: { table: true, device: true, deco: true, hired: true },
    signDesigns: []
  };
}
var emptyRuntime = () => ({ customers: [], orders: [], staff: [], deviceBusy: {}, floats: [], hearts: [], event: null, ingredientsOut: 0 });
var objAt = (b, x, y, f) => b.objects.find((o) => o.x === x && o.y === y && o.floor === f);
function walkable(b, x, y, f) {
  const s = sizeOf(b);
  if (f < 0 || f >= s.floors)
    return false;
  if (f === 0 && x === doorX(b) && (y === s.rows - 1 || y === s.rows))
    return true;
  if (x < 1 || x > s.cols - 2 || y < 1 || y > s.rows - 2)
    return false;
  const o = objAt(b, x, y, f);
  return !o || o.type === "rug";
}
function findPath(b, sx, sy, sf, tx, ty, tf) {
  const s = sizeOf(b);
  const start = { x: clamp(Math.round(sx), 0, s.cols - 1), y: clamp(Math.round(sy), 0, s.rows), floor: sf };
  if (start.x === tx && start.y === ty && sf === tf)
    return [];
  if (!walkable(b, tx, ty, tf))
    return [];
  const stair = stairPos(b);
  const prev = new Map;
  const nodes = new Map([[key(start.x, start.y, sf), start]]);
  const queue = [start];
  while (queue.length) {
    const cur = queue.shift();
    if (cur.x === tx && cur.y === ty && cur.floor === tf)
      break;
    const nexts = [
      { x: cur.x + 1, y: cur.y, floor: cur.floor },
      { x: cur.x - 1, y: cur.y, floor: cur.floor },
      { x: cur.x, y: cur.y + 1, floor: cur.floor },
      { x: cur.x, y: cur.y - 1, floor: cur.floor }
    ];
    if (cur.x === stair.x && cur.y === stair.y) {
      nexts.push({ x: cur.x, y: cur.y, floor: cur.floor + 1 }, { x: cur.x, y: cur.y, floor: cur.floor - 1 });
    }
    for (const n of nexts) {
      const k2 = key(n.x, n.y, n.floor);
      if (nodes.has(k2) || !walkable(b, n.x, n.y, n.floor))
        continue;
      nodes.set(k2, n);
      prev.set(k2, key(cur.x, cur.y, cur.floor));
      queue.push(n);
    }
  }
  if (!nodes.has(key(tx, ty, tf)))
    return [];
  const path = [];
  let k = key(tx, ty, tf);
  while (k !== key(start.x, start.y, sf)) {
    path.unshift(nodes.get(k));
    k = prev.get(k);
    if (!k)
      break;
  }
  return path;
}
function freeTileNear(b, cx, cy, f, taken) {
  for (let r = 0;r < 8; r++) {
    for (let dx = -r;dx <= r; dx++)
      for (let dy = -r;dy <= r; dy++) {
        const x = cx + dx, y = cy + dy;
        if (walkable(b, x, y, f) && !taken.has(key(x, y, f)))
          return { x, y, floor: f };
      }
  }
  return { x: doorX(b), y: sizeOf(b).rows - 2, floor: 0 };
}
function makeStaffEntities(g, b) {
  const taken = new Set;
  const ents = [];
  const device = b.objects.find((o) => o.type === "device");
  for (let i = 0;i < b.staff.cook; i++) {
    const home = freeTileNear(b, device ? device.x : 3, device ? device.y + 1 : 3, device?.floor ?? 0, taken);
    taken.add(key(home.x, home.y, home.floor));
    ents.push({ id: g.nextId++, role: "cook", x: home.x, y: home.y, floor: home.floor, path: [], dest: home, state: "idle", phase: i * 2, moving: false, home, customerId: null, orderId: null, timer: 0, look: i % LOOKS.length });
  }
  for (let i = 0;i < b.staff.waiter; i++) {
    const home = freeTileNear(b, doorX(b) - 2 + i, sizeOf(b).rows - 3, 0, taken);
    taken.add(key(home.x, home.y, home.floor));
    ents.push({ id: g.nextId++, role: "waiter", x: home.x, y: home.y, floor: home.floor, path: [], dest: home, state: "idle", phase: i * 3, moving: false, home, customerId: null, orderId: null, timer: 0, look: (i + 3) % LOOKS.length });
  }
  for (let i = 0;i < (b.staff.security || 0); i++) {
    const home = freeTileNear(b, doorX(b) + 2 + i, sizeOf(b).rows - 3, 0, taken);
    taken.add(key(home.x, home.y, home.floor));
    ents.push({ id: g.nextId++, role: "security", x: home.x, y: home.y, floor: home.floor, path: [], dest: home, state: "idle", phase: i * 2, moving: false, home, customerId: null, orderId: null, timer: 2, look: (i + 1) % LOOKS.length });
  }
  return ents;
}
function moveEnt(b, e, dt, speed) {
  if (!e.path.length) {
    e.moving = false;
    return true;
  }
  let t = e.path[0];
  if (t.floor !== e.floor) {
    e.floor = t.floor;
    e.path.shift();
    if (!e.path.length) {
      e.moving = false;
      return true;
    }
    t = e.path[0];
  }
  const blocker = objAt(b, t.x, t.y, t.floor);
  if (blocker && blocker.type !== "rug" && !(t.x === Math.round(e.x) && t.y === Math.round(e.y))) {
    const re = findPath(b, e.x, e.y, e.floor, e.dest.x, e.dest.y, e.dest.floor);
    if (re.length)
      e.path = re;
    else {
      e.moving = false;
      return false;
    }
    t = e.path[0];
    if (!t) {
      e.moving = false;
      return true;
    }
    if (t.floor !== e.floor) {
      e.floor = t.floor;
      e.path.shift();
      return e.path.length === 0;
    }
  }
  const dx = t.x - e.x, dy = t.y - e.y;
  const dist = Math.hypot(dx, dy);
  const step = speed * dt;
  e.moving = true;
  e.phase += dt * 11;
  if (dist <= step) {
    e.x = t.x;
    e.y = t.y;
    e.path.shift();
  } else {
    e.x += dx / dist * step;
    e.y += dy / dist * step;
  }
  return e.path.length === 0;
}
function goTo(b, e, tx, ty, tf) {
  const path = findPath(b, e.x, e.y, e.floor, tx, ty, tf);
  if (!path.length && !(Math.round(e.x) === tx && Math.round(e.y) === ty && e.floor === tf))
    return false;
  e.dest = { x: tx, y: ty, floor: tf };
  e.path = path;
  return true;
}
function adjacentSpots(b, x, y, f) {
  return [[0, 1], [1, 0], [-1, 0], [0, -1]].map(([dx, dy]) => ({ x: x + dx, y: y + dy, floor: f })).filter((p) => walkable(b, p.x, p.y, p.floor));
}
function assignTable(b, rt, c) {
  const taken = new Set(rt.customers.map((o) => o.tableKey).filter(Boolean));
  const claimedSeats = new Set(rt.customers.filter((o) => o.id !== c.id).map((o) => o.seatKey).filter(Boolean));
  const tables = b.objects.filter((o) => o.type === "table" && !taken.has(key(o.x, o.y, o.floor))).sort((a, z) => Math.abs(a.x - c.x) + Math.abs(a.y - c.y) + Math.abs(a.floor - c.floor) * 8 - (Math.abs(z.x - c.x) + Math.abs(z.y - c.y) + Math.abs(z.floor - c.floor) * 8));
  for (const t of tables) {
    for (const s of adjacentSpots(b, t.x, t.y, t.floor)) {
      if (claimedSeats.has(key(s.x, s.y, s.floor)))
        continue;
      const path = findPath(b, c.x, c.y, c.floor, s.x, s.y, s.floor);
      if (path.length || Math.round(c.x) === s.x && Math.round(c.y) === s.y && c.floor === s.floor) {
        c.tableKey = key(t.x, t.y, t.floor);
        c.seatKey = key(s.x, s.y, s.floor);
        c.dest = s;
        c.path = path;
        return true;
      }
    }
  }
  return false;
}
function startLeaving(b, c) {
  c.state = "leaving";
  c.tableKey = null;
  c.seatKey = null;
  c.waiterId = null;
  const s = sizeOf(b);
  goTo(b, c, doorX(b), s.rows, 0);
}
function cancelOrder(rt, c) {
  if (c.orderId == null)
    return;
  const o = rt.orders.find((x) => x.id === c.orderId);
  if (o) {
    o.status = "cancelled";
    if (o.deviceKey)
      delete rt.deviceBusy[o.deviceKey];
    for (const st of rt.staff)
      if (st.orderId === o.id) {
        st.orderId = null;
        st.state = "idle";
        st.path = [];
      }
  }
  c.orderId = null;
}
function chooseDish(b) {
  const dishes = TYPES[b.type].dishes;
  let total = 0;
  const weights = dishes.map((d) => {
    const w = 10 / (1 + Math.max(0, (b.prices[d.name] ?? d.price) - d.price) * 0.15);
    total += w;
    return w;
  });
  let r = Math.random() * total;
  for (let i = 0;i < dishes.length; i++) {
    r -= weights[i];
    if (r <= 0)
      return dishes[i];
  }
  return dishes[0];
}
function triggerIngredients(g, rt, fx) {
  const b = activeBranch(g);
  if (b.supplies > 0) {
    b.supplies -= 1;
    rt.ingredientsOut = 0;
    fx.message("Keine Zutaten mehr! Vorrats-Paket benutzt, Zutaten wieder da!");
    rt.floats.push({ x: doorX(b), y: sizeOf(b).rows - 4, floor: 0, text: "Vorrats-Paket benutzt!", color: "#9ad1ff", t: 0 });
    fx.ding();
  } else if (rt.ingredientsOut <= 0) {
    rt.ingredientsOut = 60;
    fx.alarm();
    fx.message("Keine Zutaten mehr! Die Küche steht still – 1 Minute warten oder nächstes Mal Vorrats-Pakete in der Abstellkammer lagern!");
  }
}
function createOrder(g, rt, c, fx) {
  const branch = activeBranch(g);
  const dish = c.kind === "rich" || c.kind === "vielfrass" ? [...TYPES[branch.type].dishes].sort((a, z) => (branch.prices[z.name] ?? z.price) - (branch.prices[a.name] ?? a.price))[0] : chooseDish(branch);
  c.dish = dish.name;
  const order = { id: g.nextId++, customerId: c.id, dish: dish.name, status: "queue", deviceKey: null, cookId: null, waiterId: null, t: 0, dur: 0, readyAt: 0 };
  rt.orders.push(order);
  c.orderId = order.id;
  c.state = "waitingFood";
  const b = activeBranch(g);
  c.patience = 55 + attractiveness(b) * 1.5;
  c.maxPatience = c.patience;
  fx.pop();
}
function payCustomer(g, rt, c, fx) {
  const b = activeBranch(g);
  g.money += c.bill;
  g.dayIncome += c.bill;
  g.totalEarned += c.bill;
  b.earned += c.bill;
  g.customersServed += 1;
  const score = clamp(5 - c.waitTime / 18 - Math.max(0, avgPrice(b) - 12) * 0.1 + attractiveness(b) * 0.03, 1, 5);
  b.ratingSum += Math.round(score * 2) / 2;
  b.ratingCount += 1;
  rt.floats.push({ x: c.x, y: c.y - 1.2, floor: c.floor, text: `+${c.bill} €`, color: "#ffd968", t: 0 });
  if (c.kind === "rich") {
    rt.floats.push({ x: c.x, y: c.y - 1.9, floor: c.floor, text: "+300 € Trinkgeld!", color: "#ffe08a", t: 0 });
    fx.message("Ein reicher Gast! +300 € Trinkgeld obendrauf!");
  }
  for (let i = 0;i < Math.round(score); i++)
    rt.hearts.push({ x: c.x + rand(-0.35, 0.35), y: c.y - 0.9, floor: c.floor, t: i * -0.15, vx: rand(-0.15, 0.15) });
  fx.coin();
  c.orderId = null;
  startLeaving(b, c);
}
var EVENT_DEFS = [
  { kind: "water", title: "Wasserrohrbruch!", desc: "Wasser läuft über den Boden, Gäste werden ungeduldig.", firm: "Klempner", cost: 120, dur: 12 },
  { kind: "power", title: "Stromausfall!", desc: "Das Licht flackert, die Küche arbeitet nur noch langsam.", firm: "Elektriker", cost: 100, dur: 10 },
  { kind: "device", title: "Gerät kaputt!", desc: "Ein Küchengerät ist ausgefallen und blockiert.", firm: "Reparaturdienst", cost: 150, dur: 14 },
  { kind: "fridge", title: "Kühlschrank warm!", desc: "Die Kühlung streikt, Zutaten verderben.", firm: "Kältetechniker", cost: 130, dur: 12 },
  { kind: "pests", title: "Schädlinge gesichtet!", desc: "Gäste ekeln sich und bleiben weg.", firm: "Kammerjäger", cost: 90, dur: 10 },
  { kind: "fire", title: "Rauch in der Küche!", desc: "Es qualmt gewaltig. Keine neuen Gäste!", firm: "Feuerwehr / Brandschutz", cost: 180, dur: 12 },
  { kind: "toilet", title: "Klo verstopft!", desc: "Übler Geruch, Gäste werden ungeduldig.", firm: "Klempner / Sanitär", cost: 80, dur: 9 }
];
function tick(g, rt, dt, fx) {
  const b = activeBranch(g);
  const s = sizeOf(b);
  g.totalTime += dt;
  g.dayTime += dt;
  if (g.dayTime >= DAY_LEN) {
    g.dayTime -= DAY_LEN;
    let wages = 0, rent = 0;
    if (g.mode === "campaign") {
      wages = g.branches.reduce((sum, x) => sum + wagesOf(x), 0);
      rent = g.branches.reduce((sum, x) => sum + rentOf(x), 0);
      g.money -= wages + rent;
    }
    g.lastFinance = `Tag ${g.day}: Einnahmen ${fmt(g.dayIncome)}, Lohn ${fmt(wages)}, Miete ${fmt(rent)}, Gewinn ${fmt(g.dayIncome - wages - rent)}.`;
    fx.message(`Tag ${g.day} vorbei! ${g.lastFinance} Willkommen an Tag ${g.day + 1}.`);
    g.day += 1;
    g.dayIncome = 0;
  }
  rt.floats = rt.floats.filter((f) => (f.t += dt) < 1.6);
  rt.hearts = rt.hearts.filter((h) => (h.t += dt) < 1.4);
  for (const br of g.branches) {
    if (br.id === g.activeId || !br.open || br.staff.manager === 0)
      continue;
    const gain = passiveRate(br) * dt;
    br.passiveAcc += gain;
    g.money += gain;
    g.dayIncome += gain;
    g.totalEarned += gain;
    br.earned += gain;
    if (g.tutorialDone && g.day > 3 && Math.random() < dt * 0.0005) {
      const pool = EVENT_DEFS.filter((d) => d.kind !== g.lastEventKind);
      const def = pool[Math.floor(Math.random() * pool.length)];
      g.lastEventKind = def.kind;
      const cost = g.mode === "sandbox" ? 0 : def.cost;
      g.money -= cost;
      fx.message(`Meldung aus „${br.name}“: ${def.title} Der Manager hat den ${def.firm} beauftragt (${fmt(cost)}).`);
    }
  }
  const ev = rt.event;
  if (ev) {
    if (ev.state !== "open") {
      ev.t -= dt;
      if (ev.t <= 0) {
        fx.message(`Problem behoben: ${ev.title} Alles läuft wieder normal.`);
        rt.event = null;
      }
    }
  } else if (b.open && g.served > 0 && g.tutorialDone && g.day > 3) {
    g.eventT -= dt;
    if (g.eventT <= 0) {
      g.eventT = g.mode === "sandbox" ? rand(1000, 1500) : b.size <= 1 ? rand(450, 650) : b.size === 2 ? rand(380, 560) : rand(320, 480);
      const pool = EVENT_DEFS.filter((d) => d.kind !== g.lastEventKind);
      const def = pool[Math.floor(Math.random() * pool.length)];
      g.lastEventKind = def.kind;
      const device = b.objects.find((o) => o.type === "device");
      rt.event = { ...def, state: "open", t: 0, deviceKey: def.kind === "device" && device ? key(device.x, device.y, device.floor) : null };
      fx.alarm();
      fx.message(`Notfall in „${b.name}“: ${def.title} Beauftrage den ${def.firm}!`);
    }
  }
  const evActive = !!rt.event;
  if (rt.ingredientsOut > 0) {
    rt.ingredientsOut -= dt;
    if (rt.ingredientsOut <= 0) {
      rt.ingredientsOut = 0;
      fx.ding();
      fx.message("Zutaten sind wieder da! Die Küche läuft wieder.");
    }
  }
  const cookFactor = rt.ingredientsOut > 0 ? 0 : rt.event?.kind === "power" ? 0.25 : rt.event?.kind === "fridge" ? 0.6 : 1;
  const patienceFactor = rt.event && ["water", "toilet", "fire"].includes(rt.event.kind) ? 2.2 : 1;
  const tables = countObj(b, "table");
  const waiting = rt.customers.filter((c) => c.state === "waitingSeat").length;
  g.spawnT -= dt;
  if (g.spawnT <= 0) {
    const interval = clamp(8 - attractiveness(b) * 0.08 - (branchRating(b) - 3) * 0.6 + Math.max(0, avgPrice(b) - 11) * 0.4, 2.4, 12);
    g.spawnT = interval * rand(0.75, 1.25) * (rt.event?.kind === "pests" ? 2 : 1);
    if (b.open && g.dayTime < 72 && tables > 0 && countObj(b, "device") > 0 && rt.customers.length < tables + 3 && waiting < 3 && rt.event?.kind !== "fire") {
      const roll = Math.random();
      const kind = g.served >= 3 && !rt.customers.some((o) => o.kind === "vielfrass") && roll < 0.035 ? "vielfrass" : roll >= 0.035 && roll < 0.043 ? "rich" : "normal";
      const c = {
        id: g.nextId++,
        kind,
        x: doorX(b),
        y: s.rows + 0.4,
        floor: 0,
        path: [],
        dest: { x: doorX(b), y: s.rows - 2, floor: 0 },
        state: "waitingSeat",
        look: Math.floor(Math.random() * LOOKS.length),
        phase: rand(0, 6),
        moving: true,
        tableKey: null,
        seatKey: null,
        dish: null,
        orderId: null,
        waiterId: null,
        timer: 0,
        patience: 26,
        maxPatience: 26,
        waitTime: 0,
        bill: 0
      };
      const spots = [{ x: doorX(b) - 2, y: s.rows - 2 }, { x: doorX(b) + 2, y: s.rows - 2 }, { x: doorX(b) - 3, y: s.rows - 3 }, { x: doorX(b) + 3, y: s.rows - 3 }];
      const spot = spots[waiting % spots.length];
      const p = freeTileNear(b, spot.x, spot.y, 0, new Set);
      goTo(b, c, p.x, p.y, 0);
      rt.customers.push(c);
      if (kind === "vielfrass") {
        c.patience = 40;
        c.maxPatience = 40;
        fx.alarm();
        fx.message((b.staff.security || 0) > 0 ? "Achtung, der Vielfraß ist da! Deine Security wird ihn verscheuchen." : "Achtung, der Vielfraß ist da! Er isst alles auf – danach sind keine Zutaten mehr da! Eine Security könnte ihn verscheuchen.");
      } else if (kind === "rich") {
        fx.message("Ein reicher Gast betritt die Filiale! Er bestellt das Teuerste.");
      }
    }
  }
  const waiters = rt.staff.filter((x) => x.role === "waiter");
  const cooks = rt.staff.filter((x) => x.role === "cook");
  const securities = rt.staff.filter((x) => x.role === "security");
  const vielfrass = rt.customers.find((c) => c.kind === "vielfrass" && (c.state === "waitingSeat" || c.state === "toTable"));
  for (const sec of securities) {
    if (vielfrass && sec.state !== "chase") {
      sec.state = "chase";
      sec.customerId = vielfrass.id;
    }
    if (sec.state === "chase") {
      const target = rt.customers.find((c) => c.id === sec.customerId);
      if (!target || target.state !== "waitingSeat" && target.state !== "toTable") {
        sec.state = "idle";
        sec.customerId = null;
        sec.timer = 1;
      } else {
        goTo(b, sec, Math.round(target.x), Math.round(target.y), target.floor);
        moveEnt(b, sec, dt, 3.6);
        if (Math.hypot(sec.x - target.x, sec.y - target.y) < 0.9) {
          rt.floats.push({ x: target.x, y: target.y - 1.4, floor: target.floor, text: "!!", color: "#e83a2a", t: 0 });
          const w = rt.staff.find((x) => x.id === target.waiterId);
          if (w) {
            w.state = "idle";
            w.customerId = null;
          }
          startLeaving(b, target);
          sec.state = "idle";
          sec.customerId = null;
          sec.timer = 2;
          fx.pop();
          fx.message("Security hat den Vielfraß verscheucht! Die Zutaten sind gerettet.");
        }
      }
    } else {
      const arrived = moveEnt(b, sec, dt, 2.2);
      if (arrived) {
        sec.timer -= dt;
        if (sec.timer <= 0) {
          sec.timer = rand(2.5, 5);
          const spot = freeTileNear(b, doorX(b) + (Math.random() < 0.5 ? -2 : 2), s.rows - 3, 0, new Set);
          goTo(b, sec, spot.x, spot.y, 0);
        }
      }
    }
  }
  for (const w of waiters) {
    if (w.state !== "idle")
      continue;
    const payCust = rt.customers.find((c) => c.state === "waitingPay" && c.waiterId == null);
    const ready = rt.orders.find((o) => o.status === "ready" && o.waiterId == null);
    const seatCust = rt.customers.find((c) => c.state === "waitingSeat" && c.waiterId == null && !c.tableKey);
    if (payCust && payCust.tableKey) {
      const [tx, ty, tf] = payCust.tableKey.split(",").map(Number);
      const spot = adjacentSpots(b, tx, ty, tf).find((p) => key(p.x, p.y, p.floor) !== payCust.seatKey) ?? adjacentSpots(b, tx, ty, tf)[0];
      if (spot && goTo(b, w, spot.x, spot.y, spot.floor)) {
        w.state = "collect";
        w.customerId = payCust.id;
        payCust.waiterId = w.id;
        continue;
      }
    }
    if (ready && ready.deviceKey) {
      const [dx, dy, df] = ready.deviceKey.split(",").map(Number);
      const spot = adjacentSpots(b, dx, dy, df)[0];
      if (spot && goTo(b, w, spot.x, spot.y, spot.floor)) {
        w.state = "pickup";
        w.orderId = ready.id;
        ready.waiterId = w.id;
        ready.status = "delivering";
        continue;
      }
    }
    if (seatCust) {
      if (assignTable(b, rt, seatCust)) {
        seatCust.waiterId = w.id;
        w.customerId = seatCust.id;
        w.state = "toCustomer";
        goTo(b, w, Math.round(seatCust.x), Math.round(seatCust.y), seatCust.floor);
        continue;
      }
    }
  }
  for (const order of rt.orders) {
    if (order.status !== "queue")
      continue;
    const freeDevice = b.objects.find((o) => o.type === "device" && !rt.deviceBusy[key(o.x, o.y, o.floor)] && !(rt.event?.kind === "device" && rt.event.deviceKey === key(o.x, o.y, o.floor)));
    if (!freeDevice)
      break;
    const dish = TYPES[b.type].dishes.find((d) => d.name === order.dish);
    const dk = key(freeDevice.x, freeDevice.y, freeDevice.floor);
    if (cooks.length === 0) {
      if (rt.orders.some((o) => o.status === "cooking" && o.cookId === 0))
        break;
      order.status = "cooking";
      order.deviceKey = dk;
      order.cookId = 0;
      order.t = 0;
      order.dur = 8 * dish.bake / 0.4;
      rt.deviceBusy[dk] = order.id;
    } else {
      const cook = cooks.find((c) => c.state === "idle");
      if (!cook)
        break;
      const spot = adjacentSpots(b, freeDevice.x, freeDevice.y, freeDevice.floor)[0];
      if (!spot || !goTo(b, cook, spot.x, spot.y, spot.floor))
        continue;
      cook.state = "toDevice";
      cook.orderId = order.id;
      order.status = "cooking";
      order.deviceKey = dk;
      order.cookId = cook.id;
      order.t = 0;
      order.dur = 7 * dish.bake;
      rt.deviceBusy[dk] = order.id;
    }
  }
  for (const order of rt.orders) {
    if (order.status !== "cooking")
      continue;
    const cookReady = order.cookId === 0 || rt.staff.some((x) => x.id === order.cookId && x.state === "cooking");
    if (!cookReady)
      continue;
    order.t += dt * cookFactor;
    if (order.t >= order.dur) {
      order.status = "ready";
      order.readyAt = g.totalTime;
      const cook = rt.staff.find((x) => x.id === order.cookId);
      if (cook) {
        cook.state = "idle";
        cook.orderId = null;
      }
      fx.ding();
    }
  }
  rt.orders = rt.orders.filter((o) => o.status !== "done" && o.status !== "cancelled");
  for (const st of rt.staff) {
    if (st.role === "cook") {
      if (st.state === "toDevice") {
        if (moveEnt(b, st, dt, 2.9))
          st.state = "cooking";
      } else if (st.state === "cooking") {
        st.moving = false;
        st.phase += dt * 6;
      } else {
        st.moving = false;
        st.phase += dt * 2;
      }
      continue;
    }
    if (st.role === "security")
      continue;
    const cust = st.customerId != null ? rt.customers.find((c) => c.id === st.customerId) : undefined;
    const order = st.orderId != null ? rt.orders.find((o) => o.id === st.orderId) : undefined;
    switch (st.state) {
      case "toCustomer": {
        if (!cust || cust.state !== "waitingSeat") {
          st.state = "idle";
          st.customerId = null;
          break;
        }
        goTo(b, st, Math.round(cust.x), Math.round(cust.y), cust.floor);
        if (moveEnt(b, st, dt, 3.1) || Math.hypot(st.x - cust.x, st.y - cust.y) < 0.8) {
          cust.state = "toTable";
          if (cust.tableKey) {
            const [tx, ty, tf] = cust.tableKey.split(",").map(Number);
            const spot = adjacentSpots(b, tx, ty, tf).find((p) => key(p.x, p.y, p.floor) !== cust.seatKey) ?? adjacentSpots(b, tx, ty, tf)[0];
            if (spot)
              goTo(b, st, spot.x, spot.y, spot.floor);
          }
          st.state = "escort";
        }
        break;
      }
      case "escort": {
        const arrived = moveEnt(b, st, dt, 3.1);
        if (!cust) {
          st.state = "idle";
          st.customerId = null;
          break;
        }
        if (arrived && cust.state === "ordering") {
          st.state = "takeOrder";
          st.timer = 1.1;
        } else if (arrived)
          st.state = "waitOrder";
        break;
      }
      case "waitOrder": {
        st.moving = false;
        if (!cust) {
          st.state = "idle";
          st.customerId = null;
        } else if (cust.state === "ordering") {
          st.state = "takeOrder";
          st.timer = 1.1;
        }
        break;
      }
      case "takeOrder": {
        st.moving = false;
        st.phase += dt * 5;
        st.timer -= dt;
        if (st.timer <= 0) {
          if (cust && cust.state === "ordering")
            createOrder(g, rt, cust, fx);
          if (cust)
            cust.waiterId = null;
          st.state = "idle";
          st.customerId = null;
        }
        break;
      }
      case "pickup": {
        if (!order) {
          st.state = "idle";
          st.orderId = null;
          break;
        }
        if (moveEnt(b, st, dt, 3.1)) {
          if (order.deviceKey)
            delete rt.deviceBusy[order.deviceKey];
          const oc = rt.customers.find((c) => c.id === order.customerId);
          if (!oc || oc.state !== "waitingFood" || !oc.tableKey) {
            order.status = "cancelled";
            st.state = "idle";
            st.orderId = null;
            break;
          }
          const [tx, ty, tf] = oc.tableKey.split(",").map(Number);
          const spot = adjacentSpots(b, tx, ty, tf).find((p) => key(p.x, p.y, p.floor) !== oc.seatKey) ?? adjacentSpots(b, tx, ty, tf)[0];
          if (spot)
            goTo(b, st, spot.x, spot.y, spot.floor);
          st.state = "deliver";
        }
        break;
      }
      case "deliver": {
        if (!order) {
          st.state = "idle";
          st.orderId = null;
          break;
        }
        if (moveEnt(b, st, dt, 3.1)) {
          const oc = rt.customers.find((c) => c.id === order.customerId);
          if (oc && oc.state === "waitingFood") {
            oc.state = "eating";
            oc.timer = oc.kind === "vielfrass" ? 9 : rand(3.6, 5);
            g.served += 1;
            for (let i = 0;i < 3; i++)
              rt.hearts.push({ x: oc.x + rand(-0.3, 0.3), y: oc.y - 0.9, floor: oc.floor, t: i * -0.18, vx: rand(-0.15, 0.15) });
            fx.pop();
          }
          order.status = "done";
          st.state = "idle";
          st.orderId = null;
        }
        break;
      }
      case "collect": {
        if (!cust || cust.state !== "waitingPay") {
          st.state = "idle";
          st.customerId = null;
          break;
        }
        if (moveEnt(b, st, dt, 3.1)) {
          cust.waiterId = null;
          st.state = "idle";
          st.customerId = null;
          payCustomer(g, rt, cust, fx);
        }
        break;
      }
      default:
        st.moving = false;
        st.phase += dt * 2;
    }
  }
  for (const c of [...rt.customers]) {
    switch (c.state) {
      case "waitingSeat": {
        moveEnt(b, c, dt, 2.3);
        c.waitTime += dt;
        c.patience -= dt * patienceFactor;
        if (waiters.length === 0) {
          c.timer += dt;
          if (c.timer > 4 && assignTable(b, rt, c)) {
            c.state = "toTable";
            c.timer = 0;
            break;
          }
        }
        if (c.patience <= 0) {
          g.lost += 1;
          b.ratingSum += 1;
          b.ratingCount += 1;
          fx.message(tables === 0 ? "Ein Gast geht wieder – es gibt keinen Tisch!" : "Ein Gast ist gegangen – kein freier Tisch oder kein Kellner!");
          const w = rt.staff.find((x) => x.id === c.waiterId);
          if (w) {
            w.state = "idle";
            w.customerId = null;
          }
          startLeaving(b, c);
        }
        break;
      }
      case "toTable":
        c.waitTime += dt;
        if (moveEnt(b, c, dt, 2.3)) {
          c.state = "ordering";
          c.timer = 0;
          c.moving = false;
        }
        break;
      case "ordering":
        c.waitTime += dt;
        if (waiters.length === 0) {
          c.timer += dt;
          if (c.timer > 5)
            createOrder(g, rt, c, fx);
        }
        break;
      case "waitingFood": {
        c.waitTime += dt;
        c.patience -= dt * patienceFactor;
        const order = rt.orders.find((o) => o.id === c.orderId);
        if (order && order.status === "ready" && waiters.length === 0 && g.totalTime - order.readyAt > 6) {
          if (order.deviceKey)
            delete rt.deviceBusy[order.deviceKey];
          order.status = "done";
          c.state = "eating";
          c.timer = c.kind === "vielfrass" ? 9 : rand(3.6, 5);
          g.served += 1;
          fx.pop();
          break;
        }
        if (c.patience <= 0) {
          cancelOrder(rt, c);
          g.lost += 1;
          b.ratingSum += 1;
          b.ratingCount += 1;
          fx.message("Ein Gast hat zu lange gewartet und ist gegangen. Mehr Köche, Geräte oder Kellner helfen!");
          startLeaving(b, c);
        }
        break;
      }
      case "eating": {
        c.timer -= dt;
        if (c.timer <= 0 && c.dish) {
          const base = (b.prices[c.dish] ?? 10) * (c.kind === "vielfrass" ? 3 : 1);
          const waitFactor = clamp(1 - c.waitTime / 50, 0, 1);
          const tip = c.kind === "rich" ? 300 : Math.round(base * (0.03 + attractiveness(b) * 0.004 + waitFactor * 0.13));
          const drink = countObj(b, "drinks") > 0 && Math.random() < 0.5 ? 5 : 0;
          c.bill = base + tip + drink;
          if (c.kind === "vielfrass")
            triggerIngredients(g, rt, fx);
          if (drink)
            rt.floats.push({ x: c.x, y: c.y - 0.75, floor: c.floor, text: "Getränk +5 €", color: "#9ad1ff", t: 0 });
          c.state = "waitingPay";
          c.timer = 0;
        }
        break;
      }
      case "waitingPay":
        if (waiters.length === 0) {
          c.timer += dt;
          if (c.timer > 5)
            payCustomer(g, rt, c, fx);
        }
        break;
      case "leaving":
        if (moveEnt(b, c, dt, 2.6) || c.y > s.rows)
          rt.customers = rt.customers.filter((o) => o.id !== c.id);
        break;
    }
  }
}
function canPlace(b, type, x, y, f) {
  const s = sizeOf(b);
  if (objAt(b, x, y, f))
    return { ok: false, reason: "Dort steht schon etwas." };
  const item = itemOf(type);
  if (type === "neon") {
    const besideDoor = f === 0 && y === s.rows - 1 && (x === doorX(b) - 1 || x === doorX(b) + 1);
    if (!besideDoor)
      return { ok: false, reason: "Neon-Schilder gehen nur neben die Tür (links oder rechts direkt daneben)." };
    return { ok: true, reason: "" };
  }
  if (type === "poster") {
    const isWallTile = x >= 0 && x < s.cols && y >= 0 && y < s.rows && (y === 0 || x === 0 || x === s.cols - 1 || y === s.rows - 1) && !(f === 0 && x === doorX(b) && y === s.rows - 1);
    if (!isWallTile)
      return { ok: false, reason: "Poster gehen nur an Wände (nicht auf den Boden, nicht auf die Tür)." };
    return { ok: true, reason: "" };
  }
  if (item.wall) {
    if (y !== 0 || x < 1 || x > s.cols - 2)
      return { ok: false, reason: `${item.name} gehört an die obere Wand.` };
    return { ok: true, reason: "" };
  }
  if (x < 1 || x > s.cols - 2 || y < 1 || y > s.rows - 2)
    return { ok: false, reason: "Nur im Gastraum bauen." };
  const stair = stairPos(b);
  if (x === stair.x && y === stair.y && s.floors > 1)
    return { ok: false, reason: "Die Treppe muss frei bleiben." };
  if (f === 0 && x === doorX(b) && y === s.rows - 2)
    return { ok: false, reason: "Der Eingang muss frei bleiben." };
  if (type !== "rug") {
    const adj = adjacentSpots(b, x, y, f);
    if (!adj.length)
      return { ok: false, reason: "Kein freier Platz daneben – so kommt niemand ran." };
    const reachable = adj.some((p) => findPath(b, doorX(b), s.rows - 2, 0, p.x, p.y, p.floor).length > 0 || p.x === doorX(b) && p.y === s.rows - 2 && p.floor === 0);
    if (!reachable)
      return { ok: false, reason: "Von der Tür aus nicht erreichbar." };
  }
  if (type === "sign") {
    const probe = { x, y, floor: f, type: "sign" };
    b.objects.push(probe);
    const targets = b.objects.filter((o) => o !== probe && (o.type === "table" || o.type === "device"));
    const blocked = targets.some((o) => !adjacentSpots(b, o.x, o.y, o.floor).some((p) => p.x === doorX(b) && p.y === s.rows - 2 && p.floor === 0 || findPath(b, doorX(b), s.rows - 2, 0, p.x, p.y, p.floor).length > 0));
    b.objects = b.objects.filter((o) => o !== probe);
    if (blocked)
      return { ok: false, reason: "Dieses Schild würde einen Tisch oder die Küche komplett einsperren!" };
  }
  return { ok: true, reason: "" };
}
var VIEW_W = 960;
var VIEW_H = 640;
function drawScene(c, g, rt, cam, floor, hover, tool, time) {
  const b = activeBranch(g);
  const s = sizeOf(b);
  const pal = TYPES[b.type];
  const u = cam.scale / 64;
  const px = (tx, dx) => (tx - cam.x) * cam.scale + dx * u;
  const py = (ty, dy) => (ty - cam.y) * cam.scale + dy * u;
  const R = (tx, ty, dx, dy, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(px(tx, dx), py(ty, dy), Math.ceil(w * u), Math.ceil(h * u));
  };
  const evening = clamp((g.dayTime - 58) / 24, 0, 1);
  c.fillStyle = "#140b06";
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  const x0 = Math.floor(cam.x), x1 = Math.ceil(cam.x + VIEW_W / cam.scale);
  const y0 = Math.floor(cam.y), y1 = Math.ceil(cam.y + VIEW_H / cam.scale);
  const stair = stairPos(b);
  const hash2 = (x, y) => ((x * 73 + y * 149 + b.id * 31) % 97 + 97) % 97;
  const drawCityTile = (x, y) => {
    const h = hash2(x, y);
    const frontRoad = y === s.rows + 2 || y === s.rows + 3;
    const backRoad = y === -4 || y === -3;
    const leftRoad = x === -7 || x === -6;
    const rightRoad = x === s.cols + 5 || x === s.cols + 6;
    if (frontRoad || backRoad || leftRoad || rightRoad) {
      R(x, y, 0, 0, 64, 64, "#33302e");
      if (h % 3 === 0)
        R(x, y, 8 + h % 40, 10 + h % 36, 9, 3, "#45413e");
      if (frontRoad && y === s.rows + 2 || backRoad && y === -4) {
        if ((x % 2 + 2) % 2 === 0)
          R(x, y, 8, 58, 34, 5, "#d8c8a4");
      }
      if (leftRoad && x === -7 || rightRoad && x === s.cols + 5) {
        if ((y % 2 + 2) % 2 === 0)
          R(x, y, 58, 8, 5, 34, "#d8c8a4");
      }
      return;
    }
    if (y === s.rows + 4 && x > -6 && x < s.cols + 5) {
      R(x, y, 0, 0, 64, 64, "#4a4642");
      R(x, y, 0, 4, 4, 52, "#d8c8a4");
      R(x, y, 60, 4, 4, 52, "#d8c8a4");
      if (h % 2 === 0) {
        const carCols = ["#c93a2e", "#2e6f8e", "#e8a81c", "#7a4a9e", "#e6e0d0"];
        R(x, y, 14, 8, 36, 48, carCols[h % carCols.length]);
        R(x, y, 19, 20, 26, 18, "#1e2e3a");
        R(x, y, 19, 42, 26, 6, "rgba(0,0,0,0.3)");
        R(x, y, 16, 10, 7, 5, "#ffd968");
        R(x, y, 41, 10, 7, 5, "#ffd968");
      }
      return;
    }
    const ring = x === -1 || x === s.cols || y === -1 || y === s.rows || y === s.rows + 1 || y === -2 || x === -5 || x === s.cols + 4;
    if (ring) {
      R(x, y, 0, 0, 64, 64, (x + y) % 2 ? "#9a958c" : "#8a857c");
      R(x, y, 0, 0, 64, 3, "rgba(0,0,0,0.22)");
      R(x, y, 0, 0, 3, 64, "rgba(0,0,0,0.22)");
      if (h % 17 === 0) {
        R(x, y, 24, 44, 16, 14, "#6b4226");
        R(x, y, 29, 30, 6, 16, "#54301f");
        R(x, y, 12, 6, 40, 26, "#2e5a2a");
        R(x, y, 18, 0, 28, 14, "#3f7d3a");
        R(x, y, 20, 12, 6, 6, "#4c9440");
        R(x, y, 38, 18, 6, 6, "#4c9440");
      } else if (h % 23 === 0) {
        R(x, y, 30, 18, 5, 40, "#241207");
        R(x, y, 24, 6, 17, 14, "#241207");
        R(x, y, 27, 9, 11, 8, evening > 0.3 ? "#ffd968" : "#d8c8a4");
      } else if (h % 7 === 0) {
        R(x, y, 10 + h % 36, 12 + h % 34, 6, 4, "rgba(0,0,0,0.15)");
      }
      return;
    }
    if (b.size === 0) {
      const bx2 = (x % 6 + 6) % 6, by2 = (y % 6 + 6) % 6;
      const blockH2 = hash2(Math.floor(x / 6), Math.floor(y / 6));
      if (bx2 >= 1 && bx2 <= 3 && by2 >= 1 && by2 <= 3) {
        const walls = ["#e8d3a8", "#d8b8a0", "#c9d4c2", "#e2c9d4"];
        R(x, y, 0, 0, 64, 64, walls[blockH2 % walls.length]);
        if (by2 === 1) {
          R(x, y, 0, 0, 64, 40, blockH2 % 2 ? "#9c3a2a" : "#6e4c34");
          R(x, y, 0, 36, 64, 6, "rgba(0,0,0,0.3)");
        } else {
          R(x, y, 18, 14, 28, 30, "#54301f");
          R(x, y, 22, 18, 20, 22, evening > 0.3 && h % 2 ? "#f2a81c" : "#a8d8e8");
          R(x, y, 30, 18, 4, 22, "#54301f");
        }
      } else {
        R(x, y, 0, 0, 64, 64, (x + y) % 2 ? "#3f7d3a" : "#35702f");
        if (h % 5 === 0)
          R(x, y, 10 + h % 40, 12 + h % 36, 5, 5, ["#e84a6f", "#ffd968", "#ffffff"][h % 3]);
        if (h % 11 === 0) {
          R(x, y, 16, 18, 32, 24, "#2e5a2a");
          R(x, y, 29, 40, 6, 14, "#54301f");
        }
        if (bx2 === 0)
          R(x, y, 28, 0, 6, 64, "#c9bfa4");
      }
      return;
    }
    const bx = (x % 5 + 5) % 5, by = (y % 5 + 5) % 5;
    const blockH = hash2(Math.floor(x / 5), Math.floor(y / 5));
    if (blockH % 8 === 0) {
      R(x, y, 0, 0, 64, 64, (x + y) % 2 ? "#3f7d3a" : "#35702f");
      if (h % 6 === 0) {
        R(x, y, 14, 14, 36, 28, "#2e5a2a");
        R(x, y, 22, 6, 20, 14, "#4c9440");
        R(x, y, 29, 40, 6, 16, "#54301f");
      }
      if (bx === 2)
        R(x, y, 26, 0, 12, 64, "#c9bfa4");
      if (by === 2)
        R(x, y, 0, 26, 64, 12, "#c9bfa4");
      return;
    }
    if (bx === 4 || by === 4) {
      R(x, y, 0, 0, 64, 64, "#8a857c");
      R(x, y, 0, 0, 64, 3, "rgba(0,0,0,0.22)");
      return;
    }
    const facades = ["#b8846a", "#a8a29a", "#c9a86a", "#8a9aa8", "#c49a8a", "#9a8ab0"];
    R(x, y, 0, 0, 64, 64, facades[blockH % facades.length]);
    if (by === 0) {
      R(x, y, 0, 0, 64, 18, "rgba(0,0,0,0.28)");
      R(x, y, 8, 22, 48, 5, "rgba(255,240,210,0.25)");
    }
    if (by === 3) {
      const shopCols = ["#c93a2e", "#2a8a7a", "#e8a81c", "#2e6f8e", "#e84a6f"];
      for (let i = 0;i < 4; i++)
        R(x, y, i * 16, 6, 16, 12, i % 2 ? "#f7ead0" : shopCols[blockH % shopCols.length]);
      R(x, y, 6, 24, 52, 34, evening > 0.3 ? "#f2c531" : "#a8d8e8");
      R(x, y, 28, 24, 5, 34, "#54301f");
    } else {
      R(x, y, 10, 12, 18, 26, "#54301f");
      R(x, y, 38, 12, 18, 26, "#54301f");
      R(x, y, 13, 15, 12, 20, evening > 0.3 && h % 2 ? "#f2a81c" : "#7ab8cc");
      R(x, y, 41, 15, 12, 20, evening > 0.3 && h % 3 ? "#ffd968" : "#7ab8cc");
    }
  };
  for (let y = y0;y <= y1; y++)
    for (let x = x0;x <= x1; x++) {
      if (x < 0 || y < 0 || x >= s.cols || y >= s.rows) {
        drawCityTile(x, y);
        continue;
      }
      const isWall = y === 0 || x === 0 || x === s.cols - 1 || y === s.rows - 1;
      const isDoor = floor === 0 && y === s.rows - 1 && x === doorX(b);
      if (isWall && !isDoor) {
        R(x, y, 0, 0, 64, 64, pal.wall);
        for (let j = 0;j < 4; j++)
          for (let i = 0;i < 2; i++) {
            const bh = ((x * 31 + y * 57 + j * 13 + i * 7) % 11 + 11) % 11;
            R(x, y, i * 32 + j % 2 * 16 - 8, j * 16 + 2, 28, 12, bh === 0 ? "rgba(0,0,0,0.30)" : bh === 1 ? "rgba(255,240,210,0.20)" : j % 2 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.14)");
            R(x, y, i * 32 + j % 2 * 16 - 4 + bh * 2, j * 16 + 5 + bh % 5, 4, 3, "rgba(0,0,0,0.18)");
            R(x, y, i * 32 + j % 2 * 16 + 2, j * 16 + 2, 10, 3, "rgba(255,240,210,0.14)");
          }
        if (y === 0) {
          R(x, y, 0, 56, 64, 8, "#54301f");
          R(x, y, 6, 58, 14, 2, "#6b4226");
          R(x, y, 38, 60, 12, 2, "#3a2415");
        }
        continue;
      }
      if (isDoor) {
        R(x, y, 0, 0, 64, 64, "#2a1a10");
        R(x, y, 6, 4, 24, 60, evening > 0.5 ? "#1e2e4a" : "#7ab8cc");
        R(x, y, 34, 4, 24, 60, evening > 0.5 ? "#1e2e4a" : "#7ab8cc");
        R(x, y, 10, 10, 8, 18, "rgba(255,255,255,0.5)");
        R(x, y, 28, 34, 4, 8, "#e8a81c");
        R(x, y, 32, 34, 4, 8, "#e8a81c");
        continue;
      }
      const garage = b.size === 0;
      const kitchen = y <= 3 && x <= Math.min(9, s.cols - 3);
      const base = garage ? (x + y) % 2 ? "#9a958c" : "#8a857c" : kitchen ? (x + y) % 2 ? "#c98a5e" : "#bd7c52" : (x + y) % 2 ? pal.floorA : pal.floorB;
      R(x, y, 0, 0, 64, 64, base);
      R(x, y, 0, 0, 64, 3, "rgba(90,60,30,0.28)");
      R(x, y, 0, 0, 3, 64, "rgba(90,60,30,0.28)");
      {
        const th = (n) => ((x * 73 + y * 149 + floor * 31 + n * 37) % 53 + 53) % 53;
        if (garage) {
          R(x, y, 28, 28, 8, 8, "rgba(0,0,0,0.12)");
          if (th(1) % 3 === 0) {
            R(x, y, 8 + th(2) % 40, 10 + th(3) % 40, 10, 3, "rgba(0,0,0,0.16)");
            R(x, y, 12 + th(2) % 40, 13 + th(3) % 40, 3, 8, "rgba(0,0,0,0.13)");
          }
          if (th(4) % 4 === 0)
            R(x, y, 6 + th(5) % 48, 6 + th(6) % 48, 5, 5, "rgba(255,255,255,0.10)");
        } else if (kitchen) {
          R(x, y, 30, 0, 3, 64, "rgba(90,50,25,0.30)");
          R(x, y, 0, 30, 64, 3, "rgba(90,50,25,0.30)");
          if (th(1) % 4 === 0)
            R(x, y, 8 + th(2) % 44, 8 + th(3) % 44, 6, 4, "rgba(255,240,210,0.22)");
          if (th(4) % 5 === 0)
            R(x, y, 6 + th(5) % 48, 40 + th(6) % 16, 7, 3, "rgba(60,30,15,0.20)");
        } else {
          R(x, y, 0, 20, 64, 3, "rgba(90,60,30,0.35)");
          R(x, y, 0, 42, 64, 3, "rgba(90,60,30,0.35)");
          R(x, y, 4 + th(1) % 30, 8 + th(2) % 8, 16, 3, "rgba(107,66,38,0.30)");
          R(x, y, 10 + th(3) % 34, 28 + th(4) % 8, 13, 3, "rgba(255,240,210,0.25)");
          R(x, y, 6 + th(5) % 36, 50 + th(6) % 8, 15, 3, "rgba(107,66,38,0.26)");
          if (th(7) % 3 === 0) {
            R(x, y, 52, 6, 4, 4, "rgba(43,23,8,0.55)");
            R(x, y, 8, 52, 4, 4, "rgba(43,23,8,0.55)");
          }
          if ((x * 7 + y * 13 + floor * 5) % 11 === 0)
            R(x, y, 28, 28, 8, 8, pal.accent);
        }
      }
      if (b.size === 4 && x % 6 === 0 && y % 6 === 0) {
        R(x, y, 24, 8, 16, 48, "#d8d2c4");
        R(x, y, 20, 4, 24, 8, "#b8b0a0");
        R(x, y, 20, 52, 24, 8, "#b8b0a0");
      }
    }
  {
    const span = s.cols + 36;
    const carCols = ["#c93a2e", "#2e6f8e", "#e8a81c", "#e6e0d0", "#2a8a7a"];
    for (let i = 0;i < 5; i++) {
      const dir = i % 2 ? -1 : 1;
      const laneY = dir > 0 ? s.rows + 2 : s.rows + 3;
      const cx = -18 + ((time * (2 + i * 0.35) * dir + i * 17) % span + span) % span;
      const col = carCols[i % carCols.length];
      R(cx, laneY, 4, 16, 92, 30, "#2b1708");
      R(cx, laneY, 6, 18, 88, 24, col);
      R(cx, laneY, 26, 8, 44, 16, col);
      R(cx, laneY, 31, 11, 15, 11, "#a8d8e8");
      R(cx, laneY, 50, 11, 15, 11, "#a8d8e8");
      R(cx, laneY, 12, 40, 15, 13, "#1a120a");
      R(cx, laneY, 70, 40, 15, 13, "#1a120a");
      R(cx, laneY, 16, 44, 7, 6, "#8a857c");
      R(cx, laneY, 74, 44, 7, 6, "#8a857c");
      R(cx, laneY, dir > 0 ? 88 : 6, 24, 7, 7, "#ffd968");
    }
    for (let i = 0;i < 6; i++) {
      const dir = i % 2 ? -1 : 1;
      const px2 = -10 + ((time * 0.55 * dir + i * 9) % (s.cols + 20) + s.cols + 20) % (s.cols + 20);
      const bob = Math.sin(time * 9 + i * 2) > 0 ? 0 : 3;
      const cols = ["#c93a2e", "#2e6f8e", "#e8a81c", "#7a4a9e", "#2a8a7a", "#e84a6f"];
      R(px2, s.rows + 1, 26, 14 + bob, 12, 12, ["#f2c094", "#8a5a3b", "#f7d7b0"][i % 3]);
      R(px2, s.rows + 1, 25, 26 + bob, 14, 18, cols[i % cols.length]);
      R(px2, s.rows + 1, 26, 44, 5, 14 - bob, "#2e4057");
      R(px2, s.rows + 1, 34, 44 + bob, 5, 14 - bob, "#2e4057");
    }
  }
  if (b.size === 0 && floor === 0) {
    for (let x = 3;x <= 8; x++) {
      R(x, 0, 0, 6, 64, 52, "#7a8894");
      for (let j = 0;j < 4; j++)
        R(x, 0, 0, 10 + j * 13, 64, 4, "#5a6672");
      R(x, 0, 8, 16, 20, 12, "#a8c8d8");
    }
    R(5, 0, 24, 44, 16, 6, "#3a3a3a");
  }
  if (b.size > 0) {
    for (const wx of [2, s.cols - 4]) {
      if (wx < 1 || wx + 1 > s.cols - 2)
        continue;
      R(wx, 0, 4, 10, 120, 44, "#54301f");
      R(wx, 0, 10, 16, 108, 32, evening > 0.5 ? "#2a3a5a" : "#a8d8e8");
      R(wx, 0, 60, 16, 6, 32, "#54301f");
      R(wx, 0, 16, 20, 22, 10, "rgba(255,255,255,0.55)");
      for (let i = 0;i < 16; i++)
        R(wx, 0, i * 8, 0, 8, 10, i % 2 ? "#f7ead0" : pal.accent);
    }
    const signW = Math.min(8, s.cols - 8);
    const signX = Math.floor((s.cols - signW) / 2);
    R(signX, 0, 0, 2, signW * 64, 34, "#3a2113");
    R(signX, 0, 6, 7, signW * 64 - 12, 24, "#54301f");
    c.fillStyle = "#2b1708";
    c.font = `${Math.max(8, 11 * u * 2)}px "Press Start 2P", monospace`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(pal.name.toUpperCase(), px(signX + signW / 2, 2), py(0, 22));
    c.fillStyle = "#ffd968";
    c.fillText(pal.name.toUpperCase(), px(signX + signW / 2, 0), py(0, 20));
  }
  for (let x = 1;x < s.cols - 1; x++) {
    const sag = Math.sin(x / (s.cols - 2) * Math.PI * 3) * 6;
    R(x, 0, 30, 44 + sag, 6, 6, ["#ffd968", "#e84a6f", "#4c9440"][x % 3]);
  }
  if (s.floors > 1) {
    const { x, y } = stair;
    R(x, y, 2, 2, 60, 60, "#6e4c28");
    for (let i = 0;i < 5; i++)
      R(x, y, 6 + i * 4, 50 - i * 11, 52 - i * 4, 9, i % 2 ? "#96602f" : "#7a4a26");
    R(x, y, 4, 4, 6, 56, "#54301f");
    c.fillStyle = "#ffd968";
    c.font = `${Math.max(14, 17 * u * 2)}px "VT323", monospace`;
    c.textAlign = "center";
    c.fillText(floor < s.floors - 1 ? "TREPPE ^" : "TREPPE v", px(x, 32), py(y, -6));
  }
  if (floor === 0) {
    R(doorX(b), s.rows - 2, -4, 48, 72, 14, pal.accent);
    R(doorX(b), s.rows - 2, 8, 52, 48, 6, "#e8a81c");
  }
  const drawDish = (cx, cy, rad, dishName) => {
    const dish = TYPES[b.type].dishes.find((d) => d.name === dishName) ?? TYPES[b.type].dishes[0];
    for (let yy = -rad - 3;yy <= rad + 3; yy += 3) {
      const w = Math.floor(Math.sqrt(Math.max(0, (rad + 3) * (rad + 3) - yy * yy)) / 3) * 3;
      c.fillStyle = "#2b1708";
      c.fillRect(cx - w * u, cy + yy * u, w * 2 * u, 3 * u);
    }
    for (let yy = -rad;yy <= rad; yy += 3) {
      const w = Math.floor(Math.sqrt(Math.max(0, rad * rad - yy * yy)) / 3) * 3;
      c.fillStyle = "#f5f0e4";
      c.fillRect(cx - w * u, cy + yy * u, w * 2 * u, 3 * u);
    }
    const inner = rad - 5;
    for (let yy = -inner;yy <= inner; yy += 3) {
      const w = Math.floor(Math.sqrt(Math.max(0, inner * inner - yy * yy)) / 3) * 3;
      c.fillStyle = b.type === "pizza" ? "#f2c531" : dish.color;
      c.fillRect(cx - w * u, cy + yy * u, w * 2 * u, 3 * u);
    }
    const dots = [[-0.4, -0.3], [0.35, -0.45], [0, 0.1], [-0.45, 0.4], [0.45, 0.35]];
    c.fillStyle = dish.color;
    for (const [dx, dy] of dots)
      c.fillRect(cx + dx * rad * u - 3 * u, cy + dy * rad * u - 3 * u, 6 * u, 6 * u);
  };
  const drawObject = (o) => {
    const { x, y, type } = o;
    if (type !== "rug" && !itemOf(type).wall)
      R(x, y, 8, 56, 48, 7, "rgba(0,0,0,0.18)");
    switch (type) {
      case "rug":
        R(x, y, 2, 2, 60, 60, pal.accent);
        R(x, y, 8, 8, 48, 48, "#a53428");
        R(x, y, 26, 26, 12, 12, "#e8a81c");
        R(x, y, 30, 30, 4, 4, "#f7ead0");
        break;
      case "table": {
        R(x, y, 0, 18, 10, 30, "#7a4a26");
        R(x, y, 54, 18, 10, 30, "#7a4a26");
        R(x, y, 22, 56, 20, 8, "#7a4a26");
        R(x, y, 2, 22, 6, 18, "#96602f");
        R(x, y, 56, 22, 6, 18, "#96602f");
        for (let i = 0;i < 5; i++)
          for (let j = 0;j < 5; j++)
            R(x, y, 10 + i * 9, 10 + j * 9, 9, 9, (i + j) % 2 ? "#f7ead0" : pal.accent);
        R(x, y, 10, 55, 45, 4, "rgba(0,0,0,0.3)");
        R(x, y, 26, 26, 12, 12, "#ffffff");
        R(x, y, 29, 29, 6, 6, "#e8e0cc");
        R(x, y, 30, 12, 4, 8, "#e8a81c");
        R(x, y, 30, 8, 4, 4, "#ffd968");
        R(x, y, 14, 40, 8, 3, "#c9c9c9");
        R(x, y, 44, 40, 8, 3, "#c9c9c9");
        break;
      }
      case "device": {
        if (b.type === "pizza") {
          R(x, y, 24, 0, 16, 8, "#6e3a2a");
          R(x, y, 20, 0, 24, 5, "#54301f");
          R(x, y, 4, 8, 56, 54, "#9c4a34");
          for (let j = 0;j < 5; j++)
            for (let i = 0;i < 3; i++)
              R(x, y, 6 + i * 18 + j % 2 * 8, 12 + j * 10, 14, 5, "#7e3826");
          R(x, y, 2, 8, 60, 8, "#c96a4a");
          R(x, y, 16, 24, 32, 30, "#1a0d08");
          R(x, y, 20, 20, 24, 6, "#1a0d08");
          const fl = Math.sin(time * 9 + x * 3) > 0 ? 3 : 0;
          R(x, y, 20, 44 - fl, 24, 9 + fl, "#e86a1e");
          R(x, y, 24, 40 - fl, 16, 8, "#f2a81c");
          R(x, y, 28, 36 - fl, 8, 8, "#ffd968");
          R(x, y, 4, 56, 56, 6, "#54301f");
          R(x, y, 50, 16, 10, 12, "#7a4a26");
          R(x, y, 50, 20, 10, 4, "#96602f");
        } else if (b.type === "cafe") {
          R(x, y, 8, 6, 48, 50, "#3a3a3a");
          R(x, y, 8, 6, 48, 10, "#c9c9c9");
          R(x, y, 14, 20, 36, 8, "#8a8a8a");
          R(x, y, 26, 28, 12, 8, "#5a5a5a");
          const drip = Math.floor(time * 3 + x) % 3;
          R(x, y, 30, 36 + drip * 4, 4, 5, "#6e452a");
          R(x, y, 24, 46, 16, 10, "#ffffff");
          R(x, y, 40, 48, 6, 6, "#ffffff");
          R(x, y, 12, 10, 8, 4, "#e83a2a");
          R(x, y, 44, 10, 8, 4, "#4cc450");
          R(x, y, 46, 24, 6, 26, "#c9c9c9");
          const steam = Math.sin(time * 4 + x) * 3;
          R(x, y, 28 + steam, 38, 3, 6, "rgba(255,255,255,0.7)");
        } else if (b.type === "eis") {
          R(x, y, 2, 14, 60, 44, "#e8f2f5");
          R(x, y, 2, 14, 60, 8, "#e84a6f");
          R(x, y, 6, 24, 52, 20, "#bfe0ea");
          const scoops = ["#e84a6f", "#f7ead0", "#6e452a", "#4c9440", "#f2c531", "#9e5ac9"];
          scoops.forEach((col, i) => {
            R(x, y, 8 + i % 3 * 18, 27 + Math.floor(i / 3) * 10, 14, 8, col);
          });
          R(x, y, 6, 46, 52, 4, "#9ad1ff");
          R(x, y, 24, 2, 16, 12, "#d99a4e");
          R(x, y, 27, -4, 10, 10, "#e84a6f");
        } else if (b.type === "burger") {
          R(x, y, 4, 18, 56, 40, "#4a4a4a");
          R(x, y, 4, 18, 56, 8, "#2a2a2a");
          for (let i = 0;i < 4; i++)
            R(x, y, 8, 30 + i * 7, 48, 3, "#6e6e6e");
          const fl = Math.sin(time * 11 + x * 5) > 0 ? 2 : 0;
          R(x, y, 12, 34 - fl, 14, 8, "#8a5a2e");
          R(x, y, 34, 40 - fl, 14, 8, "#8a5a2e");
          R(x, y, 16, 30 - fl, 6, 5, "#e86a1e");
          R(x, y, 38, 36 - fl, 6, 5, "#e86a1e");
          R(x, y, 8, 6, 48, 10, "#c9c9c9");
          R(x, y, 26, 0, 12, 7, "#8a8a8a");
          R(x, y, 50, 28, 6, 6, "#e83a2a");
        } else {
          R(x, y, 2, 20, 60, 38, "#2e4a3a");
          R(x, y, 2, 14, 60, 10, "#d8b878");
          R(x, y, 8, 4, 48, 12, "#bfe0ea");
          const rolls = ["#f28a6a", "#ffffff", "#4c9440", "#e86a5a", "#f2c531"];
          rolls.forEach((col, i) => {
            R(x, y, 10 + i * 10, 7, 8, 7, col);
            R(x, y, 12 + i * 10, 9, 4, 3, "#2a2a2a");
          });
          R(x, y, 10, 32, 18, 12, "#f5f0e4");
          R(x, y, 36, 32, 18, 12, "#f5f0e4");
          R(x, y, 14, 35, 10, 6, "#f28a6a");
          R(x, y, 40, 35, 10, 6, "#4c9440");
          R(x, y, 28, 48, 8, 8, "#c93a2e");
        }
        break;
      }
      case "counter":
        R(x, y, 4, 4, 18, 12, "#e6d3a8");
        R(x, y, 4, 4, 18, 5, pal.accent);
        R(x, y, 8, 0, 18, 5, "#f0e0ba");
        R(x, y, 42, 0, 18, 16, "#3a3a3a");
        R(x, y, 46, 4, 10, 5, "#9ad1ff");
        R(x, y, 46, 11, 10, 4, "#e8a81c");
        R(x, y, 0, 16, 64, 8, "#f0e0ba");
        R(x, y, 0, 24, 64, 4, "#c9a86a");
        R(x, y, 0, 28, 64, 34, "#7a4a26");
        for (let i = 0;i < 4; i++)
          R(x, y, 4 + i * 16, 32, 12, 24, "#65401f");
        R(x, y, 0, 60, 64, 4, "#4a2c14");
        break;
      case "drinks": {
        R(x, y, 8, 0, 48, 64, "#b03024");
        R(x, y, 8, 0, 48, 8, "#d64533");
        R(x, y, 14, 12, 26, 32, "#1e2e3a");
        const cans = ["#e84a6f", "#3f9ed4", "#f2c531", "#4c9440", "#e86a1e", "#9e5ac9"];
        cans.forEach((col, i) => R(x, y, 16 + i % 3 * 8, 15 + Math.floor(i / 3) * 15, 6, 12, col));
        R(x, y, 44, 12, 8, 8, "#ffd968");
        R(x, y, 44, 24, 8, 4, "#3a3a3a");
        R(x, y, 44, 32, 8, 4, "#3a3a3a");
        R(x, y, 14, 48, 34, 12, "#2a2a2a");
        R(x, y, 22, 52, 18, 5, "#555555");
        break;
      }
      case "plant":
        R(x, y, 20, 44, 24, 5, "#a5502e");
        R(x, y, 23, 49, 18, 12, "#c96a3a");
        R(x, y, 23, 59, 18, 4, "#8e4426");
        R(x, y, 29, 32, 6, 13, "#2e5a2a");
        [[14, 16, 16], [33, 12, 17], [23, 24, 20], [10, 28, 13], [41, 28, 13], [23, 4, 17]].forEach(([dx, dy, sz], i) => R(x, y, dx, dy, sz, sz - 4, ["#3f7d3a", "#4c9440", "#2e5a2a", "#5aa84e"][i % 4]));
        R(x, y, 20, 12, 5, 5, "#e84a6f");
        R(x, y, 40, 20, 5, 5, "#ffd968");
        break;
      case "palm":
        R(x, y, 22, 52, 20, 10, "#8e4426");
        for (let i = 0;i < 5; i++)
          R(x, y, 29 - i * 2, 44 - i * 9, 7, 10, "#8a6238");
        [[2, 2], [18, -4], [36, -2], [48, 8], [8, 14], [42, 18]].forEach(([dx, dy]) => {
          R(x, y, dx, dy + 8, 20, 6, "#3f7d3a");
          R(x, y, dx + 4, dy + 14, 14, 5, "#4c9440");
        });
        R(x, y, 24, 12, 7, 7, "#6e452a");
        R(x, y, 34, 14, 7, 7, "#6e452a");
        break;
      case "lamp":
        R(x, y, 22, 56, 20, 7, "#3a3a3a");
        R(x, y, 29, 24, 6, 33, "#54301f");
        R(x, y, 20, 6, 24, 5, pal.accent);
        R(x, y, 15, 11, 34, 9, "#d64533");
        R(x, y, 15, 20, 34, 4, "#9c2a20");
        R(x, y, 28, 24, 8, 5, "#ffd968");
        break;
      case "neon": {
        const flick = Math.sin(time * 13 + x) > -0.85;
        R(x, y, 4, 14, 56, 30, "#1a1226");
        const nc = flick ? "#ff5aa8" : "#7a2a4e";
        R(x, y, 9, 19, 46, 4, nc);
        R(x, y, 9, 35, 46, 4, nc);
        R(x, y, 9, 19, 4, 20, nc);
        R(x, y, 51, 19, 4, 20, nc);
        c.fillStyle = flick ? "#9ad1ff" : "#3a5a72";
        c.font = `${Math.max(14, 18 * u * 2)}px "VT323", monospace`;
        c.textAlign = "center";
        c.fillText("OPEN", px(x, 32), py(y, 34));
        break;
      }
      case "poster":
        R(x, y, 8, 4, 48, 56, "#54301f");
        R(x, y, 12, 8, 40, 48, "#f7ead0");
        if ((x + o.floor) % 2 === 0) {
          drawDish(px(x, 32), py(y, 28), 17, null);
          R(x, y, 20, 48, 24, 4, pal.accent);
        } else {
          R(x, y, 16, 12, 11, 32, "#3f7d3a");
          R(x, y, 27, 12, 10, 32, "#ffffff");
          R(x, y, 37, 12, 11, 32, "#c93a2e");
          R(x, y, 20, 48, 24, 4, "#3f7d3a");
        }
        break;
      case "clock": {
        R(x, y, 14, 8, 36, 36, "#54301f");
        R(x, y, 18, 12, 28, 28, "#ffffff");
        R(x, y, 30, 14, 4, 4, "#2b1708");
        R(x, y, 30, 34, 4, 4, "#2b1708");
        R(x, y, 20, 24, 4, 4, "#2b1708");
        R(x, y, 40, 24, 4, 4, "#2b1708");
        const ang = time * 0.5;
        for (let i = 0;i <= 3; i++)
          R(x, y, 30 + Math.round(Math.cos(ang) * i * 3), 24 + Math.round(Math.sin(ang) * i * 3), 4, 4, "#2b1708");
        R(x, y, 33, 21, 4, 4, "#c93a2e");
        R(x, y, 36, 18, 4, 4, "#c93a2e");
        R(x, y, 30, 24, 4, 4, "#e8a81c");
        break;
      }
      case "lights":
        for (let i = 0;i < 6; i++) {
          const sag = Math.sin(i / 5 * Math.PI) * 10;
          R(x, y, 4 + i * 11, 16 + sag, 3, 8, "#3a3a3a");
          R(x, y, 2 + i * 11, 24 + sag, 7, 7, ["#ffd968", "#e84a6f", "#4c9440", "#9ad1ff"][i % 4]);
        }
        break;
      case "bookshelf": {
        R(x, y, 6, 2, 52, 60, "#6e4c28");
        const cols = ["#c93a2e", "#2e6f8e", "#3f7d3a", "#e8a81c", "#7a4a9e", "#d46a9e"];
        for (let shelf = 0;shelf < 3; shelf++) {
          R(x, y, 10, 20 + shelf * 19, 44, 4, "#54301f");
          for (let i = 0;i < 6; i++)
            R(x, y, 11 + i * 7, 6 + shelf * 19 + i % 3, 6, 14 - i % 3, cols[(i + shelf) % 6]);
        }
        break;
      }
      case "aquarium": {
        R(x, y, 2, 12, 60, 38, "#1e4a66");
        R(x, y, 2, 12, 60, 6, "#3a3a3a");
        R(x, y, 6, 20, 52, 26, "#2a7aa8");
        for (let i = 0;i < 3; i++) {
          const fx2 = 12 + (time * 14 + i * 22 + x * 7) % 38;
          const fy2 = 26 + i * 7 + Math.sin(time * 3 + i) * 2;
          R(x, y, fx2, fy2, 11, 6, ["#f2a81c", "#e84a6f", "#ffd968"][i]);
          R(x, y, fx2 - 4, fy2 + 1, 5, 4, ["#f2a81c", "#e84a6f", "#ffd968"][i]);
          R(x, y, fx2 + 8, fy2 + 2, 2, 2, "#120a06");
        }
        R(x, y, 8, 42, 8, 6, "#4c9440");
        R(x, y, 46, 40, 10, 8, "#e86a9e");
        R(x, y, 8, 50, 48, 12, "#54301f");
        break;
      }
      case "jukebox": {
        R(x, y, 12, 14, 40, 48, "#8e2a20");
        R(x, y, 16, 6, 32, 14, "#c93a2e");
        const glow = ["#ffd968", "#e84a6f", "#9ad1ff"][Math.floor(time * 2 + x) % 3];
        R(x, y, 18, 10, 28, 8, glow);
        R(x, y, 20, 24, 24, 20, "#2a1a10");
        R(x, y, 26, 28, 12, 12, "#3a3a3a");
        R(x, y, 30, 32, 4, 4, "#e8a81c");
        for (let i = 0;i < 4; i++)
          R(x, y, 18 + i * 8, 48, 6, 5, ["#ffd968", "#4cc450", "#9ad1ff", "#e84a6f"][i]);
        R(x, y, 16, 56, 32, 6, "#54301f");
        break;
      }
      case "arcade": {
        R(x, y, 12, 2, 40, 60, "#2a2a4a");
        R(x, y, 12, 2, 40, 10, "#e84a6f");
        R(x, y, 17, 16, 30, 24, "#120a2a");
        const blink = Math.floor(time * 3 + x) % 2 === 0;
        R(x, y, 21, 21, 8, 8, blink ? "#4cc450" : "#2a7a2e");
        R(x, y, 35, 27, 8, 8, blink ? "#ffd968" : "#b88a1c");
        R(x, y, 20, 44, 10, 4, "#c9c9c9");
        R(x, y, 23, 38, 4, 7, "#3a3a3a");
        R(x, y, 22, 35, 6, 6, "#e83a2a");
        R(x, y, 38, 44, 6, 6, "#ffd968");
        R(x, y, 46, 44, 6, 6, "#9ad1ff");
        break;
      }
      case "fountain": {
        R(x, y, 4, 38, 56, 20, "#8a9aa8");
        R(x, y, 8, 34, 48, 10, "#5aa8cc");
        R(x, y, 28, 14, 8, 26, "#a8b8c4");
        R(x, y, 20, 8, 24, 8, "#8a9aa8");
        for (let i = 0;i < 5; i++) {
          const drop = (time * 30 + i * 9) % 24;
          R(x, y, 14 + i * 9, 12 + drop, 3, 6, "#9ad1ff");
        }
        R(x, y, 30, 2, 4, 8, "#cfeeff");
        break;
      }
      case "statue":
        R(x, y, 16, 50, 32, 12, "#8a857c");
        R(x, y, 20, 44, 24, 7, "#a8a29a");
        R(x, y, 26, 22, 12, 23, "#c9c2b4");
        R(x, y, 24, 12, 16, 12, "#d8d2c4");
        R(x, y, 14, 16, 12, 6, "#c9c2b4");
        R(x, y, 38, 10, 6, 16, "#c9c2b4");
        drawDish(px(x, 42), py(y, 8), 9, null);
        R(x, y, 27, 16, 3, 3, "#8a857c");
        R(x, y, 34, 16, 3, 3, "#8a857c");
        break;
      case "umbrella":
        R(x, y, 30, 24, 5, 34, "#54301f");
        R(x, y, 22, 56, 20, 6, "#3a3a3a");
        for (let i = 0;i < 6; i++)
          R(x, y, 2 + i * 10, 14 - Math.sin(i / 5 * Math.PI) * 10, 11, 12, i % 2 ? "#f7ead0" : pal.accent);
        R(x, y, 30, 0, 5, 8, "#e8a81c");
        break;
      case "piano": {
        R(x, y, 2, 18, 60, 26, "#1a120a");
        R(x, y, 2, 12, 44, 10, "#2a1c10");
        R(x, y, 6, 34, 52, 9, "#ffffff");
        for (let i = 0;i < 9; i++)
          R(x, y, 9 + i * 6, 34, 3, 6, "#120a06");
        R(x, y, 8, 44, 6, 16, "#1a120a");
        R(x, y, 50, 44, 6, 16, "#1a120a");
        R(x, y, 24, 2, 16, 11, "#f7ead0");
        R(x, y, 27, 5, 10, 2, "#8a6238");
        R(x, y, 27, 9, 10, 2, "#8a6238");
        break;
      }
      case "workbench":
        R(x, y, 2, 26, 60, 10, "#8a6238");
        R(x, y, 6, 36, 8, 24, "#65401f");
        R(x, y, 50, 36, 8, 24, "#65401f");
        R(x, y, 8, 12, 20, 14, "#b03024");
        R(x, y, 12, 16, 12, 4, "#7e1e14");
        R(x, y, 36, 18, 18, 6, "#c9c9c9");
        R(x, y, 48, 12, 6, 10, "#8a8a8a");
        R(x, y, 30, 8, 5, 16, "#e8a81c");
        break;
      case "bike": {
        const wheel = (cx) => {
          const pts = [[-4, -13], [4, -13], [10, -9], [13, -3], [13, 4], [9, 10], [3, 13], [-5, 13], [-11, 8], [-13, 1], [-12, -7], [-9, -11]];
          pts.forEach(([dx, dy]) => R(x, y, cx + dx, 46 + dy, 5, 5, "#2b1708"));
          R(x, y, cx - 2, 44, 5, 5, "#8a8a8a");
          R(x, y, cx - 10, 45, 21, 3, "#6b6259");
          R(x, y, cx - 1, 35, 3, 21, "#6b6259");
        };
        wheel(16);
        wheel(50);
        const frame = [[16, 44], [21, 38], [26, 32], [31, 28], [37, 35], [43, 41], [48, 45], [38, 45], [28, 45], [20, 45], [33, 29], [40, 27], [45, 26], [47, 34], [49, 42]];
        frame.forEach(([dx, dy]) => R(x, y, dx, dy, 5, 5, "#c93a2e"));
        R(x, y, 24, 22, 14, 5, "#3a2415");
        R(x, y, 42, 20, 12, 4, "#3a3a3a");
        break;
      }
      case "boxes":
        R(x, y, 6, 30, 30, 30, "#a87a46");
        R(x, y, 6, 30, 30, 6, "#c49a5e");
        R(x, y, 19, 30, 4, 30, "#8a6238");
        R(x, y, 32, 40, 26, 22, "#96602f");
        R(x, y, 32, 40, 26, 5, "#b8844a");
        R(x, y, 14, 8, 26, 24, "#b8844a");
        R(x, y, 25, 8, 4, 24, "#8a6238");
        R(x, y, 17, 14, 8, 6, "#f7ead0");
        break;
      case "sign": {
        R(x, y, 8, 34, 7, 28, "#54301f");
        R(x, y, 49, 34, 7, 28, "#54301f");
        R(x, y, 4, 58, 15, 5, "#3a2415");
        R(x, y, 45, 58, 15, 5, "#3a2415");
        const variant = SIGN_VARIANTS.find((v) => v.id === o.sign);
        const design = g.signDesigns.find((d) => d.id === o.sign);
        R(x, y, 2, 4, 60, 36, "#2b1708");
        if (design) {
          R(x, y, 5, 7, 54, 30, "#f7ead0");
          design.pixels.forEach((row, j) => {
            for (let i = 0;i < row.length; i++) {
              const col = PIX_PALETTE[row[i]];
              if (col)
                R(x, y, 6 + i * 1.625, 8 + j * 1.75, 1.8, 1.9, col);
            }
          });
        } else {
          const bg = variant?.bg ?? "#f7ead0";
          const fg = variant?.fg ?? "#2b1708";
          R(x, y, 5, 7, 54, 30, bg);
          R(x, y, 5, 7, 54, 4, "rgba(255,255,255,0.35)");
          if (o.sign === "vip") {
            R(x, y, 26, 9, 12, 7, "#ffd968");
            R(x, y, 28, 6, 3, 5, "#ffd968");
            R(x, y, 33, 6, 3, 5, "#ffd968");
          }
          if (o.sign === "wc") {
            R(x, y, 16, 10, 7, 7, fg);
            R(x, y, 16, 18, 7, 14, fg);
            R(x, y, 41, 10, 7, 7, fg);
            R(x, y, 39, 18, 11, 8, fg);
            R(x, y, 41, 26, 3, 7, fg);
            R(x, y, 46, 26, 3, 7, fg);
          }
          const lines = variant?.lines ?? ["SCHILD"];
          c.fillStyle = fg;
          c.font = `${Math.max(11, (lines.some((l) => l.length > 6) ? 15 : 19) * u)}px "VT323", monospace`;
          c.textAlign = "center";
          c.textBaseline = "middle";
          lines.forEach((line, i) => {
            c.fillText(line, px(x, 32), py(y, lines.length === 1 ? 23 : 16 + i * 14));
          });
          c.textBaseline = "alphabetic";
        }
        break;
      }
      default:
        break;
    }
  };
  const drawPerson = (ex, ey, opts) => {
    const look = LOOKS[opts.look % LOOKS.length];
    const frame = opts.moving && !opts.seated ? Math.floor(opts.phase / Math.PI) % 2 === 0 ? 1 : 2 : 0;
    const rows = personRows(look.style, opts.role, frame, opts.seated);
    const pal2 = {
      K: "#2b1708",
      S: look.skin,
      s: look.skinShade,
      H: look.hair,
      h: look.hairDark,
      E: "#2b1708",
      M: "#a5503a",
      C: "#e88a7a",
      T: opts.kind === "rich" ? "#1a1a2e" : opts.kind === "vielfrass" ? "#e86a1e" : opts.role === "guest" ? look.shirt : opts.role === "manager" || opts.role === "security" ? "#2e4057" : "#f7ead0",
      t: look.shirtDark,
      P: opts.kind === "rich" ? "#1a1a2e" : opts.role === "guest" ? look.pants : "#3a3a3a",
      O: "#3a2415",
      W: "#f7ead0",
      A: "#2a2a2a",
      R: "#c93a2e",
      Y: "#ffd968",
      B: opts.role === "security" ? "#16233c" : look.shirt,
      N: opts.role === "security" ? "#1e2e4a" : "#2e4057"
    };
    const ps = (opts.kind === "vielfrass" ? 4.1 : 3) * u;
    const cx = px(ex, 32);
    const feet = py(ey, 62);
    const left = cx - 10 * ps;
    const top = feet - rows.length * ps;
    c.fillStyle = "rgba(43,23,8,0.35)";
    for (let i = -6;i <= 5; i += 2)
      c.fillRect(cx + i * ps, feet - 1 * u, ps, 2 * u);
    for (let i = -5;i <= 4; i += 2)
      c.fillRect(cx + i * ps, feet + 1 * u, ps, 2 * u);
    if (opts.seated) {
      c.fillStyle = "#7a4a26";
      c.fillRect(left, top + 8 * ps, ps, 7 * ps);
      c.fillRect(left + 19 * ps, top + 8 * ps, ps, 7 * ps);
      c.fillStyle = "#96602f";
      c.fillRect(left, top + 8 * ps, 20 * ps, ps);
    }
    rows.forEach((row, j) => {
      for (let i = 0;i < row.length; i++) {
        const col = pal2[row[i]];
        if (!col)
          continue;
        c.fillStyle = col;
        c.fillRect(left + i * ps, top + j * ps, Math.ceil(ps), Math.ceil(ps));
      }
    });
    if (opts.role === "security" || opts.kind === "rich") {
      c.fillStyle = "#120a06";
      c.fillRect(left + 5 * ps, top + 5 * ps, 10 * ps, 1.6 * ps);
      c.fillStyle = "#3a5a72";
      c.fillRect(left + 6 * ps, top + 5.3 * ps, 2 * ps, ps * 0.7);
    }
    if (opts.kind === "vielfrass") {
      c.fillStyle = "#f7ead0";
      c.fillRect(left + 6 * ps, top + 9 * ps, 8 * ps, 5 * ps);
      c.fillStyle = "#c93a2e";
      c.fillRect(left + 8 * ps, top + 10.5 * ps, 4 * ps, 2 * ps);
    }
    if (opts.kind === "rich") {
      c.fillStyle = "#ffd968";
      for (let i = 0;i < 5; i++) {
        const gx = left + (i * 5 + Math.floor(time * 3)) % 20 * ps;
        const gy = top + (i * 4 + Math.floor(time * 2)) % 16 * ps;
        c.fillRect(gx, gy, ps, ps);
        c.fillRect(gx - ps * 0.7, gy + ps * 0.3, ps * 2.4, ps * 0.4);
      }
    }
    if (opts.carrying) {
      const trayX = left + 15 * ps;
      const trayY = top + 12 * ps;
      c.fillStyle = "#2b1708";
      c.fillRect(trayX, trayY, 8 * ps, ps);
      c.fillStyle = "#c9c9c9";
      c.fillRect(trayX + ps * 0.5, trayY, 7 * ps, ps * 0.6);
      drawDish(trayX + 4 * ps, trayY - 2 * ps, 12, opts.carrying);
    }
  };
  if (floor === 0 && (b.office || b.storage > 0)) {
    const drawRoom = (rx, floorCol, floorCol2) => {
      for (let yy = 1;yy <= 4; yy++)
        for (let xx = rx;xx <= rx + 3; xx++) {
          R(xx, yy, 0, 0, 64, 64, (xx + yy) % 2 ? floorCol : floorCol2);
          R(xx, yy, 0, 0, 64, 3, "rgba(90,60,30,0.3)");
          if (yy === 1)
            R(xx, yy, 0, 0, 64, 14, pal.wall);
          if (yy === 4)
            R(xx, yy, 0, 50, 64, 14, pal.wall);
          if (xx === rx)
            R(xx, yy, 0, 0, 12, 64, pal.wall);
          if (xx === rx + 3)
            R(xx, yy, 52, 0, 12, 64, pal.wall);
        }
    };
    const roomLabel = (rx, text) => {
      c.fillStyle = "#2b1708";
      c.fillRect(px(rx, 20), py(0, 38), 216 * u, 24 * u);
      c.fillStyle = "#ffd968";
      c.font = `${Math.max(13, 19 * u)}px "VT323", monospace`;
      c.textAlign = "center";
      c.fillText(text, px(rx + 2, 0), py(0, 56));
    };
    if (b.office) {
      drawRoom(-4, "#d8c8a4", "#cbb488");
      R(-3, 2, 6, 30, 116, 26, "#7a4a26");
      R(-3, 2, 6, 30, 116, 7, "#96602f");
      R(-3, 2, 34, 2, 44, 30, "#2a2a2a");
      R(-3, 2, 38, 6, 36, 22, "#9ad1ff");
      R(-3, 2, 42, 10, 20, 4, "#ffffff");
      R(-3, 2, 42, 17, 14, 4, "#2e6f8e");
      R(-2, 2, 16, 40, 30, 6, "#e6e0d0");
      R(-4, 1, 16, 16, 34, 46, "#8a857c");
      for (let i = 0;i < 3; i++) {
        R(-4, 1, 20, 22 + i * 14, 26, 9, "#6b6259");
        R(-4, 1, 29, 25 + i * 14, 8, 3, "#d8d2c4");
      }
      R(-1, 4, 34, 30, 20, 16, "#a5502e");
      R(-1, 4, 28, 8, 32, 24, "#3f7d3a");
      R(-1, 4, 36, 2, 16, 12, "#4c9440");
      R(-4, 3, 22, 34, 26, 20, "#f7ead0");
      R(-4, 3, 26, 39, 18, 3, "#8a6238");
      R(-4, 3, 26, 45, 14, 3, "#8a6238");
      roomLabel(-4, "BÜRO");
      if (b.staff.manager > 0) {
        drawPerson(-2, 2.35, {
          look: 4,
          phase: time * 2,
          moving: false,
          seated: true,
          role: "manager",
          carrying: null
        });
        if (Math.sin(time * 2.4) > 0.4)
          R(-2, 2, 44, 34, 16, 12, "#ffffff");
      }
    }
    if (b.storage > 0) {
      const rx = s.cols;
      drawRoom(rx, "#b8b0a0", "#a8a092");
      for (let i = 0;i < 4; i++) {
        R(rx + i, 1, 4, 18, 56, 8, "#6e4c28");
        R(rx + i, 1, 4, 42, 56, 8, "#6e4c28");
      }
      R(rx + 3, 2, 40, 4, 10, 116, "#6e4c28");
      const cap = storageCap(b);
      for (let i = 0;i < cap; i++) {
        const shelf = Math.floor(i / 10);
        const slot = i % 10;
        const bx = rx + Math.floor(slot / 3);
        const dx = 8 + slot % 3 * 18;
        const by = shelf === 0 ? 1 : shelf === 1 ? 2 : 3;
        const dy = shelf === 0 ? slot % 2 ? 26 : 2 : 8 + (shelf - 1) * 24;
        if (i < b.supplies) {
          R(bx, by, dx, dy, 16, 15, "#c49a5e");
          R(bx, by, dx, dy, 16, 4, "#a87a46");
          R(bx, by, dx + 6, dy, 4, 15, "#8a6238");
        } else {
          R(bx, by, dx, dy + 12, 16, 3, "rgba(0,0,0,0.18)");
        }
      }
      R(rx, 4, 16, 24, 26, 30, "#b8a888");
      R(rx, 4, 22, 16, 14, 10, "#a89878");
      R(rx + 1, 4, 30, 30, 24, 26, "#c9bfa4");
      roomLabel(rx, `LAGER ${b.supplies}/${cap}`);
    }
  }
  for (const o of b.objects)
    if (o.floor === floor && itemOf(o.type).wall)
      drawObject(o);
  for (const o of b.objects)
    if (o.floor === floor && o.type === "rug")
      drawObject(o);
  const drawables = [];
  for (const o of b.objects) {
    if (o.floor !== floor || o.type === "rug" || itemOf(o.type).wall)
      continue;
    drawables.push({ y: o.y + 0.4, draw: () => drawObject(o) });
  }
  for (const cust of rt.customers) {
    if (cust.floor !== floor)
      continue;
    drawables.push({
      y: cust.y + 0.5,
      draw: () => drawPerson(cust.x, cust.y, {
        look: cust.look,
        phase: cust.phase,
        moving: cust.moving,
        seated: ["ordering", "waitingFood", "eating", "waitingPay"].includes(cust.state),
        role: "guest",
        carrying: null,
        kind: cust.kind
      })
    });
  }
  for (const st of rt.staff) {
    if (st.floor !== floor)
      continue;
    const order = st.orderId != null ? rt.orders.find((o) => o.id === st.orderId) : undefined;
    drawables.push({
      y: st.y + 0.5,
      draw: () => drawPerson(st.x, st.y, {
        look: st.look,
        phase: st.phase,
        moving: st.moving,
        seated: false,
        role: st.role,
        carrying: st.state === "deliver" && order ? order.dish : null
      })
    });
  }
  drawables.sort((a, z) => a.y - z.y).forEach((d) => d.draw());
  for (const cust of rt.customers) {
    if (cust.floor === floor && cust.state === "eating" && cust.dish && cust.tableKey) {
      const [tx, ty] = cust.tableKey.split(",").map(Number);
      drawDish(px(tx, 32), py(ty, 34), 17, cust.dish);
    }
  }
  for (const o of b.objects) {
    if (o.type !== "device" || o.floor !== floor)
      continue;
    const order = rt.orders.find((x) => x.deviceKey === key(o.x, o.y, o.floor) && (x.status === "cooking" || x.status === "ready" || x.status === "delivering"));
    if (!order)
      continue;
    const bx = px(o.x, 4), by = py(o.y, -14);
    c.fillStyle = "#120a06";
    c.fillRect(bx - 3 * u, by - 3 * u, 62 * u, 15 * u);
    c.fillStyle = "#4a2c14";
    c.fillRect(bx, by, 56 * u, 9 * u);
    c.fillStyle = order.status === "cooking" ? "#f2a81c" : "#4cc450";
    c.fillRect(bx, by, 56 * u * (order.status === "cooking" ? clamp(order.t / order.dur, 0, 1) : 1), 9 * u);
    if (order.status !== "cooking")
      drawDish(px(o.x, 32), py(o.y, -26), 13, order.dish);
  }
  for (const cust of rt.customers) {
    if (cust.floor !== floor)
      continue;
    const cx = px(cust.x, 32), topY = py(cust.y, -62);
    if (["ordering", "waitingFood", "waitingSeat", "waitingPay"].includes(cust.state)) {
      c.fillStyle = "#ffffff";
      c.fillRect(cx - 24 * u, topY - 24 * u, 48 * u, 44 * u);
      c.fillStyle = "#ddd5c2";
      c.fillRect(cx - 24 * u, topY - 24 * u, 48 * u, 5 * u);
      c.fillStyle = "#ffffff";
      c.fillRect(cx - 5 * u, topY + 20 * u, 10 * u, 9 * u);
      if (cust.kind === "vielfrass" && cust.state === "waitingSeat") {
        c.fillStyle = "#e83a2a";
        c.font = `${Math.max(22, 34 * u)}px "VT323", monospace`;
        c.textAlign = "center";
        c.fillText("!", cx, topY + 8 * u);
      } else if (cust.state === "waitingFood" && cust.dish)
        drawDish(cx, topY - 2 * u, 16, cust.dish);
      else if (cust.state === "waitingPay") {
        c.fillStyle = "#3f7d3a";
        c.font = `${Math.max(18, 26 * u * 2)}px "VT323", monospace`;
        c.textAlign = "center";
        c.fillText("€", cx, topY);
      } else {
        const n = 1 + Math.floor(time * 2 + cust.id) % 3;
        c.fillStyle = "#8a6238";
        for (let i = 0;i < n; i++)
          c.fillRect(cx - 14 * u + i * 12 * u, topY - 6 * u, 7 * u, 7 * u);
      }
    }
    if ((cust.state === "waitingFood" || cust.state === "waitingSeat") && cust.patience < cust.maxPatience * 0.55) {
      const frac = clamp(cust.patience / cust.maxPatience, 0, 1);
      c.fillStyle = "#120a06";
      c.fillRect(cx - 26 * u, topY + 30 * u, 52 * u, 11 * u);
      c.fillStyle = frac > 0.3 ? "#e8a81c" : "#e83a2a";
      c.fillRect(cx - 24 * u, topY + 32 * u, 48 * u * frac, 7 * u);
    }
  }
  for (const h of rt.hearts) {
    if (h.t < 0 || h.floor !== floor)
      continue;
    const hx = px(h.x + h.vx * h.t, 32), hy = py(h.y - h.t * 0.55, 0);
    const rows = ["XX.XX", "XXXXX", "XXXXX", ".XXX.", "..X.."];
    c.fillStyle = "#e84a6f";
    rows.forEach((row, j) => {
      for (let i = 0;i < row.length; i++)
        if (row[i] === "X")
          c.fillRect(hx + (i - 2) * 4 * u, hy + j * 4 * u, 4 * u, 4 * u);
    });
  }
  c.font = `${Math.max(16, 21 * u * 2)}px "VT323", monospace`;
  c.textAlign = "center";
  for (const f of rt.floats) {
    if (f.floor !== floor)
      continue;
    const fy = py(f.y - f.t * 0.5, 0);
    c.globalAlpha = clamp(1.6 - f.t, 0, 1);
    c.fillStyle = "#120a06";
    c.fillText(f.text, px(f.x, 33), fy + 2);
    c.fillStyle = f.color;
    c.fillText(f.text, px(f.x, 32), fy);
    c.globalAlpha = 1;
  }
  const ev = rt.event;
  if (ev) {
    if (ev.kind === "water" || ev.kind === "toilet") {
      for (let i = 0;i < 7; i++) {
        const wx = 2 + i * 37 % Math.max(3, s.cols - 4);
        const wy = 3 + i * 23 % Math.max(3, s.rows - 5);
        R(wx, wy, 8, 36, 48, 8, "rgba(58,140,200,0.55)");
        R(wx, wy, 2, 42, 60, 8, "rgba(58,140,200,0.55)");
        R(wx, wy, 14, 50, 36, 6, "rgba(58,140,200,0.45)");
        c.fillStyle = "rgba(180,225,255,0.7)";
        c.fillRect(px(wx, 18 + Math.sin(time * 3 + i) * 6), py(wy, 40), 12 * u, 3 * u);
      }
    }
    if (ev.kind === "fire" || ev.kind === "fridge") {
      for (let i = 0;i < 10; i++) {
        const t2 = (time * 0.7 + i * 0.13) % 1;
        c.fillStyle = `rgba(90,90,90,${0.5 * (1 - t2)})`;
        const sx2 = px(3, 32) + Math.round(Math.sin(time * 2 + i) * 3) * 5 * u;
        const sz2 = (10 + t2 * 26) * u;
        c.fillRect(sx2 - sz2 / 2, py(2, 10) - t2 * 90 * u, sz2, sz2 * 0.7);
        c.fillRect(sx2 - sz2 / 3, py(2, 10) - t2 * 90 * u - sz2 * 0.35, sz2 * 0.66, sz2 * 0.4);
      }
    }
    if (ev.kind === "pests") {
      c.fillStyle = "#2a2a2a";
      for (let i = 0;i < 8; i++) {
        const fx2 = px(2 + i * 29 % Math.max(3, s.cols - 4), 32 + Math.sin(time * 7 + i * 2) * 18);
        const fy2 = py(3 + i * 17 % Math.max(3, s.rows - 5), 20 + Math.cos(time * 9 + i) * 12);
        c.fillRect(fx2, fy2, 5 * u, 4 * u);
      }
    }
    if (ev.kind === "power" && Math.sin(time * 17) > 0.4) {
      c.fillStyle = "rgba(10,10,30,0.45)";
      c.fillRect(0, 0, VIEW_W, VIEW_H);
    }
    if (ev.kind === "device" && ev.deviceKey) {
      const [dx, dy, df] = ev.deviceKey.split(",").map(Number);
      if (df === floor) {
        for (let i = 0;i < 7; i++) {
          R(dx, dy, 8 + i * 7, 8 + i * 7, 7, 7, "#e83a2a");
          R(dx, dy, 49 - i * 7, 8 + i * 7, 7, 7, "#e83a2a");
        }
      }
    }
  }
  if (evening > 0) {
    c.fillStyle = `rgba(24,20,58,${(evening * 0.32).toFixed(3)})`;
    c.fillRect(0, 0, VIEW_W, VIEW_H);
    for (const o of b.objects)
      if (o.type === "lamp" && o.floor === floor) {
        for (let dy = -9;dy <= 9; dy++)
          for (let dx = -9;dx <= 9; dx++) {
            const d = Math.abs(dx) + Math.abs(dy);
            if (d > 9 || (dx + dy) % 2 !== 0)
              continue;
            c.fillStyle = `rgba(255,205,90,${(0.34 * evening * (1 - d / 11)).toFixed(3)})`;
            c.fillRect(px(o.x, 32 + dx * 13), py(o.y, 18 + dy * 13), 13 * u, 13 * u);
          }
      }
  }
  if (hover && tool.kind !== "none") {
    const { x, y } = hover;
    if (tool.kind === "build") {
      const check = canPlace(b, tool.item, x, y, floor);
      const cost = g.mode === "sandbox" ? 0 : itemOf(tool.item).cost;
      const ok = check.ok && g.money >= cost;
      c.globalAlpha = 0.75;
      drawObject({ x, y, floor, type: tool.item, sign: tool.sign });
      c.globalAlpha = 1;
      c.fillStyle = ok ? "rgba(76,196,80,0.28)" : "rgba(232,58,42,0.4)";
      c.fillRect(px(x, 0), py(y, 0), cam.scale, cam.scale);
      c.strokeStyle = ok ? "#4cc450" : "#e83a2a";
      c.lineWidth = 3;
      c.strokeRect(px(x, 0) + 1.5, py(y, 0) + 1.5, cam.scale - 3, cam.scale - 3);
    } else {
      const o = objAt(b, x, y, floor);
      c.fillStyle = o ? "rgba(232,58,42,0.35)" : "rgba(255,255,255,0.12)";
      c.fillRect(px(x, 0), py(y, 0), cam.scale, cam.scale);
      c.strokeStyle = o ? "#e83a2a" : "#f7ead0";
      c.lineWidth = 3;
      c.strokeRect(px(x, 0) + 1.5, py(y, 0) + 1.5, cam.scale - 3, cam.scale - 3);
    }
  }
}
function drawMenuScene(c, time) {
  const P = 4;
  const R = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(x * P, y * P, w * P, h * P);
  };
  const hash = (x, y) => ((x * 73 + y * 149) % 97 + 97) % 97;
  const bands = ["#141a38", "#1c2450", "#2a2a5e", "#4a2a5e", "#7a3a52", "#b85a3a"];
  bands.forEach((col, i) => {
    R(0, i * 11, 240, 11, col);
    if (i > 0) {
      for (let x = 0;x < 240; x++)
        for (let y = 0;y < 3; y++)
          if ((x + y) % 2 === 0 && hash(x, i * 7 + y) % 3 !== 0)
            R(x, i * 11 - 3 + y, 1, 1, col);
    }
  });
  for (let i = 0;i < 90; i++) {
    const sx = hash(i, 3) * 2 + i % 7, sy = hash(i, 11) % 42;
    if (Math.sin(time * 2 + i * 1.7) > -0.4)
      R(sx % 240, sy, 1, 1, i % 5 ? "#f7ead0" : "#ffd968");
  }
  const moon = [[4, 0, 6], [2, 1, 10], [1, 2, 12], [0, 4, 14], [0, 6, 13], [1, 9, 11], [3, 11, 8]];
  moon.forEach(([dx, dy, w]) => R(206 + dx, 6 + dy, w, dy === 4 || dy === 6 ? 2 : 1, "#f2e3c2"));
  R(210, 9, 2, 2, "#d8c8a4");
  R(214, 13, 3, 2, "#d8c8a4");
  R(208, 14, 2, 1, "#d8c8a4");
  const houses = [[0, 52, 30], [26, 46, 24], [188, 48, 26], [212, 54, 28]];
  houses.forEach(([hx, hy, hw], hi) => {
    R(hx, hy, hw, 84 - hy, "#241832");
    for (let i = 0;i < hw / 2; i++)
      R(hx + i, hy - Math.floor(i / 3), 1, 1, "#1a1226");
    for (let wy = hy + 6;wy < 80; wy += 9)
      for (let wx = hx + 4;wx < hx + hw - 4; wx += 8)
        if (hash(wx, wy + hi) % 3) {
          R(wx, wy, 3, 4, "#e8a81c");
          R(wx, wy, 3, 1, "#ffd968");
        }
  });
  const tree = (tx, s) => {
    R(tx + 4 * s, 96, 3 * s, 26, "#3a2415");
    R(tx + 3 * s, 104, 1, 8, "#54301f");
    const blobs = [[2, 70, 9, 10], [0, 78, 13, 12], [3, 88, 8, 8], [8, 74, 7, 9]];
    blobs.forEach(([dx, dy, w, h]) => {
      R(tx + dx * s, dy, w * s, h, "#1e4423");
      for (let i = 0;i < 26; i++) {
        const lx = tx + dx * s + hash(i, tx + dy) % (w * s), ly = dy + hash(i, dy + 5) % h;
        R(lx, ly, 1, 1, i % 4 ? "#2e5a2a" : "#4c9440");
      }
    });
  };
  tree(6, 1);
  tree(214, 1);
  const bx = 52, bw = 136, by = 58;
  R(bx, by, bw, 64, "#e8d3a8");
  for (let y = by;y < by + 64; y++)
    for (let x = bx;x < bx + bw; x++) {
      const h = hash(x, y);
      if (h % 23 === 0)
        R(x, y, 1, 1, "#d8bc88");
      if (h % 41 === 0)
        R(x, y, 2, 1, "#c9a86a");
      if (y > by + 44 && (x + y) % 9 === 0)
        R(x, y, 3, 1, "#b8844a");
    }
  R(bx, by + 46, bw, 2, "#8e4430");
  for (let i = 0;i < 12; i++) {
    R(bx - 6 + i * 2, by - 12 + i, bw + 12 - i * 4, 1, i % 2 ? "#9c3a2a" : "#b84a34");
    for (let x = bx - 6 + i * 2;x < bx + bw + 6 - i * 2; x += 6)
      R(x + i % 2 * 3, by - 12 + i, 1, 1, "#7e2a1e");
  }
  R(bx + 18, by - 22, 10, 12, "#8e4430");
  R(bx + 16, by - 24, 14, 3, "#6e3426");
  for (let i = 0;i < 6; i++) {
    const t = (time * 0.35 + i / 6) % 1;
    const sx = bx + 21 + Math.sin(time + i * 2) * 3 + t * 10, sy = by - 27 - t * 22;
    const sz = 2 + Math.floor(t * 4);
    R(Math.round(sx), Math.round(sy), sz, Math.max(1, sz - 1), t < 0.5 ? "#a8a29a" : "#6b6259");
  }
  R(bx + 28, by + 2, 80, 15, "#2b1708");
  R(bx + 30, by + 4, 76, 11, "#54301f");
  for (let x = bx + 30;x < bx + 106; x += 5)
    R(x, by + 4, 1, 1, "#6b4226");
  c.fillStyle = "#ffd968";
  c.font = '13px "Press Start 2P", monospace';
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("PIZZERIA", (bx + 68) * P, (by + 10) * P);
  R(bx + 24, by + 6, 3, 3, "#ffd968");
  R(bx + 109, by + 6, 3, 3, "#ffd968");
  [bx + 10, bx + 34, bx + 88, bx + 112].forEach((wx, i) => {
    R(wx - 1, by + 21, 16, 15, "#54301f");
    R(wx, by + 22, 14, 13, "#f2a81c");
    R(wx, by + 22, 14, 3, "#ffd968");
    R(wx + 6, by + 22, 2, 13, "#54301f");
    if (i % 2 === 0) {
      R(wx + 2, by + 29, 4, 6, "#7a3a1e");
      R(wx + 3, by + 26, 3, 3, "#7a3a1e");
    }
    R(wx - 2, by + 36, 18, 2, "#6b4226");
    for (let f = 0;f < 5; f++)
      R(wx + f * 3, by + 34, 2, 2, f % 2 ? "#e84a6f" : "#c93a2e");
  });
  for (let i = 0;i < 17; i++) {
    R(bx + 6 + i * 8, by + 42, 8, 5, i % 2 ? "#f7ead0" : "#c93a2e");
    R(bx + 6 + i * 8, by + 47, 8, 2, i % 2 ? "#d8c8a4" : "#9c2a20");
  }
  [bx + 10, bx + 92].forEach((wx) => {
    R(wx - 1, by + 50, 36, 14, "#54301f");
    R(wx, by + 51, 34, 12, "#f2c531");
    R(wx, by + 51, 34, 3, "#ffe08a");
    R(wx + 4, by + 57, 8, 6, "#8a5a2e");
    R(wx + 22, by + 57, 8, 6, "#8a5a2e");
    R(wx + 6, by + 53, 3, 4, "#5a3a1e");
    R(wx + 24, by + 53, 3, 4, "#5a3a1e");
    for (let i = 0;i < 6; i++)
      R(wx + 2 + i * 6, by + 52, 1, 2, "#fff3c9");
  });
  R(bx + 58, by + 49, 20, 15, "#2b1708");
  R(bx + 60, by + 50, 7, 14, "#7ab8cc");
  R(bx + 69, by + 50, 7, 14, "#7ab8cc");
  R(bx + 61, by + 52, 2, 5, "#cfeeff");
  R(bx + 66, by + 57, 2, 2, "#e8a81c");
  R(bx + 68, by + 57, 2, 2, "#e8a81c");
  for (let x = bx + 2;x < bx + bw - 2; x += 4) {
    const sag = Math.round(Math.sin((x - bx) / bw * Math.PI * 4) * 2);
    R(x, by + 40 + sag, 1, 1, "#2b1708");
    R(x, by + 41 + sag, 2, 2, ["#ffd968", "#e84a6f", "#4c9440", "#9ad1ff"][x / 4 % 4 | 0]);
  }
  R(0, 122, 240, 10, "#8a857c");
  for (let x = 0;x < 240; x += 12)
    R(x, 122, 1, 10, "#6b6259");
  for (let i = 0;i < 140; i++)
    R(hash(i, 21) % 240, 123 + hash(i, 31) % 8, 1, 1, i % 3 ? "#9a958c" : "#6b6259");
  R(0, 132, 240, 28, "#33302e");
  for (let y = 134;y < 160; y += 5)
    for (let x = y % 10;x < 240; x += 11)
      R(x, y, 6, 1, "#45413e");
  for (let x = 4;x < 240; x += 24)
    R(x, 145, 12, 2, "#d8c8a4");
  [30, 202].forEach((lx) => {
    for (let dy = 0;dy < 26; dy++)
      for (let dx = -dy;dx <= dy; dx++)
        if ((dx + dy) % 2 === 0)
          R(lx + dx, 96 + dy, 1, 1, "rgba(255,205,90,0.20)");
    R(lx, 96, 2, 28, "#241207");
    R(lx - 2, 90, 6, 7, "#241207");
    R(lx - 1, 91, 4, 5, "#ffd968");
    R(lx - 3, 88, 8, 2, "#241207");
  });
  R(bx - 14, 112, 10, 10, "#a87a46");
  R(bx - 14, 112, 10, 2, "#c49a5e");
  R(bx - 10, 112, 2, 10, "#8a6238");
  R(bx - 11, 104, 8, 8, "#96602f");
  R(bx - 8, 104, 2, 8, "#7a4a26");
  R(bx + bw + 4, 114, 8, 8, "#a5502e");
  [[0, 106], [3, 102], [6, 106], [2, 109], [5, 109]].forEach(([dx, dy]) => R(bx + bw + 4 + dx, dy, 3, 4, "#2e5a2a"));
  const menuPerson = (mx, my, pal, longHair) => {
    const map = [
      "..KKKK..",
      longHair ? ".KHHHHK." : ".KHHHHK.",
      longHair ? ".HSESSH." : ".KSESSK.",
      longHair ? ".HSMMSH." : ".KSMMSK.",
      "..KSSK..",
      ".KTTTTK.",
      "KTKTTKTK",
      "KSKTTKSK",
      "..KTTK..",
      ".KPPPPK.",
      ".KPK.KP.",
      "KOO..OOK"
    ];
    map.forEach((row, j) => {
      for (let i = 0;i < row.length; i++) {
        const col = pal[row[i]];
        if (col)
          R(mx + i, my + j, 1, 1, col);
      }
    });
  };
  menuPerson(92, 110, { K: "#2b1708", H: "#3a2415", S: "#f2c094", E: "#2b1708", M: "#a5503a", T: "#c93a2e", P: "#2e4057", O: "#3a2415" }, false);
  menuPerson(140, 110, { K: "#2b1708", H: "#14100c", S: "#8a5a3b", E: "#2b1708", M: "#7e3a2a", T: "#2a8a7a", P: "#6b2d4a", O: "#241207" }, true);
  const tail = Math.sin(time * 3) > 0 ? 0 : 1;
  R(168, 118, 7, 4, "#2a2a2a");
  R(174, 115, 4, 4, "#2a2a2a");
  R(174, 113, 1, 2, "#2a2a2a");
  R(177, 113, 1, 2, "#2a2a2a");
  R(176, 117, 1, 1, "#ffd968");
  R(166, 116 - tail, 2, 3, "#2a2a2a");
}
var QUESTS = [
  { id: "earn500", label: "Verdiene insgesamt 500 €", reward: 100, value: (g) => g.totalEarned, target: 500, format: (g) => `${fmt(Math.min(g.totalEarned, 500))} / 500 €` },
  { id: "serve25", label: "Serviere 25 Gerichte", reward: 120, value: (g) => g.served, target: 25, format: (g) => `${Math.min(g.served, 25)} / 25` },
  { id: "branch2", label: "Besitze 2 Filialen", reward: 250, value: (g) => g.branches.length, target: 2, format: (g) => `${g.branches.length} / 2 Filialen` },
  { id: "types2", label: "Besitze 2 Restaurant-Typen", reward: 300, value: (g) => new Set(g.branches.map((b) => b.type)).size, target: 2, format: (g) => `${new Set(g.branches.map((b) => b.type)).size} / 2 Typen` },
  { id: "big", label: "Eine Filiale als Großes Restaurant ausbauen", reward: 500, value: (g) => Math.max(...g.branches.map((b) => b.size)), target: 3, format: (g) => SIZES[Math.max(...g.branches.map((b) => b.size))].name },
  { id: "earn5000", label: "Verdiene insgesamt 5.000 €", reward: 600, value: (g) => g.totalEarned, target: 5000, format: (g) => `${fmt(Math.min(g.totalEarned, 5000))} / 5.000 €` },
  { id: "mall", label: "Baue ein Einkaufszentrum (3 Etagen)", reward: 1500, value: (g) => Math.max(...g.branches.map((b) => b.size)), target: 4, format: (g) => SIZES[Math.max(...g.branches.map((b) => b.size))].name },
  { id: "empire", label: "Besitze 4 Filialen", reward: 1000, value: (g) => g.branches.length, target: 4, format: (g) => `${g.branches.length} / 4 Filialen` }
];
var TUTORIAL = [
  { title: "Willkommen in deiner Garage!", text: "Hier startet dein Pizza-Imperium: ein alter Ofen, ein Tisch, Kartons und dein Fahrrad. Ziel: irgendwann ein Einkaufszentrum mit 3 Etagen!" },
  { title: "Tisch platzieren", text: "Wähle unten im Bau-Shop „Tisch + Stühle“ und klicke auf ein freies Feld. Mehr Tische = mehr Gäste gleichzeitig." },
  { title: "Ofen platzieren", text: "Ein zweiter Pizzaofen hilft gegen Wartezeiten. Platziere ihn am besten neben den ersten Ofen." },
  { title: "Pizzeria öffnen", text: "Alles bereit? Öffne deine Garage für Gäste – mit dem Öffnen-Button über dem Spielfeld." },
  { title: "Erster Gast wird bedient", text: "Ohne Personal machst du alles selbst: langsam! Gast setzt sich, bestellt, du backst und kassierst. Warte, bis das erste Gericht serviert ist." },
  { title: "Personal anstellen", text: "Öffne den Reiter „Personal“ und stelle einen Koch oder Kellner ein. Achtung: Jeder kostet Lohn pro Tag!" },
  { title: "Deko kaufen", text: "Pflanzen, Lampen und Poster erhöhen die Attraktivität: mehr Geduld, mehr Trinkgeld, bessere Sterne. Kaufe ein Deko-Stück." },
  { title: "Dein großes Ziel", text: "Verdiene Geld, baue die Garage zur Filiale aus, kaufe im Reiter „Filialen“ neue Standorte, stelle Manager ein und schalte Café, Eisdiele, Burger-Laden und Sushi-Bar frei. Viel Erfolg!" }
];
var SKIN_TONES = ["#f7d7b0", "#f2c094", "#d9a066", "#c98a5e", "#8a5a3b", "#6e452a"];
var SKIN_SHADES = ["#e0b184", "#d99a68", "#b87e42", "#a86e42", "#6e452a", "#54301f"];
var HAIR_COLORS = ["#3a2415", "#14100c", "#c98a2d", "#a52a21", "#7a7a7a", "#e84a6f", "#2e6f8e", "#4c9440"];
var SHIRT_COLORS = ["#c93a2e", "#2e6f8e", "#3f7d3a", "#e8a81c", "#7a4a9e", "#e84a6f", "#2a8a7a", "#e6e0d0"];
var HAIR_STYLE_LABELS = [
  { id: "short", label: "Kurz" },
  { id: "long", label: "Lang" },
  { id: "ponytail", label: "Zopf" },
  { id: "cap", label: "Kappe" },
  { id: "beard", label: "Bart" },
  { id: "bald", label: "Glatze" }
];
var avatarColor = (a) => SHIRT_COLORS[clamp(a.shirt, 0, SHIRT_COLORS.length - 1)];
function AvatarCanvas({ avatar, px = 3 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx)
      return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const skin = SKIN_TONES[clamp(avatar.skin, 0, SKIN_TONES.length - 1)];
    const pal = {
      K: "#2b1708",
      S: skin,
      s: SKIN_SHADES[clamp(avatar.skin, 0, SKIN_SHADES.length - 1)],
      H: HAIR_COLORS[clamp(avatar.hair, 0, HAIR_COLORS.length - 1)],
      h: "#241207",
      E: "#2b1708",
      M: "#a5503a",
      C: "#e88a7a",
      T: avatarColor(avatar),
      t: "rgba(0,0,0,0.35)",
      P: "#2e4057",
      O: "#3a2415",
      W: "#f7ead0",
      A: "#2a2a2a",
      R: "#c93a2e",
      Y: "#ffd968",
      B: avatarColor(avatar),
      N: "#2e4057"
    };
    personRows(avatar.hairStyle, "guest", 0, false).forEach((row, j) => {
      for (let i = 0;i < row.length; i++) {
        const col = pal[row[i]];
        if (!col)
          continue;
        ctx.fillStyle = col;
        ctx.fillRect(i * px, j * px, px, px);
      }
    });
  }, [avatar, px]);
  return /* @__PURE__ */ jsx("canvas", {
    ref,
    width: 20 * px,
    height: 19 * px,
    "aria-hidden": true,
    className: "pix-icon shrink-0",
    style: { width: 20 * px, height: 19 * px }
  });
}
var MAP_SPOTS = [
  [0, 0],
  [520, -340],
  [-480, 380],
  [640, 420],
  [-640, -420],
  [160, 720],
  [-220, -760],
  [980, -60],
  [-1020, 60],
  [420, 1080],
  [-560, -1120],
  [1120, 760]
];
var branchMapPos = (scene, id) => {
  const i = Math.max(0, scene.all.findIndex((x) => x.id === id));
  const spot = MAP_SPOTS[i % MAP_SPOTS.length];
  const ring = Math.floor(i / MAP_SPOTS.length);
  return { x: spot[0] + ring * 260, y: spot[1] + ring * 200 };
};
var easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function drawGtaTravel(c, W, H, p, scene, time) {
  const from = branchMapPos(scene, scene.from.id);
  const to = branchMapPos(scene, scene.to.id);
  let { x: cx, y: cy } = from, scale = 3.4;
  const MAP_SCALE = 0.52;
  if (p < 0.34) {
    const t = easeInOut(p / 0.34);
    scale = 3.4 * Math.pow(MAP_SCALE / 3.4, t);
  } else if (p < 0.68) {
    const t = easeInOut((p - 0.34) / 0.34);
    const mx = (from.x + to.x) / 2 - (to.y - from.y) * 0.18;
    const my = (from.y + to.y) / 2 + (to.x - from.x) * 0.18;
    cx = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * mx + t * t * to.x;
    cy = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * my + t * t * to.y;
    scale = MAP_SCALE * (1 - Math.sin(t * Math.PI) * 0.12);
  } else {
    const t = easeInOut((p - 0.68) / 0.32);
    cx = to.x;
    cy = to.y;
    scale = MAP_SCALE * Math.pow(3.4 / MAP_SCALE, t);
  }
  const sx = (wx) => W / 2 + (wx - cx) * scale;
  const sy = (wy) => H / 2 + (wy - cy) * scale;
  const R = (wx, wy, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(Math.round(sx(wx)), Math.round(sy(wy)), Math.ceil(w * scale), Math.ceil(h * scale));
  };
  const hash = (x, y) => ((x * 73 + y * 149) % 97 + 97) % 97;
  c.fillStyle = "#2e2a28";
  c.fillRect(0, 0, W, H);
  const BLOCK = 150, ROAD = 34;
  const x0 = Math.floor((cx - W / 2 / scale) / BLOCK) - 1;
  const x1 = Math.ceil((cx + W / 2 / scale) / BLOCK) + 1;
  const y0 = Math.floor((cy - H / 2 / scale) / BLOCK) - 1;
  const y1 = Math.ceil((cy + H / 2 / scale) / BLOCK) + 1;
  const roofCols = ["#8e4430", "#6e4c34", "#7a4a5e", "#4a5e6e", "#9c6a3a", "#5e6e4a", "#a85a4a"];
  for (let by = y0;by <= y1; by++)
    for (let bx = x0;bx <= x1; bx++) {
      const wx = bx * BLOCK + ROAD / 2, wy = by * BLOCK + ROAD / 2;
      const bw = BLOCK - ROAD, bh = BLOCK - ROAD;
      const h = hash(bx, by);
      const riverX = 330 + Math.sin(wy / 420) * 130;
      if (Math.abs(wx + bw / 2 - riverX) < 95) {
        R(wx - ROAD / 2, wy - ROAD / 2, BLOCK, BLOCK, "#2a6a94");
        R(wx + h % 60, wy + h % 80, 34, 5, "#5aa8cc");
        R(wx + h * 3 % 70, wy + h * 7 % 90, 22, 4, "#9ad1ff");
        continue;
      }
      if (h % 9 === 0) {
        R(wx, wy, bw, bh, "#35702f");
        R(wx, wy + bh / 2 - 6, bw, 12, "#c9bfa4");
        R(wx + bw / 2 - 6, wy, 12, bh, "#c9bfa4");
        for (let i = 0;i < 7; i++) {
          const tx = wx + 12 + h * (i + 3) % (bw - 30);
          const ty = wy + 12 + h * (i + 5) % (bh - 30);
          R(tx, ty, 18, 18, "#2e5a2a");
          R(tx + 4, ty + 4, 10, 10, "#4c9440");
        }
        continue;
      }
      R(wx, wy, bw, bh, "#8a857c");
      const cols = 2, rows = 2;
      for (let i = 0;i < cols; i++)
        for (let j = 0;j < rows; j++) {
          const hh = hash(bx * 3 + i, by * 5 + j);
          const hx = wx + 7 + i * (bw / cols), hy = wy + 7 + j * (bh / rows);
          const hw = bw / cols - 13, hgt = bh / rows - 13;
          R(hx, hy, hw, hgt, roofCols[hh % roofCols.length]);
          R(hx, hy, hw, 6, "rgba(255,240,210,0.28)");
          R(hx, hy + hgt - 6, hw, 6, "rgba(0,0,0,0.32)");
          R(hx + hw / 2 - 3, hy + 4, 6, hgt - 8, "rgba(0,0,0,0.20)");
          if (hh % 3 === 0)
            R(hx + 8 + hh % 20, hy + 8, 9, 9, "#5a4a42");
          if (scale > 0.8)
            for (let k = 0;k < 4; k++)
              R(hx + 7 + k % 2 * (hw - 20), hy + 9 + Math.floor(k / 2) * (hgt - 24), 8, 8, "#f2c531");
        }
    }
  c.fillStyle = "#d8c8a4";
  for (let bx = x0;bx <= x1; bx++)
    for (let wy = y0 * BLOCK;wy < y1 * BLOCK; wy += 46)
      c.fillRect(Math.round(sx(bx * BLOCK - 2)), Math.round(sy(wy)), Math.max(2, 4 * scale), Math.max(3, 22 * scale));
  for (let by = y0;by <= y1; by++)
    for (let wx = x0 * BLOCK;wx < x1 * BLOCK; wx += 46)
      c.fillRect(Math.round(sx(wx)), Math.round(sy(by * BLOCK - 2)), Math.max(3, 22 * scale), Math.max(2, 4 * scale));
  const carCols = ["#c93a2e", "#2e6f8e", "#e8a81c", "#e6e0d0", "#2a8a7a"];
  for (let i = 0;i < 14; i++) {
    const lane = i % 7 - 3;
    const vertical = i % 2 === 0;
    const travel = (time * (90 + i * 13) + i * 340) % 2400 - 1200;
    const wx = vertical ? lane * BLOCK + (i % 4 < 2 ? 9 : -19) : travel;
    const wy = vertical ? travel : lane * BLOCK + (i % 4 < 2 ? 9 : -19);
    if (vertical) {
      R(wx, wy, 15, 30, carCols[i % carCols.length]);
      R(wx + 3, wy + 8, 9, 13, "#1e2e3a");
    } else {
      R(wx, wy, 30, 15, carCols[i % carCols.length]);
      R(wx + 8, wy + 3, 13, 9, "#1e2e3a");
    }
  }
  if (p > 0.18) {
    const mx = (from.x + to.x) / 2 - (to.y - from.y) * 0.18;
    const my = (from.y + to.y) / 2 + (to.x - from.x) * 0.18;
    for (let i = 0;i <= 60; i++) {
      if (i % 2)
        continue;
      const t = i / 60;
      const wx = (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * mx + t * t * to.x;
      const wy = (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * my + t * t * to.y;
      const done = p >= 0.34 && p < 0.68 && t <= (p - 0.34) / 0.34;
      c.fillStyle = done ? "#ffd968" : "rgba(247,234,208,0.75)";
      const s2 = Math.max(3, 7 * scale);
      c.fillRect(Math.round(sx(wx) - s2 / 2), Math.round(sy(wy) - s2 / 2), s2, s2);
    }
  }
  const drawBranch = (br, interiorAlpha) => {
    const pos = branchMapPos(scene, br.id);
    const s = SIZES[br.size];
    const bw = s.cols * 13, bh = s.rows * 13;
    const wx = pos.x - bw / 2, wy = pos.y - bh / 2;
    const isTarget = br.id === scene.to.id;
    const isFrom = br.id === scene.from.id;
    if (isTarget || isFrom) {
      const ring = 14 + Math.sin(time * 6) * 5;
      c.strokeStyle = isTarget ? "#ffd968" : "#f7ead0";
      c.lineWidth = Math.max(2, 4 * scale);
      c.strokeRect(sx(wx - ring), sy(wy - ring), (bw + ring * 2) * scale, (bh + ring * 2) * scale);
    }
    R(wx - 8, wy - 8, bw + 16, bh + 16, "#9a958c");
    if (interiorAlpha > 0.03) {
      c.globalAlpha = clamp(interiorAlpha, 0, 1);
      const pal = TYPES[br.type];
      for (let ty = 0;ty < s.rows; ty++)
        for (let tx = 0;tx < s.cols; tx++) {
          const wall = ty === 0 || tx === 0 || tx === s.cols - 1 || ty === s.rows - 1;
          R(wx + tx * 13, wy + ty * 13, 13, 13, wall ? pal.wall : (tx + ty) % 2 ? pal.floorA : pal.floorB);
        }
      const objCols = {
        table: "#f7ead0",
        device: "#c93a2e",
        counter: "#7a4a26",
        drinks: "#b03024",
        plant: "#3f7d3a",
        palm: "#3f7d3a",
        lamp: "#ffd968",
        rug: pal.accent,
        sign: "#54301f"
      };
      for (const o of br.objects) {
        if (o.floor !== 0)
          continue;
        R(wx + o.x * 13 + 2, wy + o.y * 13 + 2, 9, 9, objCols[o.type] ?? "#8a6238");
      }
      c.globalAlpha = 1;
    } else {
      R(wx, wy, bw, bh, TYPES[br.type].wall);
      R(wx + 8, wy + 8, bw - 16, bh - 16, "#9c3a2a");
      for (let i = 0;i < bw / 26; i++)
        R(wx + 10 + i * 26, wy + 10, 3, bh - 20, "rgba(0,0,0,0.22)");
      R(wx + bw / 2 - 34, wy + bh / 2 - 13, 68, 26, "#54301f");
      R(wx + bw / 2 - 30, wy + bh / 2 - 9, 60, 18, TYPES[br.type].accent);
    }
    if (scale < 1.6) {
      const px2 = sx(pos.x), py2 = sy(wy - 16);
      c.fillStyle = "#2b1708";
      c.fillRect(px2 - 3, py2 - 26, 6, 26);
      c.fillStyle = isTarget ? "#ffd968" : "#e84a6f";
      c.fillRect(px2 - 11, py2 - 48, 22, 22);
      c.fillRect(px2 - 6, py2 - 26, 12, 8);
      c.fillStyle = "#2b1708";
      c.fillRect(px2 - 4, py2 - 41, 8, 8);
      c.font = '20px "VT323", monospace';
      c.textAlign = "center";
      const label = br.name.length > 26 ? `${br.name.slice(0, 25)}…` : br.name;
      const tw = c.measureText(label).width + 16;
      c.fillStyle = "rgba(18,10,6,0.85)";
      c.fillRect(px2 - tw / 2, py2 - 78, tw, 26);
      c.fillStyle = isTarget ? "#ffd968" : "#f7ead0";
      c.fillText(label, px2, py2 - 59);
    }
  };
  for (const br of scene.all) {
    if (br.id === scene.from.id || br.id === scene.to.id)
      continue;
    drawBranch(br, 0);
  }
  drawBranch(scene.from, p < 0.34 ? 1 - p / 0.3 : 0);
  drawBranch(scene.to, p > 0.7 ? (p - 0.7) / 0.3 : 0);
  const cloudAlpha = Math.sin(clamp(p, 0.02, 0.98) * Math.PI) * 0.85;
  if (cloudAlpha > 0.05) {
    for (let i = 0;i < 16; i++) {
      const drift = (time * (26 + i * 4) + i * 197) % (W + 420) - 210;
      const cyy = i * 89 % Math.max(120, H - 80) + Math.sin(time + i) * 6;
      const cs = 5 + i % 4 * 2.4;
      c.fillStyle = `rgba(247,240,228,${(cloudAlpha * (0.5 + i % 3 * 0.22)).toFixed(3)})`;
      const blobs = [[0, 2, 9, 3], [2, 0, 6, 3], [5, 1, 7, 3], [1, 4, 10, 2]];
      for (const [dx, dy, w, h] of blobs)
        c.fillRect(Math.round(drift + dx * cs), Math.round(cyy + dy * cs), Math.ceil(w * cs), Math.ceil(h * cs));
    }
  }
  if (p < 0.34 || p > 0.68) {
    c.fillStyle = "rgba(247,234,208,0.5)";
    for (let i = 0;i < 22; i++) {
      const ang = i / 22 * Math.PI * 2 + 0.3;
      const rr = (0.62 + (time * 1.6 + i * 0.37) % 0.38) * Math.max(W, H) * 0.62;
      const lx = W / 2 + Math.cos(ang) * rr, ly = H / 2 + Math.sin(ang) * rr * 0.66;
      c.fillRect(Math.round(lx), Math.round(ly), Math.round(Math.cos(ang) * 26) || 4, 4);
    }
  }
}
function App() {
  const gameRef = useRef(newCampaign());
  const rtRef = useRef(emptyRuntime());
  const canvasRef = useRef(null);
  const menuCanvasRef = useRef(null);
  const minimapRef = useRef(null);
  const hoverRef = useRef(null);
  const toolRef = useRef({ kind: "none" });
  const speedRef = useRef(1);
  const soundRef = useRef(false);
  const screenRef = useRef("menu");
  const pauseRef = useRef(false);
  const helpRef = useRef(false);
  const camRef = useRef({ x: 0, y: 0, scale: 64 });
  const floorRef = useRef(0);
  const keysRef = useRef(new Set);
  const dragRef = useRef(null);
  const audioRef = useRef(null);
  const demoRef = useRef({ g: newCampaign(), rt: emptyRuntime() });
  const saveIdsRef = useRef({ campaign: null, sandbox: null });
  const travelRef = useRef(null);
  const profileRef = useRef(null);
  const travelSkipRef = useRef(null);
  const travelCanvasRef = useRef(null);
  const paintRef = useRef(false);
  const [, setTickCount] = useState(0);
  const [screen, setScreenState] = useState("menu");
  const [paused, setPausedState] = useState(false);
  const [pauseView, setPauseView] = useState("main");
  const [menuView, setMenuView] = useState("main");
  const [profiles, setProfiles] = useState([]);
  const [activeProfile, setActiveProfileState] = useState(null);
  const [profileForm, setProfileForm] = useState({
    name: "",
    avatar: { skin: 1, hairStyle: "short", hair: 0, shirt: 0 }
  });
  const [profileBusy, setProfileBusy] = useState(false);
  const [confirmDeleteProfile, setConfirmDeleteProfile] = useState(null);
  const [profileError, setProfileError] = useState("");
  const [tool, setToolState] = useState({ kind: "none" });
  const [tab, setTab] = useState("branches");
  const [speed, setSpeedState] = useState(1);
  const [sound, setSoundState] = useState(false);
  const [floor, setFloorState] = useState(0);
  const [message, setMessage] = useState("Willkommen in deinem Pizza-Imperium!");
  const [saveStatus, setSaveStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [saves, setSaves] = useState({ campaign: null, sandbox: null, old: null });
  const [confirmNew, setConfirmNew] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [buyType, setBuyType] = useState("pizza");
  const [buySize, setBuySize] = useState(1);
  const [tutorialReplay, setTutorialReplay] = useState(false);
  const [travel, setTravel] = useState(null);
  const [editor, setEditor] = useState(null);
  const bump = () => setTickCount((t) => t + 1);
  const setTool = (t) => {
    toolRef.current = t;
    setToolState(t);
  };
  const setSpeed = (v) => {
    speedRef.current = v;
    setSpeedState(v);
  };
  const setScreen = (v) => {
    screenRef.current = v;
    setScreenState(v);
  };
  const setPaused = (v) => {
    pauseRef.current = v;
    setPausedState(v);
    if (v) {
      setPauseView("main");
      setConfirmRestart(false);
    }
  };
  const setFloor = (v) => {
    floorRef.current = v;
    setFloorState(v);
  };
  const setActiveProfile = (p) => {
    profileRef.current = p;
    setActiveProfileState(p);
  };
  const beep = (freq, dur = 0.09, delay = 0, type = "square") => {
    if (!soundRef.current)
      return;
    try {
      if (!audioRef.current)
        audioRef.current = new AudioContext;
      const ctx = audioRef.current;
      if (ctx.state === "suspended")
        ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.045, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + dur);
    } catch {}
  };
  const fxRef = useRef({
    coin: () => {
      beep(990, 0.07);
      beep(1320, 0.12, 0.07);
    },
    ding: () => beep(1560, 0.14, 0, "sine"),
    pop: () => beep(520, 0.05),
    alarm: () => {
      beep(880, 0.15, 0, "sawtooth");
      beep(880, 0.15, 0.2, "sawtooth");
    },
    message: (s) => setMessage(s)
  });
  const fitCamera = () => {
    const b2 = activeBranch(gameRef.current);
    const s = sizeOf(b2);
    const scale = Math.min(72, VIEW_W / s.cols, VIEW_H / s.rows);
    camRef.current = {
      scale,
      x: (s.cols - VIEW_W / scale) / 2,
      y: (s.rows - VIEW_H / scale) / 2
    };
  };
  const clampCam = () => {
    const b2 = activeBranch(gameRef.current);
    const s = sizeOf(b2);
    const cam = camRef.current;
    const vw = VIEW_W / cam.scale, vh = VIEW_H / cam.scale;
    cam.x = clamp(cam.x, -16, Math.max(-16, s.cols + 16 - vw));
    cam.y = clamp(cam.y, -12, Math.max(-12, s.rows + 12 - vh));
  };
  const resetRuntime = () => {
    const g2 = gameRef.current;
    const rt2 = emptyRuntime();
    rt2.staff = makeStaffEntities(g2, activeBranch(g2));
    rtRef.current = rt2;
    setFloor(0);
    fitCamera();
  };
  const startGame = (g2, msg) => {
    gameRef.current = g2;
    setTool({ kind: "none" });
    setPaused(false);
    setScreen("game");
    setMessage(msg);
    resetRuntime();
    bump();
  };
  useEffect(() => {
    const demo = demoRef.current;
    demo.g.branches[0].open = true;
    demo.rt.staff = makeStaffEntities(demo.g, demo.g.branches[0]);
    demo.g.branches[0].staff = { cook: 1, waiter: 1, manager: 0, security: 0 };
    demo.rt.staff = makeStaffEntities(demo.g, demo.g.branches[0]);
    let raf = 0;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (screenRef.current === "menu") {
        demo.g.totalTime += dt;
        demo.g.dayTime = (demo.g.dayTime + dt) % DAY_LEN;
        tick(demo.g, demo.rt, dt, { coin: () => {}, ding: () => {}, pop: () => {}, alarm: () => {}, message: () => {} });
        const mc = menuCanvasRef.current;
        const mctx = mc?.getContext("2d");
        if (mc && mctx) {
          mctx.imageSmoothingEnabled = false;
          drawMenuScene(mctx, now / 1000);
        }
      } else {
        const g2 = gameRef.current;
        if (!pauseRef.current && !helpRef.current && speedRef.current > 0) {
          tick(g2, rtRef.current, dt * speedRef.current, fxRef.current);
        }
        const keys = keysRef.current;
        if (keys.size && !pauseRef.current) {
          const sp = 560 / camRef.current.scale * dt;
          if (keys.has("a") || keys.has("arrowleft"))
            camRef.current.x -= sp;
          if (keys.has("d") || keys.has("arrowright"))
            camRef.current.x += sp;
          if (keys.has("w") || keys.has("arrowup"))
            camRef.current.y -= sp;
          if (keys.has("s") || keys.has("arrowdown"))
            camRef.current.y += sp;
          clampCam();
        }
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (canvas && ctx) {
          ctx.imageSmoothingEnabled = false;
          drawScene(ctx, g2, rtRef.current, camRef.current, floorRef.current, hoverRef.current, toolRef.current, g2.totalTime);
        }
        const mm = minimapRef.current;
        const mctx = mm?.getContext("2d");
        if (mm && mctx) {
          const b2 = activeBranch(g2);
          const s = sizeOf(b2);
          const { width: mw, height: mh } = mm;
          const tw = mw / s.cols, th = mh / s.rows;
          mctx.fillStyle = "#2a1710";
          mctx.fillRect(0, 0, mw, mh);
          for (const o of b2.objects) {
            if (o.floor !== floorRef.current)
              continue;
            mctx.fillStyle = o.type === "table" ? "#e8a81c" : o.type === "device" ? "#e83a2a" : "#7a9a5a";
            mctx.fillRect(o.x * tw, o.y * th, Math.max(2, tw - 1), Math.max(2, th - 1));
          }
          mctx.fillStyle = "#ffffff";
          for (const cust of rtRef.current.customers)
            if (cust.floor === floorRef.current)
              mctx.fillRect(cust.x * tw, cust.y * th, 3, 3);
          mctx.strokeStyle = "#ffd968";
          mctx.lineWidth = 2;
          mctx.strokeRect(camRef.current.x * tw, camRef.current.y * th, VIEW_W / camRef.current.scale * tw, VIEW_H / camRef.current.scale * th);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hud = setInterval(() => setTickCount((t) => t + 1), 250);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(hud);
    };
  }, []);
  useEffect(() => {
    const down = (e) => {
      const target = e.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT"))
        return;
      const k = e.key.toLowerCase();
      if (travelRef.current) {
        travelSkipRef.current?.();
        return;
      }
      if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
        keysRef.current.add(k);
        if (k.startsWith("arrow"))
          e.preventDefault();
      }
      if (e.key === "Escape" && screenRef.current === "game") {
        if (toolRef.current.kind !== "none")
          setTool({ kind: "none" });
        else
          setPaused(!pauseRef.current);
      }
      if (screenRef.current === "game" && !pauseRef.current) {
        if (k === "q")
          zoomStep(-1);
        if (k === "e")
          zoomStep(1);
        if (e.key === "+" || e.key === "=")
          zoomStep(1);
        if (e.key === "-")
          zoomStep(-1);
      }
    };
    const up = (e) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);
  const ZOOM_LEVELS = [16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 112];
  const zoomStep = (dir, anchor) => {
    const cam = camRef.current;
    const fx = anchor?.fx ?? 0.5;
    const fy = anchor?.fy ?? 0.5;
    const wx = cam.x + fx * (VIEW_W / cam.scale);
    const wy = cam.y + fy * (VIEW_H / cam.scale);
    const next = dir > 0 ? ZOOM_LEVELS.find((l) => l > cam.scale + 0.5) : [...ZOOM_LEVELS].reverse().find((l) => l < cam.scale - 0.5);
    if (next == null)
      return;
    cam.scale = next;
    cam.x = wx - fx * (VIEW_W / cam.scale);
    cam.y = wy - fy * (VIEW_H / cam.scale);
    clampCam();
    bump();
  };
  const serialize = (g2) => ({
    version: 2,
    mode: g2.mode,
    money: Math.round(g2.money),
    day: g2.day,
    profileId: profileRef.current?.pid ?? null,
    branches: g2.branches,
    activeId: g2.activeId,
    claimed: g2.claimed,
    lastEventKind: g2.lastEventKind,
    totalEarned: Math.round(g2.totalEarned),
    served: g2.served,
    customersServed: g2.customersServed,
    lost: g2.lost,
    tutorialStep: g2.tutorialStep,
    tutorialDone: g2.tutorialDone,
    tut: g2.tut,
    nextId: g2.nextId,
    signDesigns: g2.signDesigns
  });
  const deserialize = (v, mode) => {
    const g2 = mode === "sandbox" ? newSandbox() : newCampaign();
    const num = (k, d) => typeof v[k] === "number" ? v[k] : d;
    g2.money = num("money", g2.money);
    g2.day = num("day", 1);
    g2.totalEarned = num("totalEarned", 0);
    g2.served = num("served", 0);
    g2.customersServed = num("customersServed", 0);
    g2.lost = num("lost", 0);
    g2.activeId = num("activeId", 1);
    g2.nextId = num("nextId", 1000);
    g2.tutorialStep = num("tutorialStep", mode === "sandbox" ? 99 : 0);
    g2.tutorialDone = v.tutorialDone === true || mode === "sandbox";
    if (Array.isArray(v.claimed))
      g2.claimed = v.claimed.filter((x) => typeof x === "string");
    if (typeof v.lastEventKind === "string")
      g2.lastEventKind = v.lastEventKind;
    if (v.tut && typeof v.tut === "object")
      g2.tut = { ...g2.tut, ...v.tut };
    if (Array.isArray(v.signDesigns)) {
      g2.signDesigns = v.signDesigns.filter((d) => d && typeof d.id === "string" && Array.isArray(d.pixels)).map((d) => ({ id: d.id, name: String(d.name ?? "Mein Schild").slice(0, 30), pixels: d.pixels.slice(0, 16).map((r) => String(r).slice(0, 32)) }));
    }
    if (Array.isArray(v.branches) && v.branches.length) {
      g2.branches = v.branches.filter((b2) => b2 && TYPES[b2.type] && SIZES[b2.size]).map((b2) => ({
        ...b2,
        objects: (b2.objects ?? []).filter((o) => o && itemOf(o.type)),
        staff: { cook: 0, waiter: 0, manager: 0, security: 0, ...b2.staff },
        prices: { ...Object.fromEntries(TYPES[b2.type].dishes.map((d) => [d.name, d.price])), ...b2.prices },
        passiveAcc: 0,
        office: b2.office === true || (b2.staff?.manager ?? 0) > 0,
        storage: clamp(Math.floor(b2.storage || 0), 0, 3),
        supplies: clamp(Math.floor(b2.supplies || 0), 0, 35)
      }));
      if (!g2.branches.some((b2) => b2.id === g2.activeId))
        g2.activeId = g2.branches[0].id;
    }
    return g2;
  };
  const migrateOld = (v) => {
    const g2 = newCampaign();
    g2.tutorialDone = true;
    g2.tutorialStep = 99;
    const branch = makeBranch(1, "Meine Pizzeria", "pizza", 2);
    branch.staff = { cook: 1, waiter: 0, manager: 0, security: 0 };
    const oldMap = {
      table: "table",
      oven: "device",
      counter: "counter",
      plant: "plant",
      lamp: "lamp",
      poster: "poster",
      drinks: "drinks"
    };
    if (Array.isArray(v.objects)) {
      branch.objects = v.objects.filter((o) => o && oldMap[o.type]).map((o) => ({ x: clamp(o.x, 1, 18), y: o.type === "poster" ? 0 : clamp(o.y, 1, 12), floor: 0, type: oldMap[o.type] }));
      if (!branch.objects.some((o) => o.type === "device"))
        branch.objects.push({ x: 2, y: 2, floor: 0, type: "device" });
      if (!branch.objects.some((o) => o.type === "table"))
        branch.objects.push({ x: 5, y: 6, floor: 0, type: "table" });
    }
    if (v.prices && typeof v.prices === "object")
      branch.prices = { ...branch.prices, ...v.prices };
    if (typeof v.ratingSum === "number")
      branch.ratingSum = v.ratingSum;
    if (typeof v.ratingCount === "number")
      branch.ratingCount = v.ratingCount;
    g2.branches = [branch];
    if (typeof v.money === "number")
      g2.money = v.money;
    if (typeof v.day === "number")
      g2.day = v.day;
    if (typeof v.totalEarned === "number")
      g2.totalEarned = v.totalEarned;
    if (typeof v.pizzasServed === "number")
      g2.served = v.pizzasServed;
    return g2;
  };
  const loadSaves = async () => {
    const pid = profileRef.current?.pid ?? null;
    const load = async (collection) => {
      try {
        const data = await api("records.list", { collection, limit: 100 });
        const records = data?.records ?? [];
        const mine = pid ? records.filter((r) => r.value?.profileId === pid) : [];
        const legacy = records.filter((r) => !r.value?.profileId);
        const pick = mine.length ? mine : legacy;
        return pick.length ? pick[pick.length - 1] : null;
      } catch {
        return null;
      }
    };
    const [campaign, sandbox2, old] = await Promise.all([
      load("imperium-kampagne"),
      load("imperium-sandbox"),
      load("pizzeria-save")
    ]);
    saveIdsRef.current.campaign = campaign?.id ?? null;
    saveIdsRef.current.sandbox = sandbox2?.id ?? null;
    setSaves({ campaign, sandbox: sandbox2, old });
  };
  const parseProfile = (rec) => {
    const v = rec.value;
    if (!v || typeof v.name !== "string" || !v.name)
      return null;
    const a = v.avatar ?? {};
    const styles = ["short", "long", "bald", "cap", "ponytail", "beard"];
    return {
      recordId: rec.id,
      pid: typeof v.pid === "string" ? v.pid : rec.id,
      name: v.name.slice(0, 24),
      avatar: {
        skin: clamp(Math.floor(a.skin ?? 1), 0, SKIN_TONES.length - 1),
        hairStyle: styles.includes(a.hairStyle) ? a.hairStyle : "short",
        hair: clamp(Math.floor(a.hair ?? 0), 0, HAIR_COLORS.length - 1),
        shirt: clamp(Math.floor(a.shirt ?? 0), 0, SHIRT_COLORS.length - 1)
      }
    };
  };
  const loadProfiles = async () => {
    try {
      const data = await api("records.list", { collection: "spieler-profile", limit: 100 });
      const list = (data?.records ?? []).map(parseProfile).filter((p) => !!p);
      setProfiles(list);
      if (!profileRef.current && list.length)
        setActiveProfile(list[0]);
      else if (profileRef.current && !list.some((p) => p.pid === profileRef.current.pid))
        setActiveProfile(list[0] ?? null);
    } catch {}
    loadSaves();
  };
  useEffect(() => {
    loadProfiles();
  }, []);
  const createProfile = async () => {
    const name = profileForm.name.trim().slice(0, 24);
    if (!name) {
      setProfileError("");
      return;
    }
    setProfileBusy(true);
    try {
      const pid = `p-${Date.now()}-${Math.floor(Math.random() * 1e9)}`;
      const rec = await api("records.create", {
        collection: "spieler-profile",
        value: { pid, name, avatar: profileForm.avatar },
        idempotency_key: `profil-${pid}`
      });
      const profile = { recordId: rec.id, pid, name, avatar: profileForm.avatar };
      setProfiles((list) => [...list, profile]);
      setActiveProfile(profile);
      setProfileForm({ name: "", avatar: { skin: 1, hairStyle: "short", hair: 0, shirt: 0 } });
      setMenuView("main");
      beep(660, 0.08);
      beep(880, 0.1, 0.08);
      loadSaves();
    } catch {
      setProfileError("Profil konnte nicht gespeichert werden – bitte erneut versuchen.");
    } finally {
      setProfileBusy(false);
    }
  };
  const deleteProfile = async (p) => {
    if (confirmDeleteProfile !== p.pid) {
      setConfirmDeleteProfile(p.pid);
      return;
    }
    setConfirmDeleteProfile(null);
    try {
      await api("records.delete", { collection: "spieler-profile", id: p.recordId });
    } catch {}
    setProfiles((list) => {
      const next = list.filter((x) => x.pid !== p.pid);
      if (profileRef.current?.pid === p.pid)
        setActiveProfile(next[0] ?? null);
      return next;
    });
    loadSaves();
  };
  const chooseProfile = (p) => {
    setActiveProfile(p);
    setMenuView("main");
    beep(660, 0.07);
    loadSaves();
  };
  const saveGame = async () => {
    const g2 = gameRef.current;
    setSaving(true);
    const collection = g2.mode === "sandbox" ? "imperium-sandbox" : "imperium-kampagne";
    const value = serialize(g2);
    try {
      if (saveIdsRef.current[g2.mode]) {
        await api("records.replace", { collection, id: saveIdsRef.current[g2.mode], value });
      } else {
        const rec = await api("records.create", {
          collection,
          value,
          idempotency_key: `${collection}-${Date.now()}`
        });
        if (rec?.id)
          saveIdsRef.current[g2.mode] = rec.id;
      }
      setSaveStatus(`Gespeichert (${g2.mode === "sandbox" ? "Sandbox" : "Kampagne"}, Tag ${g2.day}).`);
      setMessage("Spielstand gespeichert!");
      beep(880, 0.08);
      beep(1174, 0.12, 0.08);
      loadSaves();
    } catch {
      setSaveStatus("Speichern hat nicht geklappt – bitte später erneut versuchen.");
    } finally {
      setSaving(false);
    }
  };
  const g = gameRef.current;
  const b = activeBranch(g);
  const rt = rtRef.current;
  const sandbox = g.mode === "sandbox";
  const canAfford = (cost) => sandbox || g.money >= cost;
  const pay = (cost) => {
    if (!sandbox)
      g.money -= cost;
  };
  const tileFromEvent = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cam = camRef.current;
    return {
      x: Math.floor(cam.x + (e.clientX - rect.left) / rect.width * (VIEW_W / cam.scale)),
      y: Math.floor(cam.y + (e.clientY - rect.top) / rect.height * (VIEW_H / cam.scale))
    };
  };
  const onCanvasAction = (x, y) => {
    const game = gameRef.current;
    const branch = activeBranch(game);
    const t = toolRef.current;
    const f = floorRef.current;
    if (t.kind === "build") {
      const item = t.item === "device" ? { ...itemOf("device"), name: TYPES[branch.type].deviceName } : t.item === "sign" ? {
        ...itemOf("sign"),
        name: `Schild „${signLabel(t.sign, game.signDesigns)}“`,
        cost: SIGN_VARIANTS.find((v) => v.id === t.sign)?.cost ?? 35
      } : itemOf(t.item);
      const check = canPlace(branch, t.item, x, y, f);
      if (!check.ok) {
        setMessage(check.reason);
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      if (rtRef.current.customers.some((c) => Math.round(c.x) === x && Math.round(c.y) === y && c.floor === f) || rtRef.current.staff.some((c) => Math.round(c.x) === x && Math.round(c.y) === y && c.floor === f)) {
        setMessage("Da steht gerade jemand.");
        return;
      }
      if (!canAfford(item.cost)) {
        setMessage(`Nicht genug Geld: ${item.name} kostet ${fmt(item.cost)}.`);
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      pay(item.cost);
      branch.objects.push({ x, y, floor: f, type: t.item, sign: t.sign });
      if (t.item === "table")
        game.tut.table = true;
      if (t.item === "device")
        game.tut.device = true;
      if (attractOf(t.item) > 0 && t.item !== "counter" && t.item !== "drinks")
        game.tut.deco = true;
      beep(220, 0.08);
      beep(440, 0.08, 0.06);
      setMessage(`${item.name} gebaut! ${canAfford(item.cost) ? "Klicke weiter zum Platzieren, Esc beendet." : ""}`);
      if (!canAfford(item.cost))
        setTool({ kind: "none" });
      bump();
      return;
    }
    if (t.kind === "sell") {
      const o2 = objAt(branch, x, y, f);
      if (!o2) {
        setMessage("Dort steht nichts zum Verkaufen.");
        return;
      }
      if (o2.type === "table" && rtRef.current.customers.some((c) => c.tableKey === key(x, y, f))) {
        setMessage("An diesem Tisch sitzt gerade ein Gast!");
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      if (o2.type === "device" && rtRef.current.deviceBusy[key(x, y, f)]) {
        setMessage("Dieses Gerät ist gerade in Benutzung!");
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      const refund = Math.floor(itemOf(o2.type).cost / 2);
      branch.objects = branch.objects.filter((p) => p !== o2);
      if (!sandbox)
        game.money += refund;
      beep(660, 0.07);
      beep(990, 0.1, 0.06);
      setMessage(`${o2.type === "device" ? TYPES[branch.type].deviceName : o2.type === "sign" ? `Schild „${signLabel(o2.sign, game.signDesigns)}“` : itemOf(o2.type).name} verkauft: +${fmt(refund)}.`);
      bump();
      return;
    }
    const stair = stairPos(branch);
    if (sizeOf(branch).floors > 1 && x === stair.x && y === stair.y) {
      const nf = f < sizeOf(branch).floors - 1 ? f + 1 : 0;
      setFloor(nf);
      setMessage(`Etage gewechselt: ${nf === 0 ? "Erdgeschoss" : `${nf}. Obergeschoss`}.`);
      beep(520, 0.06);
      return;
    }
    const o = objAt(branch, x, y, f);
    if (o) {
      const name = o.type === "device" ? TYPES[branch.type].deviceName : o.type === "sign" ? `Schild „${signLabel(o.sign, game.signDesigns)}“` : itemOf(o.type).name;
      setMessage(`${name}: ${o.type === "device" ? TYPES[branch.type].deviceEffect : itemOf(o.type).effect}. Verkaufswert ${fmt(Math.floor(itemOf(o.type).cost / 2))}.`);
    } else if (x < 0 && branch.office) {
      setMessage(`Das Büro von „${branch.name}“. ${branch.staff.manager > 0 ? "Der Manager sitzt am Schreibtisch und macht Papierkram." : "Hier würde der Manager arbeiten – stelle einen im Personal-Reiter ein."}`);
    } else if (x >= sizeOf(branch).cols && branch.storage > 0) {
      setMessage(`Abstellkammer: ${branch.supplies}/${storageCap(branch)} Vorrats-Pakete gelagert. Pakete kaufst du unter „Anbauten & Vorräte“.`);
    } else if (y === 0) {
      setMessage(branch.size === 0 ? "Das Garagentor. Dahinter wartet die große Welt!" : "Die Wand. Poster, Neon-Schild, Uhr und Lichterkette kommen hierher.");
    } else {
      setMessage("Freier Boden. Wähle unten im Bau-Shop ein Objekt und platziere es hier. Kamera: WASD oder Ziehen.");
    }
    beep(520, 0.05);
  };
  const hire = (role) => {
    if (role === "manager" && !b.office) {
      setMessage(`Erst ein Büro anbauen! Ein Manager braucht ein Büro in „${b.name}“ (Anbau unter dem Bau-Shop, links ans Gebäude).`);
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    const fee = sandbox ? 0 : HIRE_FEE[role];
    if (!canAfford(fee)) {
      setMessage(`Nicht genug Geld für die Einstellungsgebühr (${fmt(fee)}).`);
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    pay(fee);
    b.staff[role] += 1;
    g.tut.hired = true;
    if (role !== "manager") {
      const ents = makeStaffEntities(g, b);
      const fresh = ents.filter((e) => e.role === role);
      const ent = fresh[fresh.length - 1];
      if (ent) {
        ent.x = doorX(b);
        ent.y = sizeOf(b).rows - 2;
        ent.floor = 0;
        goTo(b, ent, ent.home.x, ent.home.y, ent.home.floor);
        ent.state = "idle";
        rtRef.current.staff.push(ent);
      }
    }
    const names = { cook: "Koch", waiter: "Kellner", manager: "Manager", security: "Security" };
    beep(660, 0.08);
    beep(880, 0.1, 0.08);
    setMessage(role === "manager" ? `Manager eingestellt! Er arbeitet im Büro und leitet „${b.name}“, wenn du in einer anderen Filiale bist (ca. 60 % Effizienz, Lohn ${fmt(WAGES.manager)}/Tag).` : role === "security" ? `Security eingestellt! Sie patrouilliert an der Tür und verscheucht den Vielfraß. Lohn: ${fmt(WAGES.security)} pro Tag.` : `${names[role]} eingestellt! Lohn: ${fmt(WAGES[role])} pro Tag.`);
    bump();
  };
  const fire = (role) => {
    if (b.staff[role] <= 0)
      return;
    b.staff[role] -= 1;
    if (role !== "manager") {
      const idx = [...rtRef.current.staff].reverse().findIndex((e) => e.role === role);
      if (idx >= 0) {
        const ent = rtRef.current.staff[rtRef.current.staff.length - 1 - idx];
        const cust = rtRef.current.customers.find((c) => c.waiterId === ent.id);
        if (cust) {
          cust.waiterId = null;
          if (cust.state === "toTable" && b.staff.waiter === 0)
            cust.state = "toTable";
        }
        const order = rtRef.current.orders.find((o) => o.id === ent.orderId);
        if (order) {
          if (ent.role === "cook") {
            order.status = "queue";
            if (order.deviceKey)
              delete rtRef.current.deviceBusy[order.deviceKey];
            order.deviceKey = null;
            order.cookId = null;
          } else {
            order.status = "ready";
            order.waiterId = null;
          }
        }
        rtRef.current.staff = rtRef.current.staff.filter((e) => e.id !== ent.id);
      }
    }
    const names = { cook: "Koch", waiter: "Kellner", manager: "Manager", security: "Security" };
    setMessage(`${names[role]} entlassen. Lohn gespart!`);
    beep(440, 0.08);
    bump();
  };
  const doSwitchBranch = (id) => {
    g.activeId = id;
    setTool({ kind: "none" });
    resetRuntime();
    const nb = activeBranch(g);
    setMessage(`Du bist jetzt in „${nb.name}“ (${TYPES[nb.type].name}, ${sizeOf(nb).name}). Andere Filialen verdienen nur mit Manager Geld!`);
    beep(520, 0.06);
    beep(780, 0.08, 0.06);
    bump();
  };
  const finishTravel = () => {
    const t = travelRef.current;
    if (!t)
      return;
    clearTimeout(t.timer);
    travelRef.current = null;
    setTravel(null);
    doSwitchBranch(t.targetId);
  };
  travelSkipRef.current = finishTravel;
  const switchBranch = (id) => {
    if (id === g.activeId || travelRef.current)
      return;
    const target = g.branches.find((x) => x.id === id);
    if (!target)
      return;
    const snap = (br) => ({
      id: br.id,
      name: br.name,
      type: br.type,
      size: br.size,
      objects: br.objects.map((o) => ({ ...o }))
    });
    const scene = {
      from: snap(activeBranch(g)),
      to: snap(target),
      all: g.branches.map(snap)
    };
    setTravel({ name: target.name });
    beep(392, 0.14, 0, "sine");
    beep(587, 0.14, 0.35, "sine");
    beep(880, 0.16, 1.15, "sine");
    beep(1174, 0.18, 2.1, "sine");
    travelRef.current = { targetId: id, scene, timer: setTimeout(() => finishTravel(), 3050) };
  };
  useEffect(() => {
    if (!travel)
      return;
    let raf = 0;
    const start = performance.now();
    const draw = (now) => {
      const canvas = travelCanvasRef.current;
      const c = canvas?.getContext("2d");
      const scene = travelRef.current?.scene;
      if (canvas && c && scene) {
        c.imageSmoothingEnabled = false;
        const p = clamp((now - start) / 3050, 0, 1);
        drawGtaTravel(c, canvas.width, canvas.height, p, scene, now / 1000);
      }
      if (now - start < 3150)
        raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [travel]);
  useEffect(() => {
    helpRef.current = !!editor;
  }, [editor]);
  const buyAnnex = (kind) => {
    if (kind === "office") {
      if (b.office) {
        setMessage("Das Büro ist schon angebaut (links am Gebäude).");
        return;
      }
      const cost = 400;
      if (!canAfford(cost)) {
        setMessage(`Büro-Anbau kostet ${fmt(cost)} – nicht genug Geld.`);
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      pay(cost);
      b.office = true;
      beep(660, 0.08);
      beep(880, 0.1, 0.08);
      setMessage("Büro angebaut! Jetzt kannst du einen Manager einstellen (Personal-Reiter). Zoome mit Q raus oder schwenke mit WASD nach links, um es zu sehen.");
    } else {
      if (b.storage >= 3) {
        setMessage("Abstellkammer ist schon maximal ausgebaut (35 Pakete).");
        return;
      }
      const cost = [300, 250, 400][b.storage];
      if (!canAfford(cost)) {
        setMessage(`Abstellkammer ${b.storage === 0 ? "anbauen" : "ausbauen"} kostet ${fmt(cost)} – nicht genug Geld.`);
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      pay(cost);
      b.storage += 1;
      beep(660, 0.08);
      beep(880, 0.1, 0.08);
      setMessage(b.storage === 1 ? "Abstellkammer angebaut (rechts am Gebäude)! Jetzt Vorrats-Pakete kaufen – sie retten dich, wenn keine Zutaten mehr da sind." : `Abstellkammer ausgebaut: jetzt ${storageCap(b)} Pakete Platz.`);
    }
    bump();
  };
  const buySupplies = (count, cost, label) => {
    if (b.storage === 0) {
      setMessage("Ohne Abstellkammer kannst du keine Vorrats-Pakete lagern. Baue erst eine Abstellkammer an!");
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    if (b.supplies + count > storageCap(b)) {
      setMessage(`Kein Platz: Abstellkammer ${b.supplies}/${storageCap(b)} Pakete. Baue sie aus oder kaufe ein kleineres Paket.`);
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    if (!canAfford(cost)) {
      setMessage(`${label} kostet ${fmt(cost)} – nicht genug Geld.`);
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    pay(cost);
    b.supplies += count;
    beep(660, 0.07);
    beep(990, 0.1, 0.07);
    setMessage(`${label} gekauft und in der Abstellkammer gelagert: ${b.supplies}/${storageCap(b)} Pakete.`);
    bump();
  };
  const buyBranch = () => {
    if (!typeUnlocked(g, buyType)) {
      setMessage(`${TYPES[buyType].name} ist noch nicht freigeschaltet (ab ${fmt(TYPES[buyType].unlock)} Gesamtverdienst).`);
      return;
    }
    if (!sizeUnlocked(g, buySize)) {
      setMessage(`${SIZES[buySize].name} ist noch nicht freigeschaltet (ab ${fmt(SIZES[buySize].unlock)} Gesamtverdienst).`);
      return;
    }
    const cost = 300 + SIZES[buySize].cost + TYPES[buyType].premium;
    if (!canAfford(cost)) {
      setMessage(`Neue Filiale kostet ${fmt(cost)} – nicht genug Geld.`);
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    pay(cost);
    const nb = makeBranch(g.nextId++, `${TYPES[buyType].name} ${g.branches.length + 1}`, buyType, buySize, false, sandbox);
    nb.open = true;
    g.branches.push(nb);
    beep(660, 0.08);
    beep(880, 0.08, 0.08);
    beep(1320, 0.14, 0.16);
    setMessage(sandbox ? `Neue Filiale gekauft: „${nb.name}“ – komplett leer! Baue selbst Tische, ${TYPES[buyType].deviceName}, Theke und Deko.` : `Neue Filiale gekauft: „${nb.name}“! Stelle einen Manager ein oder wechsle selbst dorthin – sonst verdient sie nichts.`);
    bump();
  };
  const upgradeBranch = (branch) => {
    if (branch.size >= 4)
      return;
    const next = branch.size + 1;
    if (!sizeUnlocked(g, next)) {
      setMessage(`${SIZES[next].name} ab ${fmt(SIZES[next].unlock)} Gesamtverdienst freigeschaltet (aktuell ${fmt(g.totalEarned)}).`);
      return;
    }
    const cost = SIZES[next].cost - SIZES[branch.size].cost;
    if (!canAfford(cost)) {
      setMessage(`Ausbau kostet ${fmt(cost)} – nicht genug Geld.`);
      beep(180, 0.12, 0, "sawtooth");
      return;
    }
    pay(cost);
    const oldFloors = sizeOf(branch).floors;
    branch.size = next;
    const s = sizeOf(branch);
    const stair = stairPos(branch);
    branch.objects = branch.objects.filter((o) => !(o.x === stair.x && o.y === stair.y));
    if (!sandbox) {
      for (let f = oldFloors;f < s.floors; f++) {
        for (let i = 0;i < 4; i++) {
          const tx = 3 + i * 3, ty = 5;
          if (!objAt(branch, tx, ty, f))
            branch.objects.push({ x: tx, y: ty, floor: f, type: "table" });
        }
        branch.objects.push({ x: 2, y: 2, floor: f, type: "device" });
        branch.objects.push({ x: 4, y: 2, floor: f, type: "counter" });
        branch.objects.push({ x: 1, y: s.rows - 2, floor: f, type: "plant" });
      }
    }
    if (branch.id === g.activeId)
      resetRuntime();
    beep(660, 0.08);
    beep(880, 0.08, 0.08);
    beep(1320, 0.16, 0.16);
    setMessage(`„${branch.name}“ ausgebaut: jetzt ${s.name} mit ${s.floors} Etage${s.floors > 1 ? "n" : ""}!${sandbox ? " Neue Flächen sind leer – baue selbst!" : ""} Kamera mit WASD bewegen, Q/E zoomt.`);
    bump();
  };
  const resolveEvent = (hireFirm) => {
    const ev = rtRef.current.event;
    if (!ev || ev.state !== "open")
      return;
    if (hireFirm) {
      if (!canAfford(ev.cost)) {
        setMessage(`Nicht genug Geld für den ${ev.firm} (${fmt(ev.cost)})!`);
        beep(180, 0.12, 0, "sawtooth");
        return;
      }
      pay(ev.cost);
      ev.state = "repairing";
      ev.t = ev.dur;
      setMessage(`${ev.firm} beauftragt (${fmt(ev.cost)}). Reparatur läuft, dauert ca. ${ev.dur} Sekunden.`);
      beep(660, 0.08);
      beep(880, 0.1, 0.08);
    } else {
      ev.state = "ignored";
      ev.t = 30;
      b.ratingSum += 1;
      b.ratingCount += 1;
      const extra = sandbox ? 0 : Math.round(ev.cost * 0.5);
      if (!sandbox)
        g.money -= extra;
      setMessage(`Ignoriert! Sterne sinken, und es wird teurer: ${fmt(extra)} Folgeschaden. Das Problem bleibt noch eine Weile.`);
      beep(220, 0.15, 0, "sawtooth");
    }
    bump();
  };
  const claimQuest = (q) => {
    if (q.value(g) < q.target || g.claimed.includes(q.id))
      return;
    g.claimed.push(q.id);
    if (!sandbox)
      g.money += q.reward;
    beep(784, 0.09);
    beep(1046, 0.09, 0.09);
    beep(1568, 0.16, 0.18);
    setMessage(`Ziel geschafft: „${q.label}“ – Belohnung +${fmt(q.reward)}!`);
    bump();
  };
  const tutStep = g.tutorialDone ? 99 : g.tutorialStep;
  const tutDoneCheck = (step) => {
    if (tutorialReplay)
      return true;
    switch (step) {
      case 1:
        return g.tut.table;
      case 2:
        return g.tut.device;
      case 3:
        return b.open;
      case 4:
        return g.served >= 1;
      case 5:
        return g.tut.hired;
      case 6:
        return g.tut.deco;
      default:
        return true;
    }
  };
  const tutNext = () => {
    if (g.tutorialStep >= TUTORIAL.length - 1) {
      g.tutorialDone = true;
      g.tutorialStep = 99;
      setTutorialReplay(false);
      setMessage("Tutorial fertig – jetzt baust du dein Imperium!");
    } else {
      g.tutorialStep += 1;
      if (g.tutorialStep === 5)
        setTab("staff");
    }
    beep(660, 0.07);
    bump();
  };
  const tutSkip = () => {
    g.tutorialDone = true;
    g.tutorialStep = 99;
    setTutorialReplay(false);
    if (!b.open)
      b.open = true;
    setMessage("Tutorial übersprungen. Viel Erfolg!");
    bump();
  };
  const clockMin = 10 * 60 + g.dayTime / DAY_LEN * 12 * 60;
  const clock = `${String(Math.floor(clockMin / 60)).padStart(2, "0")}:${String(Math.floor(clockMin % 60)).padStart(2, "0")}`;
  const totalWages = g.branches.reduce((sum, x) => sum + wagesOf(x), 0);
  const totalRent = g.branches.reduce((sum, x) => sum + rentOf(x), 0);
  const queueCount = rt.orders.filter((o) => o.status === "queue").length;
  const cookingCount = rt.orders.filter((o) => o.status === "cooking").length;
  const shopItems = [
    BASE_SHOP[0],
    { type: "device", name: TYPES[b.type].deviceName, cost: 180, effect: TYPES[b.type].deviceEffect, attract: 0, icon: Flame },
    BASE_SHOP[1],
    BASE_SHOP[2],
    ...DECO
  ];
  const nextUnlock = (() => {
    const candidates = [];
    for (const t of TYPE_KEYS)
      if (!typeUnlocked(g, t))
        candidates.push({ label: TYPES[t].name, need: TYPES[t].unlock });
    SIZES.forEach((sz, i) => {
      if (!sizeUnlocked(g, i))
        candidates.push({ label: sz.name, need: sz.unlock });
    });
    candidates.sort((a, z) => a.need - z.need);
    return candidates[0] ?? null;
  })();
  const floorName = (f) => f === 0 ? "Erdgeschoss" : `${f}. Obergeschoss`;
  const branchStatus = (br) => {
    if (br.id === g.activeId)
      return br.open ? "Aktiv (du bist hier)" : "Geschlossen";
    if (!br.open)
      return "Geschlossen";
    if (br.staff.manager > 0)
      return `Manager verdient ca. ${fmt(passiveRate(br) * 60)}/Min`;
    return "Geschlossen / kein Manager (0 €)";
  };
  const helpContent = /* @__PURE__ */ jsxs("div", {
    className: "mt-3 space-y-3 font-semibold [overflow-wrap:anywhere]",
    children: [
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Ziel:"
          }),
          " Von der Garage zum Imperium! Baue Filialen aus (bis Einkaufszentrum mit 3 Etagen), kaufe neue Standorte und schalte Café, Eisdiele, Burger-Laden und Sushi-Bar frei."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Personal:"
          }),
          " Köche kochen am Gerät, Kellner holen Gäste an der Tür ab, nehmen Bestellungen auf, servieren und kassieren. Ohne Personal machst du alles selbst – sehr langsam. Manager leiten Filialen, in denen du nicht bist. ",
          /* @__PURE__ */ jsx("strong", {
            children: "Filialen ohne dich und ohne Manager verdienen 0 €!"
          }),
          " Alle kosten Lohn pro Tag."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Steuerung:"
          }),
          " Q/E = zoomen (Q raus, E ran), WASD = Kamera bewegen (Pfeiltasten oder Ziehen mit der Maus geht auch). Etagen wechselst du per Buttons oder Klick auf die Treppe. Die Minimap zeigt, wo du bist."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Sandbox:"
          }),
          " Die Filiale startet komplett leer – nur Boden und Wände. Baue alles selbst: Tische, Geräte, Theke und Deko. Gäste kommen erst, wenn mindestens ein Tisch und ein Gerät stehen."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Bauen:"
          }),
          " Objekt im Bau-Shop wählen, auf ein Feld klicken (grün = geht, rot = geht nicht). Poster, Neon, Uhr und Lichterkette an die obere Wand. Deko erhöht Attraktivität, Geduld und Trinkgeld."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Notfälle:"
          }),
          " Wasserrohrbruch, Stromausfall, Schädlinge … Sie sind selten, kommen nie im Tutorial oder in den ersten Tagen und nie zweimal kurz hintereinander. Beauftrage dann die passende Firma (Klempner, Elektriker, Kammerjäger), sonst sinken die Sterne und es wird teurer."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Neon & Poster:"
          }),
          " Neon-Schilder gehen nur links und rechts direkt neben die Eingangstür (max. 1 pro Seite). Poster gehen nur an Wände, nicht auf den Boden und nicht auf die Tür."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Stadt:"
          }),
          " Mit Q rauszoomen – dann siehst du die Stadt um deine Filiale: Straßen mit Autos, Nachbarhäuser, Läden, Bäume, Laternen, Parkplätze und Fußgänger. Mit WASD kannst du auch über die Stadt schwenken."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Büro & Abstellkammer:"
          }),
          " Unter dem Bau-Shop kannst du Anbauten kaufen: Das Büro (links am Gebäude) braucht jeder Manager – ohne Büro kein Manager! Die Abstellkammer (rechts) lagert Vorrats-Pakete und ist ausbaubar (10/20/35 Pakete)."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Vorräte:"
          }),
          " Kaufe kleine/mittlere/große Zutaten-Pakete, sie kommen in die Abstellkammer. Beim Event „Keine Zutaten mehr!“ wird ein Paket verbraucht und es geht sofort weiter. Ohne Pakete steht die Küche 1 Minute still (Countdown oben)."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Schilder:"
          }),
          " Stand-Schilder trennen Bereiche ab (Küche, Nur Personal, VIP, WC, Ausgang, Offen). Gäste laufen nicht hindurch. Oder kaufe ein leeres Schild und bemale es selbst im Pixel-Editor (32×16) – dein Design bleibt gespeichert."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Vielfraß, Reiche & Security:"
          }),
          " Der Vielfraß (groß, Lätzchen, Warnzeichen) isst alles auf und löst „Keine Zutaten mehr“ aus. Eine Security an der Tür verscheucht ihn vorher. Reiche Gäste sind sehr selten, bestellen das Teuerste und geben 300 € Trinkgeld."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Tag & Nacht:"
          }),
          " Abends kommen keine neuen Gäste mehr. Nachts zahlst du Lohn und Miete für alle Filialen – halte Geld zurück!"
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Sandbox:"
          }),
          " Unendlich Geld, alles freigeschaltet, eigener Spielstand."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Spieler-Profile:"
          }),
          " Im Hauptmenü kannst du Profile mit Name und selbst gestaltetem Pixel-Avatar (Hautton, Frisur, Haar- und Shirtfarbe) erstellen, wechseln und löschen. Kampagne und Sandbox werden pro Profil getrennt gespeichert. Profile und Spielstände liegen nur in diesem Browser auf diesem PC."
        ]
      }),
      /* @__PURE__ */ jsxs("p", {
        children: [
          /* @__PURE__ */ jsx("strong", {
            children: "Filialwechsel wie in GTA:"
          }),
          " Beim Wechseln zoomt die Kamera aus der Filiale nach oben raus, fliegt über die Pixel-Stadtkarte (mit Wolken und Route) zur neuen Filiale und zoomt wieder hinein. Klick oder Taste überspringt."
        ]
      })
    ]
  });
  const settingsContent = /* @__PURE__ */ jsxs("div", {
    className: "mt-3 space-y-3",
    children: [
      /* @__PURE__ */ jsxs("button", {
        type: "button",
        onClick: () => {
          const v = !sound;
          soundRef.current = v;
          setSoundState(v);
          if (v)
            setTimeout(() => beep(880, 0.08), 0);
        },
        className: "pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-3 py-2.5 text-left",
        children: [
          sound ? /* @__PURE__ */ jsx(Volume2, {
            className: "h-5 w-5"
          }) : /* @__PURE__ */ jsx(VolumeX, {
            className: "h-5 w-5"
          }),
          "Ton: ",
          sound ? "an" : "aus"
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex gap-2",
        children: [{ v: 0, label: "Pause", icon: Pause }, { v: 1, label: "1× normal", icon: Play }, { v: 2, label: "2× schnell", icon: FastForward }].map((o) => {
          const Icon = o.icon;
          return /* @__PURE__ */ jsxs("button", {
            type: "button",
            onClick: () => setSpeed(o.v),
            className: `pixel-btn flex flex-1 items-center justify-center gap-1 px-2 py-2.5 text-sm ${speed === o.v ? "bg-[var(--gold)]" : "bg-[var(--panel-2)]"}`,
            children: [
              /* @__PURE__ */ jsx(Icon, {
                className: "h-4 w-4"
              }),
              " ",
              o.label
            ]
          }, o.v);
        })
      }),
      /* @__PURE__ */ jsx("p", {
        className: "text-sm font-bold text-stone-600",
        children: "Geschwindigkeit gilt sofort im Spiel. ESC öffnet das Pause-Menü."
      })
    ]
  });
  const hasCampaign = !!(saves.campaign || saves.old);
  const menuContent = /* @__PURE__ */ jsxs("div", {
    className: "relative h-[calc(100dvh-var(--safe-area-inset-top))] w-full overflow-hidden bg-black",
    children: [
      /* @__PURE__ */ jsx("canvas", {
        ref: menuCanvasRef,
        width: VIEW_W,
        height: VIEW_H,
        className: "pixel-canvas absolute inset-0 block h-full w-full bg-black object-cover",
        "aria-label": "Handgepixelte Pizzeria bei Abendlicht"
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "relative z-10 flex h-full flex-col items-center overflow-y-auto px-3 pb-4 pt-5 sm:pb-7 sm:pt-8",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "text-center",
            children: [
              /* @__PURE__ */ jsx("p", {
                className: "font-pixel text-[0.6rem] text-[var(--gold)] [text-shadow:2px_2px_0_#000] sm:text-[0.7rem]",
                children: "VON DER GARAGE ZUM EINKAUFSZENTRUM"
              }),
              /* @__PURE__ */ jsx("h1", {
                className: "font-pixel mt-2 text-[clamp(1.1rem,5vw,2.2rem)] leading-snug text-[var(--cream)] [text-shadow:4px_4px_0_#9c2a20]",
                children: "Pizza-Imperium"
              })
            ]
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "mt-auto w-full max-w-md",
            children: [
              menuView === "main" && /* @__PURE__ */ jsxs("div", {
                className: "space-y-2.5",
                children: [
                  /* @__PURE__ */ jsxs("button", {
                    type: "button",
                    onClick: () => {
                      setMenuView("profiles");
                      loadProfiles();
                    },
                    className: "wood-btn flex w-full items-center gap-2.5 px-4 py-2 text-left",
                    children: [
                      activeProfile ? /* @__PURE__ */ jsx(AvatarCanvas, {
                        avatar: activeProfile.avatar,
                        px: 2
                      }) : /* @__PURE__ */ jsx(Users, {
                        className: "h-6 w-6 shrink-0 text-[var(--gold)]"
                      }),
                      /* @__PURE__ */ jsxs("span", {
                        className: "min-w-0",
                        children: [
                          /* @__PURE__ */ jsx("span", {
                            className: "block [overflow-wrap:anywhere]",
                            children: activeProfile ? activeProfile.name : "Kein Profil gewählt"
                          }),
                          /* @__PURE__ */ jsx("span", {
                            className: "block text-xs font-bold opacity-80",
                            children: "Spieler-Profil wechseln / erstellen"
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs("button", {
                    type: "button",
                    disabled: !hasCampaign,
                    onClick: () => {
                      if (saves.campaign)
                        startGame(deserialize(saves.campaign.value, "campaign"), "Kampagne fortgesetzt – willkommen zurück, Chef!");
                      else if (saves.old)
                        startGame(migrateOld(saves.old.value), "Alter Spielstand übernommen! Deine Pizzeria ist jetzt Teil des Imperiums.");
                    },
                    className: "wood-btn flex w-full items-center gap-2 px-4 py-3 text-left",
                    children: [
                      /* @__PURE__ */ jsx(Play, {
                        className: "h-5 w-5 shrink-0 text-[var(--gold)]"
                      }),
                      /* @__PURE__ */ jsxs("span", {
                        children: [
                          "Kampagne fortsetzen",
                          !hasCampaign && /* @__PURE__ */ jsx("span", {
                            className: "block text-xs font-bold opacity-80",
                            children: "Noch kein Spielstand vorhanden"
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs("button", {
                    type: "button",
                    onClick: () => {
                      if (hasCampaign && !confirmNew) {
                        setConfirmNew(true);
                        return;
                      }
                      setConfirmNew(false);
                      saveIdsRef.current.campaign = saves.campaign?.id ?? saveIdsRef.current.campaign;
                      startGame(newCampaign(), "Neue Kampagne! Willkommen in deiner Garage.");
                    },
                    className: `wood-btn flex w-full items-center gap-2 px-4 py-3 text-left ${confirmNew ? "danger" : ""}`,
                    children: [
                      /* @__PURE__ */ jsx(Home, {
                        className: "h-5 w-5 shrink-0 text-[var(--gold)]"
                      }),
                      /* @__PURE__ */ jsx("span", {
                        children: confirmNew ? "Wirklich neu starten? Alter Stand wird beim Speichern ersetzt." : "Neue Kampagne (mit Tutorial)"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs("button", {
                    type: "button",
                    onClick: () => {
                      if (saves.sandbox)
                        startGame(deserialize(saves.sandbox.value, "sandbox"), "Sandbox fortgesetzt – unendlich Geld, alles frei!");
                      else
                        startGame(newSandbox(), "Sandbox! Die Filiale ist komplett leer – unendlich Geld, alles freigeschaltet. Baue selbst Tische, Pizzaöfen, Theke und Deko!");
                    },
                    className: "wood-btn flex w-full items-center gap-2 px-4 py-3 text-left",
                    children: [
                      /* @__PURE__ */ jsx(Sparkles, {
                        className: "h-5 w-5 shrink-0 text-[var(--gold)]"
                      }),
                      /* @__PURE__ */ jsxs("span", {
                        children: [
                          "Sandbox-Modus",
                          saves.sandbox && /* @__PURE__ */ jsx("span", {
                            className: "block text-xs font-bold opacity-80",
                            children: "Gespeicherte Sandbox fortsetzen"
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs("div", {
                    className: "flex flex-wrap gap-2",
                    children: [
                      /* @__PURE__ */ jsxs("button", {
                        type: "button",
                        onClick: () => setMenuView("help"),
                        className: "wood-btn flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-2.5",
                        children: [
                          /* @__PURE__ */ jsx(HelpCircle, {
                            className: "h-5 w-5 shrink-0 text-[var(--gold)]"
                          }),
                          " ",
                          /* @__PURE__ */ jsx("span", {
                            className: "min-w-0 [overflow-wrap:anywhere]",
                            children: "Anleitung"
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsxs("button", {
                        type: "button",
                        onClick: () => setMenuView("settings"),
                        className: "wood-btn flex min-w-0 flex-1 items-center justify-center gap-1.5 px-2 py-2.5",
                        children: [
                          /* @__PURE__ */ jsx(Settings, {
                            className: "h-5 w-5 shrink-0 text-[var(--gold)]"
                          }),
                          " ",
                          /* @__PURE__ */ jsx("span", {
                            className: "min-w-0 [overflow-wrap:anywhere]",
                            children: "Einstellungen"
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx("p", {
                    className: "bg-black/60 px-2 py-1.5 text-center text-sm font-bold text-[var(--cream)] [text-shadow:2px_2px_0_#000]",
                    children: "Mehrere Filialen · Café, Eisdiele, Burger & Sushi · Personal & Manager · Notfälle"
                  })
                ]
              }),
              menuView === "help" && /* @__PURE__ */ jsxs("div", {
                className: "panel-light max-h-[72dvh] overflow-y-auto p-4 sm:p-5",
                children: [
                  /* @__PURE__ */ jsx("h2", {
                    className: "font-pixel text-[0.85rem] leading-relaxed",
                    children: "Anleitung"
                  }),
                  helpContent,
                  /* @__PURE__ */ jsx("button", {
                    type: "button",
                    onClick: () => setMenuView("main"),
                    className: "pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white",
                    children: "Zurück"
                  })
                ]
              }),
              menuView === "settings" && /* @__PURE__ */ jsxs("div", {
                className: "panel-light max-h-[72dvh] overflow-y-auto p-4 sm:p-5",
                children: [
                  /* @__PURE__ */ jsx("h2", {
                    className: "font-pixel text-[0.85rem] leading-relaxed",
                    children: "Einstellungen"
                  }),
                  settingsContent,
                  /* @__PURE__ */ jsx("button", {
                    type: "button",
                    onClick: () => setMenuView("main"),
                    className: "pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white",
                    children: "Zurück"
                  })
                ]
              }),
              menuView === "profiles" && /* @__PURE__ */ jsxs("div", {
                className: "panel-light max-h-[78dvh] overflow-y-auto p-4 sm:p-5",
                children: [
                  /* @__PURE__ */ jsx("h2", {
                    className: "font-pixel text-[0.85rem] leading-relaxed",
                    children: "Spieler-Profile"
                  }),
                  /* @__PURE__ */ jsxs("p", {
                    className: "mt-2 flex items-start gap-2 text-sm font-bold text-[var(--red-dark)]",
                    children: [
                      /* @__PURE__ */ jsx(TriangleAlert, {
                        className: "mt-0.5 h-5 w-5 shrink-0"
                      }),
                      "Profile und Spielstände liegen nur in diesem Browser auf diesem PC."
                    ]
                  }),
                  profiles.length > 0 && /* @__PURE__ */ jsx("ul", {
                    className: "mt-3 space-y-2",
                    children: profiles.map((p) => /* @__PURE__ */ jsxs("li", {
                      className: `flex items-center gap-2.5 border-2 px-2.5 py-2 ${activeProfile?.pid === p.pid ? "border-[var(--red)] bg-[#ffd968]/60" : "border-black/60 bg-white/50"}`,
                      children: [
                        /* @__PURE__ */ jsx(AvatarCanvas, {
                          avatar: p.avatar,
                          px: 2
                        }),
                        /* @__PURE__ */ jsxs("span", {
                          className: "min-w-0 flex-1 font-black [overflow-wrap:anywhere]",
                          children: [
                            p.name,
                            activeProfile?.pid === p.pid && /* @__PURE__ */ jsx("span", {
                              className: "block text-xs font-bold text-[var(--green)]",
                              children: "Aktiv"
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsx("button", {
                          type: "button",
                          onClick: () => chooseProfile(p),
                          className: "pixel-btn shrink-0 bg-[var(--green)] px-2.5 py-1.5 text-sm text-white",
                          children: "Wählen"
                        }),
                        /* @__PURE__ */ jsx("button", {
                          type: "button",
                          onClick: () => void deleteProfile(p),
                          className: `pixel-btn shrink-0 px-2.5 py-1.5 text-sm ${confirmDeleteProfile === p.pid ? "bg-[var(--red)] text-white" : "bg-[var(--panel-2)]"}`,
                          children: confirmDeleteProfile === p.pid ? "Wirklich löschen?" : "Löschen"
                        })
                      ]
                    }, p.pid))
                  }),
                  /* @__PURE__ */ jsx("h3", {
                    className: "mt-4 font-black",
                    children: "Neues Profil erstellen"
                  }),
                  /* @__PURE__ */ jsxs("div", {
                    className: "mt-2 flex items-start gap-3",
                    children: [
                      /* @__PURE__ */ jsx("div", {
                        className: "border-[3px] border-black bg-[#f7ead0] p-1.5",
                        children: /* @__PURE__ */ jsx(AvatarCanvas, {
                          avatar: profileForm.avatar,
                          px: 4
                        })
                      }),
                      /* @__PURE__ */ jsxs("label", {
                        className: "min-w-0 flex-1 font-black",
                        children: [
                          "Spielername",
                          /* @__PURE__ */ jsx("input", {
                            value: profileForm.name,
                            maxLength: 24,
                            placeholder: "z. B. PizzaProfi",
                            onChange: (e) => setProfileForm({ ...profileForm, name: e.target.value }),
                            className: "mt-1 w-full min-w-0 border-2 border-black/50 bg-white/70 px-2 py-1.5 font-black"
                          })
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx("p", {
                    className: "mt-3 text-sm font-black",
                    children: "Hautton"
                  }),
                  /* @__PURE__ */ jsx("div", {
                    className: "mt-1 flex flex-wrap gap-1.5",
                    children: SKIN_TONES.map((col, i) => /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": `Hautton ${i + 1}`,
                      onClick: () => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, skin: i } }),
                      className: `h-9 w-9 border-[3px] ${profileForm.avatar.skin === i ? "border-[var(--red)] outline outline-2 outline-black" : "border-black"}`,
                      style: { background: col }
                    }, col))
                  }),
                  /* @__PURE__ */ jsx("p", {
                    className: "mt-3 text-sm font-black",
                    children: "Frisur"
                  }),
                  /* @__PURE__ */ jsx("div", {
                    className: "mt-1 flex flex-wrap gap-1.5",
                    children: HAIR_STYLE_LABELS.map((s) => /* @__PURE__ */ jsx("button", {
                      type: "button",
                      onClick: () => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, hairStyle: s.id } }),
                      className: `pixel-btn px-2.5 py-1.5 text-sm ${profileForm.avatar.hairStyle === s.id ? "bg-[var(--gold)]" : "bg-[var(--panel-2)]"}`,
                      children: s.label
                    }, s.id))
                  }),
                  /* @__PURE__ */ jsx("p", {
                    className: "mt-3 text-sm font-black",
                    children: "Haarfarbe"
                  }),
                  /* @__PURE__ */ jsx("div", {
                    className: "mt-1 flex flex-wrap gap-1.5",
                    children: HAIR_COLORS.map((col, i) => /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": `Haarfarbe ${i + 1}`,
                      onClick: () => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, hair: i } }),
                      className: `h-9 w-9 border-[3px] ${profileForm.avatar.hair === i ? "border-[var(--red)] outline outline-2 outline-black" : "border-black"}`,
                      style: { background: col }
                    }, col))
                  }),
                  /* @__PURE__ */ jsx("p", {
                    className: "mt-3 text-sm font-black",
                    children: "Shirtfarbe"
                  }),
                  /* @__PURE__ */ jsx("div", {
                    className: "mt-1 flex flex-wrap gap-1.5",
                    children: SHIRT_COLORS.map((col, i) => /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": `Shirtfarbe ${i + 1}`,
                      onClick: () => setProfileForm({ ...profileForm, avatar: { ...profileForm.avatar, shirt: i } }),
                      className: `h-9 w-9 border-[3px] ${profileForm.avatar.shirt === i ? "border-[var(--red)] outline outline-2 outline-black" : "border-black"}`,
                      style: { background: col }
                    }, col))
                  }),
                  profileError && /* @__PURE__ */ jsx("p", {
                    className: "mt-3 font-bold text-[var(--red-dark)] [overflow-wrap:anywhere]",
                    children: profileError
                  }),
                  /* @__PURE__ */ jsxs("button", {
                    type: "button",
                    onClick: () => void createProfile(),
                    disabled: profileBusy || !profileForm.name.trim(),
                    className: "pixel-btn mt-4 flex w-full items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white",
                    children: [
                      /* @__PURE__ */ jsx(Plus, {
                        className: "h-5 w-5"
                      }),
                      " ",
                      profileBusy ? "Speichert …" : "Profil erstellen & wählen"
                    ]
                  }),
                  /* @__PURE__ */ jsx("button", {
                    type: "button",
                    onClick: () => setMenuView("main"),
                    className: "pixel-btn mt-2 w-full bg-[var(--panel-2)] px-4 py-2.5",
                    children: "Zurück"
                  })
                ]
              })
            ]
          })
        ]
      })
    ]
  });
  return /* @__PURE__ */ jsx("div", {
    "data-safe-area-inset-root": true,
    className: "bg-pattern min-h-screen overflow-x-clip",
    style: { boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" },
    children: screen === "menu" ? menuContent : /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsxs("div", {
          className: "mx-auto max-w-7xl px-3 pb-8 sm:px-5",
          children: [
            /* @__PURE__ */ jsxs("header", {
              className: "flex flex-wrap items-center gap-x-4 gap-y-2 py-3",
              children: [
                /* @__PURE__ */ jsxs("h1", {
                  className: "font-pixel flex min-w-0 items-center gap-2 text-[clamp(0.75rem,3vw,1.1rem)] text-[var(--cream)]",
                  children: [
                    /* @__PURE__ */ jsx(Pizza, {
                      className: "h-6 w-6 shrink-0 text-[var(--gold)]",
                      "aria-hidden": true
                    }),
                    /* @__PURE__ */ jsx("span", {
                      className: "[overflow-wrap:anywhere]",
                      children: b.name
                    }),
                    sandbox && /* @__PURE__ */ jsx("span", {
                      className: "rounded bg-[#2e6f8e] px-1.5 py-0.5 text-[0.55rem] text-white",
                      children: "SANDBOX"
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("div", {
                  className: "ml-auto flex flex-wrap items-center gap-2",
                  children: [
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": "Pause (Geschwindigkeit)",
                      onClick: () => setSpeed(0),
                      className: `pixel-btn p-2 ${speed === 0 ? "bg-[var(--gold)] text-[var(--ink)]" : "bg-[var(--surface-2)] text-[var(--cream)]"}`,
                      children: /* @__PURE__ */ jsx(Pause, {
                        className: "h-5 w-5"
                      })
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      "aria-label": "Normale Geschwindigkeit",
                      onClick: () => setSpeed(1),
                      className: `pixel-btn flex items-center gap-1 px-2 py-2 ${speed === 1 ? "bg-[var(--gold)] text-[var(--ink)]" : "bg-[var(--surface-2)] text-[var(--cream)]"}`,
                      children: [
                        /* @__PURE__ */ jsx(Play, {
                          className: "h-5 w-5"
                        }),
                        /* @__PURE__ */ jsx("span", {
                          className: "text-sm",
                          children: "1×"
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      "aria-label": "Doppelte Geschwindigkeit",
                      onClick: () => setSpeed(2),
                      className: `pixel-btn flex items-center gap-1 px-2 py-2 ${speed === 2 ? "bg-[var(--gold)] text-[var(--ink)]" : "bg-[var(--surface-2)] text-[var(--cream)]"}`,
                      children: [
                        /* @__PURE__ */ jsx(FastForward, {
                          className: "h-5 w-5"
                        }),
                        /* @__PURE__ */ jsx("span", {
                          className: "text-sm",
                          children: "2×"
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": sound ? "Ton aus" : "Ton an",
                      onClick: () => {
                        const v = !sound;
                        soundRef.current = v;
                        setSoundState(v);
                        if (v)
                          setTimeout(() => beep(880, 0.08), 0);
                      },
                      className: "pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]",
                      children: sound ? /* @__PURE__ */ jsx(Volume2, {
                        className: "h-5 w-5"
                      }) : /* @__PURE__ */ jsx(VolumeX, {
                        className: "h-5 w-5"
                      })
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => setPaused(true),
                      className: "pixel-btn flex items-center gap-1 bg-[var(--red)] px-3 py-2 text-sm text-white",
                      children: [
                        /* @__PURE__ */ jsx(Pause, {
                          className: "h-5 w-5"
                        }),
                        " Menü"
                      ]
                    })
                  ]
                })
              ]
            }),
            /* @__PURE__ */ jsxs("div", {
              className: "panel mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 px-3 py-2 sm:px-4",
              children: [
                /* @__PURE__ */ jsxs("span", {
                  className: `flex items-center gap-1.5 text-lg font-black ${g.money < 0 ? "text-red-400" : "text-[var(--gold)]"}`,
                  children: [
                    /* @__PURE__ */ jsx(Coins, {
                      className: "h-5 w-5"
                    }),
                    " ",
                    sandbox ? "∞ €" : fmt(g.money)
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1",
                  title: "Sterne dieser Filiale",
                  children: [
                    [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx(Star, {
                      className: `h-5 w-5 ${i < Math.round(branchRating(b)) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-stone-500"}`
                    }, i)),
                    /* @__PURE__ */ jsx("span", {
                      className: "ml-1 text-sm font-bold",
                      children: b.ratingCount ? branchRating(b).toFixed(1).replace(".", ",") : "–"
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  children: [
                    /* @__PURE__ */ jsx(CalendarDays, {
                      className: "h-5 w-5 text-[var(--gold)]"
                    }),
                    " Tag ",
                    g.day,
                    " · ",
                    clock,
                    g.dayTime >= 72 && /* @__PURE__ */ jsx("span", {
                      className: "text-sm text-orange-300",
                      children: "(Feierabend naht)"
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  children: [
                    /* @__PURE__ */ jsx(Building2, {
                      className: "h-5 w-5 text-[var(--gold)]"
                    }),
                    " ",
                    TYPES[b.type].name,
                    " · ",
                    sizeOf(b).name,
                    " · ",
                    floorName(floor)
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  children: [
                    /* @__PURE__ */ jsx(Users, {
                      className: "h-5 w-5 text-[var(--gold)]"
                    }),
                    " ",
                    rt.customers.length,
                    " Gäste"
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  title: "Personal in dieser Filiale und Lohn aller Filialen pro Tag",
                  children: [
                    /* @__PURE__ */ jsx(Briefcase, {
                      className: "h-5 w-5 text-[var(--gold)]"
                    }),
                    b.staff.cook,
                    " Köche · ",
                    b.staff.waiter,
                    " Kellner · ",
                    b.staff.manager,
                    " Manager · ",
                    b.staff.security || 0,
                    " Security",
                    !sandbox && /* @__PURE__ */ jsxs("span", {
                      className: "text-orange-300",
                      children: [
                        "(Lohn ",
                        fmt(totalWages),
                        "/Tag)"
                      ]
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  title: "Vorrats-Pakete in der Abstellkammer",
                  children: [
                    /* @__PURE__ */ jsx(Package, {
                      className: "h-5 w-5 text-[var(--gold)]"
                    }),
                    b.storage > 0 ? `Vorräte ${b.supplies}/${storageCap(b)}` : "Keine Abstellkammer"
                  ]
                }),
                /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  children: [
                    /* @__PURE__ */ jsx(Crown, {
                      className: "h-5 w-5 text-[var(--gold)]"
                    }),
                    " Imperium Stufe ",
                    empireLevel(g)
                  ]
                }),
                activeProfile && /* @__PURE__ */ jsxs("span", {
                  className: "flex items-center gap-1.5 font-bold",
                  title: "Aktives Spieler-Profil",
                  children: [
                    /* @__PURE__ */ jsx(AvatarCanvas, {
                      avatar: activeProfile.avatar,
                      px: 1
                    }),
                    /* @__PURE__ */ jsx("span", {
                      className: "[overflow-wrap:anywhere]",
                      children: activeProfile.name
                    })
                  ]
                }),
                /* @__PURE__ */ jsx("div", {
                  className: "h-3 min-w-24 flex-1 overflow-hidden rounded border-2 border-black bg-black/40",
                  "aria-hidden": true,
                  children: /* @__PURE__ */ jsx("div", {
                    className: "h-full bg-[var(--gold)] transition-[width] duration-300",
                    style: { width: `${clamp(g.dayTime / DAY_LEN * 100, 0, 100)}%` }
                  })
                })
              ]
            }),
            rt.ingredientsOut > 0 && /* @__PURE__ */ jsxs("p", {
              className: "mb-3 flex flex-wrap items-center gap-2 rounded-md border-[3px] border-black bg-[#7e2a1e] px-3 py-2 font-bold text-orange-100",
              role: "alert",
              children: [
                /* @__PURE__ */ jsx(TriangleAlert, {
                  className: "h-5 w-5 shrink-0"
                }),
                "Keine Zutaten mehr! Küche steht still – noch ",
                Math.ceil(rt.ingredientsOut),
                " Sekunden.",
                b.storage > 0 ? ` Vorräte: ${b.supplies}/${storageCap(b)} Pakete.` : " Tipp: Abstellkammer anbauen und Vorrats-Pakete lagern!"
              ]
            }),
            !sandbox && g.money < totalWages + totalRent && /* @__PURE__ */ jsxs("p", {
              className: "mb-3 flex items-center gap-2 rounded-md border-[3px] border-black bg-[#7e2a1e] px-3 py-2 font-bold text-orange-100",
              children: [
                /* @__PURE__ */ jsx(TriangleAlert, {
                  className: "h-5 w-5 shrink-0"
                }),
                "Achtung: Heute Nacht werden ",
                fmt(totalWages + totalRent),
                " Lohn + Miete fällig, du hast nur ",
                fmt(g.money),
                "!"
              ]
            }),
            tutStep < TUTORIAL.length && /* @__PURE__ */ jsx("div", {
              className: "panel-light mb-3 px-3 py-3 sm:px-4",
              role: "region",
              "aria-label": "Tutorial",
              children: /* @__PURE__ */ jsxs("div", {
                className: "flex flex-wrap items-start gap-3",
                children: [
                  /* @__PURE__ */ jsx(GraduationCap, {
                    className: "mt-0.5 h-7 w-7 shrink-0 text-[var(--red)]"
                  }),
                  /* @__PURE__ */ jsxs("div", {
                    className: "min-w-0 flex-1",
                    children: [
                      /* @__PURE__ */ jsxs("p", {
                        className: "font-black [overflow-wrap:anywhere]",
                        children: [
                          "Tutorial ",
                          tutStep + 1,
                          "/",
                          TUTORIAL.length,
                          ": ",
                          TUTORIAL[tutStep].title
                        ]
                      }),
                      /* @__PURE__ */ jsx("p", {
                        className: "text-sm font-semibold [overflow-wrap:anywhere]",
                        children: TUTORIAL[tutStep].text
                      }),
                      /* @__PURE__ */ jsx("div", {
                        className: "mt-2 flex gap-1",
                        "aria-hidden": true,
                        children: TUTORIAL.map((_, i) => /* @__PURE__ */ jsx("span", {
                          className: `pip ${i <= tutStep ? "on" : ""}`
                        }, i))
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsxs("div", {
                    className: "flex shrink-0 flex-col gap-2",
                    children: [
                      /* @__PURE__ */ jsx("button", {
                        type: "button",
                        onClick: tutNext,
                        disabled: !tutDoneCheck(tutStep),
                        className: "pixel-btn bg-[var(--green)] px-4 py-2 text-sm text-white",
                        children: tutStep === TUTORIAL.length - 1 ? "Fertig!" : tutDoneCheck(tutStep) ? "Weiter" : "Erst erledigen …"
                      }),
                      /* @__PURE__ */ jsx("button", {
                        type: "button",
                        onClick: tutSkip,
                        className: "pixel-btn bg-[var(--panel-2)] px-4 py-1.5 text-sm",
                        children: "Überspringen"
                      })
                    ]
                  })
                ]
              })
            }),
            /* @__PURE__ */ jsxs("main", {
              className: "grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_370px]",
              children: [
                /* @__PURE__ */ jsxs("section", {
                  className: "min-w-0",
                  children: [
                    /* @__PURE__ */ jsxs("div", {
                      className: "mb-2 flex flex-wrap items-center gap-2",
                      children: [
                        /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          onClick: () => {
                            b.open = !b.open;
                            setMessage(b.open ? `„${b.name}“ ist geöffnet – Gäste kommen!` : `„${b.name}“ geschlossen. Keine neuen Gäste, kein Verdienst.`);
                            beep(b.open ? 880 : 440, 0.08);
                            bump();
                          },
                          className: `pixel-btn flex items-center gap-1.5 px-3 py-2 text-sm text-white ${b.open ? "bg-[var(--green)]" : "bg-[var(--red)]"} ${tutStep === 3 ? "outline outline-4 outline-[var(--gold)]" : ""}`,
                          children: [
                            b.open ? /* @__PURE__ */ jsx(DoorOpen, {
                              className: "h-5 w-5"
                            }) : /* @__PURE__ */ jsx(DoorClosed, {
                              className: "h-5 w-5"
                            }),
                            b.open ? "Geöffnet" : "Geschlossen – öffnen!"
                          ]
                        }),
                        sizeOf(b).floors > 1 && /* @__PURE__ */ jsxs("span", {
                          className: "flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ jsx("button", {
                              type: "button",
                              "aria-label": "Etage runter",
                              disabled: floor <= 0,
                              onClick: () => setFloor(Math.max(0, floor - 1)),
                              className: "pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]",
                              children: /* @__PURE__ */ jsx(ChevronDown, {
                                className: "h-5 w-5"
                              })
                            }),
                            /* @__PURE__ */ jsx("span", {
                              className: "min-w-28 text-center font-black text-[var(--cream)]",
                              children: floorName(floor)
                            }),
                            /* @__PURE__ */ jsx("button", {
                              type: "button",
                              "aria-label": "Etage hoch",
                              disabled: floor >= sizeOf(b).floors - 1,
                              onClick: () => setFloor(Math.min(sizeOf(b).floors - 1, floor + 1)),
                              className: "pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]",
                              children: /* @__PURE__ */ jsx(ChevronUp, {
                                className: "h-5 w-5"
                              })
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsxs("span", {
                          className: "ml-auto flex items-center gap-1",
                          children: [
                            /* @__PURE__ */ jsxs("span", {
                              className: "panel px-2 py-1.5 text-sm font-black",
                              title: "Zoom: Q = raus, E = ran",
                              children: [
                                "Zoom ",
                                Math.round(camRef.current.scale / 64 * 100),
                                "%"
                              ]
                            }),
                            /* @__PURE__ */ jsx("button", {
                              type: "button",
                              "aria-label": "Rauszoomen (Taste Q)",
                              onClick: () => zoomStep(-1),
                              className: "pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]",
                              children: /* @__PURE__ */ jsx(ZoomOut, {
                                className: "h-5 w-5"
                              })
                            }),
                            /* @__PURE__ */ jsx("button", {
                              type: "button",
                              "aria-label": "Reinzoomen (Taste E)",
                              onClick: () => zoomStep(1),
                              className: "pixel-btn bg-[var(--surface-2)] p-2 text-[var(--cream)]",
                              children: /* @__PURE__ */ jsx(ZoomIn, {
                                className: "h-5 w-5"
                              })
                            }),
                            /* @__PURE__ */ jsx("button", {
                              type: "button",
                              onClick: () => {
                                fitCamera();
                                bump();
                              },
                              className: "pixel-btn bg-[var(--surface-2)] px-2.5 py-2 text-sm text-[var(--cream)]",
                              children: "Ansicht"
                            })
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: "pixel-frame relative overflow-hidden bg-black",
                      children: [
                        /* @__PURE__ */ jsx("canvas", {
                          ref: canvasRef,
                          width: VIEW_W,
                          height: VIEW_H,
                          className: "pixel-canvas block h-auto w-full cursor-pointer touch-none bg-black",
                          onPointerDown: (e) => {
                            dragRef.current = { sx: e.clientX, sy: e.clientY, camX: camRef.current.x, camY: camRef.current.y, moved: false };
                          },
                          onPointerMove: (e) => {
                            hoverRef.current = tileFromEvent(e);
                            const drag = dragRef.current;
                            if (drag) {
                              const rect = e.currentTarget.getBoundingClientRect();
                              const dx = (e.clientX - drag.sx) / rect.width * (VIEW_W / camRef.current.scale);
                              const dy = (e.clientY - drag.sy) / rect.height * (VIEW_H / camRef.current.scale);
                              if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6)
                                drag.moved = true;
                              if (drag.moved) {
                                camRef.current.x = drag.camX - dx;
                                camRef.current.y = drag.camY - dy;
                                clampCam();
                              }
                            }
                          },
                          onPointerUp: (e) => {
                            const drag = dragRef.current;
                            dragRef.current = null;
                            if (drag && !drag.moved) {
                              const t = tileFromEvent(e);
                              onCanvasAction(t.x, t.y);
                            }
                          },
                          onPointerLeave: () => {
                            hoverRef.current = null;
                            dragRef.current = null;
                          },
                          onContextMenu: (e) => {
                            e.preventDefault();
                            setTool({ kind: "none" });
                          },
                          "aria-label": "Spielfeld deiner Filiale"
                        }),
                        /* @__PURE__ */ jsx("canvas", {
                          ref: minimapRef,
                          width: 136,
                          height: 88,
                          className: "absolute bottom-2 right-2 cursor-pointer rounded border-2 border-black bg-black/60",
                          "aria-label": "Minimap",
                          onClick: (e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const s = sizeOf(b);
                            camRef.current.x = (e.clientX - rect.left) / rect.width * s.cols - VIEW_W / camRef.current.scale / 2;
                            camRef.current.y = (e.clientY - rect.top) / rect.height * s.rows - VIEW_H / camRef.current.scale / 2;
                            clampCam();
                            bump();
                          }
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: "mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-[var(--cream)]",
                      children: [
                        /* @__PURE__ */ jsxs("span", {
                          children: [
                            "Bestellungen wartend: ",
                            queueCount
                          ]
                        }),
                        /* @__PURE__ */ jsxs("span", {
                          children: [
                            "In Zubereitung: ",
                            cookingCount
                          ]
                        }),
                        /* @__PURE__ */ jsxs("span", {
                          children: [
                            "Attraktivität: ",
                            attractiveness(b)
                          ]
                        }),
                        (countObj(b, "table") === 0 || countObj(b, "device") === 0) && /* @__PURE__ */ jsxs("span", {
                          className: "text-orange-300",
                          children: [
                            "Noch leer: erst Tisch + ",
                            TYPES[b.type].deviceName,
                            " bauen, dann kommen Gäste."
                          ]
                        }),
                        /* @__PURE__ */ jsxs("span", {
                          children: [
                            "Heute verdient: ",
                            fmt(g.dayIncome)
                          ]
                        }),
                        /* @__PURE__ */ jsx("span", {
                          className: "text-stone-400",
                          children: "Q/E = zoomen · WASD = Kamera bewegen"
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx("p", {
                      "aria-live": "polite",
                      className: "panel mt-2 px-3 py-2 font-bold [overflow-wrap:anywhere]",
                      children: message
                    }),
                    /* @__PURE__ */ jsxs("h2", {
                      className: "font-pixel mt-5 flex items-center gap-2 text-[0.8rem] text-[var(--cream)]",
                      children: [
                        /* @__PURE__ */ jsx(Hammer, {
                          className: "h-5 w-5 text-[var(--gold)]"
                        }),
                        " Bau-Shop & Deko"
                      ]
                    }),
                    /* @__PURE__ */ jsx("p", {
                      className: "mt-1 text-sm font-semibold text-stone-300",
                      children: tool.kind === "build" ? `Platziere: ${tool.item === "device" ? TYPES[b.type].deviceName : tool.item === "sign" ? `Schild „${signLabel(tool.sign, g.signDesigns)}“` : itemOf(tool.item).name} auf ${floorName(floor)} – klicke auf ein freies Feld. Rot = geht dort nicht. Esc oder Rechtsklick bricht ab.` : tool.kind === "sell" ? "Verkaufen: Klicke auf ein Objekt, du bekommst die Hälfte zurück." : "Objekt wählen, dann auf ein Feld im Raum klicken."
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: `mt-2 grid max-h-96 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 xl:grid-cols-4 ${tutStep === 1 || tutStep === 2 || tutStep === 6 ? "rounded-md outline outline-4 outline-[var(--gold)]" : ""}`,
                      children: [
                        shopItems.map((item) => {
                          const Icon = item.icon;
                          const selected = tool.kind === "build" && tool.item === item.type;
                          return /* @__PURE__ */ jsxs("button", {
                            type: "button",
                            onClick: () => {
                              setTool(selected ? { kind: "none" } : { kind: "build", item: item.type });
                              beep(520, 0.05);
                            },
                            className: `shop-btn p-2.5 ${selected ? "selected" : ""} ${!canAfford(item.cost) ? "opacity-60" : ""}`,
                            children: [
                              /* @__PURE__ */ jsxs("span", {
                                className: "flex items-center gap-1.5 font-black leading-tight",
                                children: [
                                  /* @__PURE__ */ jsx(Icon, {
                                    className: "h-5 w-5 shrink-0 text-[var(--red)]"
                                  }),
                                  /* @__PURE__ */ jsx("span", {
                                    className: "min-w-0 [overflow-wrap:anywhere]",
                                    children: item.name
                                  })
                                ]
                              }),
                              /* @__PURE__ */ jsx("span", {
                                className: "mt-0.5 block text-xs font-bold text-stone-600",
                                children: item.effect
                              }),
                              /* @__PURE__ */ jsxs("span", {
                                className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                                children: [
                                  /* @__PURE__ */ jsx(Coins, {
                                    className: "h-4 w-4"
                                  }),
                                  " ",
                                  sandbox ? "gratis" : fmt(item.cost),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "ml-auto text-xs font-bold text-stone-500",
                                    children: [
                                      "×",
                                      countObj(b, item.type)
                                    ]
                                  })
                                ]
                              })
                            ]
                          }, item.type);
                        }),
                        /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          onClick: () => {
                            setTool(tool.kind === "sell" ? { kind: "none" } : { kind: "sell" });
                            beep(520, 0.05);
                          },
                          className: `shop-btn p-2.5 ${tool.kind === "sell" ? "selected" : ""}`,
                          children: [
                            /* @__PURE__ */ jsxs("span", {
                              className: "flex items-center gap-1.5 font-black leading-tight",
                              children: [
                                /* @__PURE__ */ jsx(Trash2, {
                                  className: "h-5 w-5 shrink-0 text-[var(--red)]"
                                }),
                                " Verkaufen"
                              ]
                            }),
                            /* @__PURE__ */ jsx("span", {
                              className: "mt-0.5 block text-xs font-bold text-stone-600",
                              children: "Objekt anklicken, halber Preis zurück"
                            }),
                            /* @__PURE__ */ jsx("span", {
                              className: "mt-1 block font-black text-[var(--red-dark)]",
                              children: "Abriss-Modus"
                            })
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsxs("h2", {
                      className: "font-pixel mt-5 flex items-center gap-2 text-[0.8rem] text-[var(--cream)]",
                      children: [
                        /* @__PURE__ */ jsx(Signpost, {
                          className: "h-5 w-5 text-[var(--gold)]"
                        }),
                        " Schilder zum Abtrennen"
                      ]
                    }),
                    /* @__PURE__ */ jsx("p", {
                      className: "mt-1 text-sm font-semibold text-stone-300",
                      children: "Stand-Schilder trennen Küche, Personalbereich, VIP, WC oder Ausgang ab. Gäste laufen nicht hindurch – aber Vorsicht: Tür, Küche und Tische dürfen nicht komplett eingesperrt werden."
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4",
                      children: [
                        SIGN_VARIANTS.map((v) => {
                          const selected = tool.kind === "build" && tool.item === "sign" && tool.sign === v.id;
                          return /* @__PURE__ */ jsxs("button", {
                            type: "button",
                            onClick: () => {
                              setTool(selected ? { kind: "none" } : { kind: "build", item: "sign", sign: v.id });
                              beep(520, 0.05);
                            },
                            className: `shop-btn p-2.5 ${selected ? "selected" : ""} ${!canAfford(v.cost) ? "opacity-60" : ""}`,
                            children: [
                              /* @__PURE__ */ jsx("span", {
                                className: "block border-2 border-black px-1 py-1 text-center font-black leading-tight",
                                style: { background: v.bg, color: v.fg },
                                children: v.lines.join(" ")
                              }),
                              /* @__PURE__ */ jsxs("span", {
                                className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                                children: [
                                  /* @__PURE__ */ jsx(Coins, {
                                    className: "h-4 w-4"
                                  }),
                                  " ",
                                  sandbox ? "gratis" : fmt(v.cost),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "ml-auto text-xs font-bold text-stone-500",
                                    children: [
                                      "×",
                                      b.objects.filter((o) => o.type === "sign" && o.sign === v.id).length
                                    ]
                                  })
                                ]
                              })
                            ]
                          }, v.id);
                        }),
                        /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          onClick: () => setEditor({
                            pixels: Array.from({ length: 16 }, () => ".".repeat(32)),
                            name: `Mein Schild ${g.signDesigns.length + 1}`,
                            color: "R",
                            editId: null
                          }),
                          className: "shop-btn p-2.5",
                          children: [
                            /* @__PURE__ */ jsxs("span", {
                              className: "flex items-center gap-1.5 font-black leading-tight",
                              children: [
                                /* @__PURE__ */ jsx(Sparkles, {
                                  className: "h-5 w-5 shrink-0 text-[var(--red)]"
                                }),
                                /* @__PURE__ */ jsx("span", {
                                  className: "min-w-0 [overflow-wrap:anywhere]",
                                  children: "Leeres Schild bemalen"
                                })
                              ]
                            }),
                            /* @__PURE__ */ jsx("span", {
                              className: "mt-0.5 block text-xs font-bold text-stone-600",
                              children: "Eigenes Design zeichnen (32×16 Pixel)"
                            }),
                            /* @__PURE__ */ jsxs("span", {
                              className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                              children: [
                                /* @__PURE__ */ jsx(Coins, {
                                  className: "h-4 w-4"
                                }),
                                " ",
                                sandbox ? "gratis" : fmt(35),
                                " pro Schild"
                              ]
                            })
                          ]
                        }),
                        g.signDesigns.map((d) => {
                          const selected = tool.kind === "build" && tool.item === "sign" && tool.sign === d.id;
                          return /* @__PURE__ */ jsxs("div", {
                            className: `shop-btn p-2.5 ${selected ? "selected" : ""}`,
                            children: [
                              /* @__PURE__ */ jsxs("button", {
                                type: "button",
                                className: "block w-full text-left",
                                onClick: () => {
                                  setTool(selected ? { kind: "none" } : { kind: "build", item: "sign", sign: d.id });
                                  beep(520, 0.05);
                                },
                                children: [
                                  /* @__PURE__ */ jsx("span", {
                                    className: "block font-black leading-tight [overflow-wrap:anywhere]",
                                    children: d.name
                                  }),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "mt-0.5 block text-xs font-bold text-stone-600",
                                    children: [
                                      "Eigenes Design · ×",
                                      b.objects.filter((o) => o.type === "sign" && o.sign === d.id).length,
                                      " hier"
                                    ]
                                  }),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                                    children: [
                                      /* @__PURE__ */ jsx(Coins, {
                                        className: "h-4 w-4"
                                      }),
                                      " ",
                                      sandbox ? "gratis" : fmt(35)
                                    ]
                                  })
                                ]
                              }),
                              /* @__PURE__ */ jsx("button", {
                                type: "button",
                                onClick: () => setEditor({ pixels: [...d.pixels], name: d.name, color: "R", editId: d.id }),
                                className: "pixel-btn mt-1.5 bg-[var(--panel-2)] px-2 py-1 text-xs",
                                children: "Design bearbeiten"
                              })
                            ]
                          }, d.id);
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsxs("h2", {
                      className: "font-pixel mt-5 flex items-center gap-2 text-[0.8rem] text-[var(--cream)]",
                      children: [
                        /* @__PURE__ */ jsx(Building2, {
                          className: "h-5 w-5 text-[var(--gold)]"
                        }),
                        " Anbauten & Vorräte"
                      ]
                    }),
                    /* @__PURE__ */ jsxs("p", {
                      className: "mt-1 text-sm font-semibold text-stone-300",
                      children: [
                        "Büro links, Abstellkammer rechts ans Gebäude (mit Q rauszoomen oder WASD schwenken, um sie zu sehen).",
                        b.storage > 0 ? ` Abstellkammer: ${b.supplies}/${storageCap(b)} Pakete.` : " Ohne Abstellkammer keine Vorrats-Pakete!"
                      ]
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: "mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3",
                      children: [
                        /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          onClick: () => buyAnnex("office"),
                          className: `shop-btn p-2.5 ${b.office ? "opacity-70" : ""}`,
                          children: [
                            /* @__PURE__ */ jsxs("span", {
                              className: "flex items-center gap-1.5 font-black leading-tight",
                              children: [
                                /* @__PURE__ */ jsx(Briefcase, {
                                  className: "h-5 w-5 shrink-0 text-[var(--red)]"
                                }),
                                /* @__PURE__ */ jsx("span", {
                                  className: "min-w-0 [overflow-wrap:anywhere]",
                                  children: "Büro anbauen"
                                })
                              ]
                            }),
                            /* @__PURE__ */ jsx("span", {
                              className: "mt-0.5 block text-xs font-bold text-stone-600",
                              children: b.office ? "Schon angebaut ✓ Manager arbeitet dort." : "Pflicht für jeden Manager. Schreibtisch, Computer, Aktenschrank."
                            }),
                            /* @__PURE__ */ jsxs("span", {
                              className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                              children: [
                                /* @__PURE__ */ jsx(Coins, {
                                  className: "h-4 w-4"
                                }),
                                " ",
                                b.office ? "fertig" : sandbox ? "gratis" : fmt(400)
                              ]
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          onClick: () => buyAnnex("storage"),
                          className: `shop-btn p-2.5 ${b.storage >= 3 ? "opacity-70" : ""}`,
                          children: [
                            /* @__PURE__ */ jsxs("span", {
                              className: "flex items-center gap-1.5 font-black leading-tight",
                              children: [
                                /* @__PURE__ */ jsx(Package, {
                                  className: "h-5 w-5 shrink-0 text-[var(--red)]"
                                }),
                                /* @__PURE__ */ jsx("span", {
                                  className: "min-w-0 [overflow-wrap:anywhere]",
                                  children: b.storage === 0 ? "Abstellkammer anbauen" : "Abstellkammer ausbauen"
                                })
                              ]
                            }),
                            /* @__PURE__ */ jsx("span", {
                              className: "mt-0.5 block text-xs font-bold text-stone-600",
                              children: b.storage === 0 ? "Lagert Vorrats-Pakete (10 Plätze)." : b.storage >= 3 ? `Maximal ausgebaut: ${b.supplies}/35 Pakete.` : `Jetzt ${b.supplies}/${storageCap(b)} Pakete, Ausbau auf ${[0, 10, 20, 35][b.storage + 1]} Plätze.`
                            }),
                            /* @__PURE__ */ jsxs("span", {
                              className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                              children: [
                                /* @__PURE__ */ jsx(Coins, {
                                  className: "h-4 w-4"
                                }),
                                " ",
                                b.storage >= 3 ? "fertig" : sandbox ? "gratis" : fmt([300, 250, 400][b.storage])
                              ]
                            })
                          ]
                        }),
                        [
                          { count: 1, cost: 40, label: "Kleines Zutaten-Paket" },
                          { count: 3, cost: 100, label: "Mittleres Zutaten-Paket" },
                          { count: 6, cost: 180, label: "Großes Zutaten-Paket" }
                        ].map((p) => /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          onClick: () => buySupplies(p.count, p.cost, p.label),
                          className: `shop-btn p-2.5 ${b.storage === 0 ? "opacity-60" : ""}`,
                          children: [
                            /* @__PURE__ */ jsxs("span", {
                              className: "flex items-center gap-1.5 font-black leading-tight",
                              children: [
                                /* @__PURE__ */ jsx(Package, {
                                  className: "h-5 w-5 shrink-0 text-[var(--red)]"
                                }),
                                /* @__PURE__ */ jsx("span", {
                                  className: "min-w-0 [overflow-wrap:anywhere]",
                                  children: p.label
                                })
                              ]
                            }),
                            /* @__PURE__ */ jsxs("span", {
                              className: "mt-0.5 block text-xs font-bold text-stone-600",
                              children: [
                                p.count,
                                " Paket",
                                p.count > 1 ? "e" : "",
                                " in die Abstellkammer",
                                b.storage === 0 ? " (erst Kammer anbauen!)" : ` (${b.supplies}/${storageCap(b)})`
                              ]
                            }),
                            /* @__PURE__ */ jsxs("span", {
                              className: "mt-1 flex items-center gap-1 font-black text-[var(--red-dark)]",
                              children: [
                                /* @__PURE__ */ jsx(Coins, {
                                  className: "h-4 w-4"
                                }),
                                " ",
                                sandbox ? "gratis" : fmt(p.cost)
                              ]
                            })
                          ]
                        }, p.label))
                      ]
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("aside", {
                  className: "min-w-0",
                  children: [
                    /* @__PURE__ */ jsx("div", {
                      className: "flex flex-wrap gap-1",
                      role: "tablist",
                      "aria-label": "Verwaltung",
                      children: [
                        { id: "branches", label: "Filialen", icon: Building2 },
                        { id: "staff", label: "Personal", icon: Users },
                        { id: "menu", label: "Menü", icon: UtensilsCrossed },
                        { id: "quests", label: "Ziele", icon: Target },
                        { id: "finance", label: "Finanzen", icon: Wallet }
                      ].map((t) => {
                        const Icon = t.icon;
                        const claimable = t.id === "quests" && QUESTS.some((q) => q.value(g) >= q.target && !g.claimed.includes(q.id));
                        return /* @__PURE__ */ jsxs("button", {
                          type: "button",
                          role: "tab",
                          "aria-selected": tab === t.id,
                          onClick: () => {
                            setTab(t.id);
                            beep(520, 0.05);
                          },
                          className: `tab-btn relative flex items-center gap-1.5 px-2.5 py-2 text-sm ${tab === t.id ? "active" : ""} ${t.id === "staff" && tutStep === 5 ? "outline outline-4 outline-[var(--gold)]" : ""}`,
                          children: [
                            /* @__PURE__ */ jsx(Icon, {
                              className: "h-4 w-4"
                            }),
                            " ",
                            t.label,
                            claimable && /* @__PURE__ */ jsx("span", {
                              className: "absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-black bg-[var(--red)]",
                              "aria-label": "Belohnung abholbereit"
                            })
                          ]
                        }, t.id);
                      })
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: "panel-light rounded-tl-none p-3 sm:p-4",
                      children: [
                        tab === "branches" && /* @__PURE__ */ jsxs("div", {
                          children: [
                            /* @__PURE__ */ jsxs("p", {
                              className: "flex items-center gap-1.5 text-sm font-black",
                              children: [
                                /* @__PURE__ */ jsx(Crown, {
                                  className: "h-4 w-4 text-[var(--red)]"
                                }),
                                "Imperium Stufe ",
                                empireLevel(g),
                                " · Gesamtverdienst ",
                                fmt(g.totalEarned)
                              ]
                            }),
                            nextUnlock && !sandbox ? /* @__PURE__ */ jsxs("p", {
                              className: "mt-1 text-sm font-bold text-stone-700",
                              children: [
                                "Nächste Freischaltung: ",
                                /* @__PURE__ */ jsx("strong", {
                                  children: nextUnlock.label
                                }),
                                " ab ",
                                fmt(nextUnlock.need),
                                " Gesamtverdienst (noch ",
                                fmt(Math.max(0, nextUnlock.need - g.totalEarned)),
                                ")."
                              ]
                            }) : /* @__PURE__ */ jsx("p", {
                              className: "mt-1 text-sm font-bold text-stone-700",
                              children: "Alles freigeschaltet – du bist ein echter Imperiums-Boss!"
                            }),
                            /* @__PURE__ */ jsx("ul", {
                              className: "mt-3 max-h-[28rem] space-y-2 overflow-y-auto pr-1",
                              children: g.branches.map((br) => {
                                const Icon = TYPES[br.type].icon;
                                const isActive = br.id === g.activeId;
                                return /* @__PURE__ */ jsxs("li", {
                                  className: `rounded border-2 px-2.5 py-2 ${isActive ? "border-[var(--red)] bg-[#ffd968]/60" : "border-black/60 bg-white/50"}`,
                                  children: [
                                    /* @__PURE__ */ jsxs("div", {
                                      className: "flex items-start gap-2",
                                      children: [
                                        /* @__PURE__ */ jsx(Icon, {
                                          className: "mt-1 h-6 w-6 shrink-0 text-[var(--red)]"
                                        }),
                                        /* @__PURE__ */ jsxs("span", {
                                          className: "min-w-0 flex-1",
                                          children: [
                                            /* @__PURE__ */ jsx("input", {
                                              value: br.name,
                                              "aria-label": "Filialname",
                                              onChange: (e) => {
                                                br.name = e.target.value.slice(0, 40);
                                                bump();
                                              },
                                              className: "w-full min-w-0 rounded border-2 border-black/40 bg-white/70 px-1.5 py-0.5 font-black"
                                            }),
                                            /* @__PURE__ */ jsxs("span", {
                                              className: "mt-0.5 block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]",
                                              children: [
                                                TYPES[br.type].name,
                                                " · ",
                                                sizeOf(br).name,
                                                " · ",
                                                sizeOf(br).floors,
                                                " Etage",
                                                sizeOf(br).floors > 1 ? "n" : "",
                                                " ·",
                                                " ",
                                                br.ratingCount ? `${branchRating(br).toFixed(1).replace(".", ",")} Sterne` : "keine Sterne",
                                                " · Attraktivität ",
                                                attractiveness(br)
                                              ]
                                            }),
                                            /* @__PURE__ */ jsxs("span", {
                                              className: "block text-xs font-bold text-stone-600",
                                              children: [
                                                "Personal: ",
                                                br.staff.cook,
                                                " Koch, ",
                                                br.staff.waiter,
                                                " Kellner, ",
                                                br.staff.manager,
                                                " Manager, ",
                                                br.staff.security || 0,
                                                " Security · Einnahmen ",
                                                fmt(br.earned)
                                              ]
                                            }),
                                            /* @__PURE__ */ jsxs("span", {
                                              className: "block text-xs font-bold text-stone-600",
                                              children: [
                                                br.office ? "Büro ✓" : "Kein Büro",
                                                " · ",
                                                br.storage > 0 ? `Abstellkammer: ${br.supplies}/${storageCap(br)} Pakete` : "Keine Abstellkammer"
                                              ]
                                            }),
                                            /* @__PURE__ */ jsx("span", {
                                              className: `block text-xs font-black ${br.id !== g.activeId && br.open && br.staff.manager === 0 ? "text-[var(--red-dark)]" : "text-[var(--green)]"}`,
                                              children: branchStatus(br)
                                            })
                                          ]
                                        })
                                      ]
                                    }),
                                    /* @__PURE__ */ jsxs("div", {
                                      className: "mt-2 flex flex-wrap gap-1.5",
                                      children: [
                                        !isActive && /* @__PURE__ */ jsxs("button", {
                                          type: "button",
                                          onClick: () => switchBranch(br.id),
                                          className: "pixel-btn flex items-center gap-1 bg-[var(--green)] px-2.5 py-1.5 text-sm text-white",
                                          children: [
                                            /* @__PURE__ */ jsx(MapPin, {
                                              className: "h-4 w-4"
                                            }),
                                            " Hierhin wechseln"
                                          ]
                                        }),
                                        br.size < 4 && /* @__PURE__ */ jsxs("button", {
                                          type: "button",
                                          onClick: () => upgradeBranch(br),
                                          className: "pixel-btn flex items-center gap-1 bg-[var(--gold)] px-2.5 py-1.5 text-sm text-[var(--ink)]",
                                          children: [
                                            /* @__PURE__ */ jsx(TrendingUp, {
                                              className: "h-4 w-4"
                                            }),
                                            "Ausbau: ",
                                            SIZES[br.size + 1].name,
                                            sizeUnlocked(g, br.size + 1) ? ` (${sandbox ? "gratis" : fmt(SIZES[br.size + 1].cost - SIZES[br.size].cost)})` : ` (ab ${fmt(SIZES[br.size + 1].unlock)})`
                                          ]
                                        }),
                                        /* @__PURE__ */ jsx("button", {
                                          type: "button",
                                          onClick: () => {
                                            br.open = !br.open;
                                            setMessage(`„${br.name}“ ist jetzt ${br.open ? "geöffnet" : "geschlossen"}.`);
                                            bump();
                                          },
                                          className: "pixel-btn bg-[var(--panel-2)] px-2.5 py-1.5 text-sm",
                                          children: br.open ? "Schließen" : "Öffnen"
                                        })
                                      ]
                                    })
                                  ]
                                }, br.id);
                              })
                            }),
                            /* @__PURE__ */ jsx("h3", {
                              className: "mt-4 font-black",
                              children: "Neue Filiale kaufen"
                            }),
                            /* @__PURE__ */ jsx("p", {
                              className: "text-xs font-bold text-stone-600",
                              children: "Typ und Größe wählen. Ohne Manager verdient sie nur, wenn du selbst dort bist!"
                            }),
                            /* @__PURE__ */ jsx("div", {
                              className: "mt-2 flex flex-wrap gap-1.5",
                              children: TYPE_KEYS.map((t) => {
                                const Icon = TYPES[t].icon;
                                const unlocked = typeUnlocked(g, t);
                                return /* @__PURE__ */ jsxs("button", {
                                  type: "button",
                                  onClick: () => setBuyType(t),
                                  className: `pixel-btn flex items-center gap-1 px-2 py-1.5 text-sm ${buyType === t ? "bg-[var(--gold)]" : "bg-[var(--panel-2)]"} ${unlocked ? "" : "opacity-60"}`,
                                  children: [
                                    /* @__PURE__ */ jsx(Icon, {
                                      className: "h-4 w-4"
                                    }),
                                    " ",
                                    TYPES[t].name,
                                    !unlocked && /* @__PURE__ */ jsxs("span", {
                                      className: "text-xs",
                                      children: [
                                        "ab ",
                                        fmt(TYPES[t].unlock)
                                      ]
                                    })
                                  ]
                                }, t);
                              })
                            }),
                            /* @__PURE__ */ jsx("div", {
                              className: "mt-2 flex flex-wrap gap-1.5",
                              children: SIZES.map((sz, i) => {
                                if (i === 0)
                                  return null;
                                const unlocked = sizeUnlocked(g, i);
                                return /* @__PURE__ */ jsxs("button", {
                                  type: "button",
                                  onClick: () => setBuySize(i),
                                  className: `pixel-btn px-2 py-1.5 text-sm ${buySize === i ? "bg-[var(--gold)]" : "bg-[var(--panel-2)]"} ${unlocked ? "" : "opacity-60"}`,
                                  children: [
                                    sz.name,
                                    sz.floors > 1 ? ` (${sz.floors} Etagen)` : "",
                                    !unlocked && /* @__PURE__ */ jsxs("span", {
                                      className: "text-xs",
                                      children: [
                                        " ab ",
                                        fmt(sz.unlock)
                                      ]
                                    })
                                  ]
                                }, sz.name);
                              })
                            }),
                            /* @__PURE__ */ jsxs("button", {
                              type: "button",
                              onClick: buyBranch,
                              className: "pixel-btn mt-3 flex w-full items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white",
                              children: [
                                /* @__PURE__ */ jsx(Building2, {
                                  className: "h-5 w-5"
                                }),
                                TYPES[buyType].name,
                                " kaufen (",
                                sandbox ? "gratis" : fmt(300 + SIZES[buySize].cost + TYPES[buyType].premium),
                                ")"
                              ]
                            })
                          ]
                        }),
                        tab === "staff" && /* @__PURE__ */ jsxs("div", {
                          children: [
                            /* @__PURE__ */ jsxs("p", {
                              className: "text-sm font-bold text-stone-700",
                              children: [
                                "Personal für „",
                                b.name,
                                "“. Lohn wird jede Nacht für alle Filialen abgezogen.",
                                b.staff.cook === 0 && " Ohne Koch kochst du selbst (sehr langsam).",
                                b.staff.waiter === 0 && " Ohne Kellner bedienst du selbst (sehr langsam)."
                              ]
                            }),
                            /* @__PURE__ */ jsx("ul", {
                              className: "mt-3 space-y-2",
                              children: [
                                { role: "cook", name: "Koch", icon: ChefHat, desc: `Kocht am ${TYPES[b.type].deviceName}. Mehr Köche = mehr Gerichte parallel.` },
                                { role: "waiter", name: "Kellner", icon: Users, desc: "Holt Gäste an der Tür ab, nimmt Bestellungen auf, serviert und kassiert." },
                                { role: "manager", name: "Manager", icon: Briefcase, desc: b.office ? "Arbeitet im Büro und leitet diese Filiale mit ca. 60 % Effizienz, wenn du woanders bist. Ohne Manager: 0 €!" : "Braucht ein Büro! Erst Büro anbauen (unter dem Bau-Shop). Leitet die Filiale, wenn du woanders bist." },
                                { role: "security", name: "Security", icon: Shield, desc: "Patrouilliert an der Eingangstür und verscheucht den Vielfraß, bevor er alle Zutaten aufisst." }
                              ].map((r) => {
                                const Icon = r.icon;
                                return /* @__PURE__ */ jsxs("li", {
                                  className: "rounded border-2 border-black/60 bg-white/50 px-2.5 py-2",
                                  children: [
                                    /* @__PURE__ */ jsxs("div", {
                                      className: "flex items-start gap-2",
                                      children: [
                                        /* @__PURE__ */ jsx(Icon, {
                                          className: "mt-0.5 h-6 w-6 shrink-0 text-[var(--red)]"
                                        }),
                                        /* @__PURE__ */ jsxs("span", {
                                          className: "min-w-0 flex-1",
                                          children: [
                                            /* @__PURE__ */ jsxs("span", {
                                              className: "block font-black",
                                              children: [
                                                r.name,
                                                " × ",
                                                b.staff[r.role]
                                              ]
                                            }),
                                            /* @__PURE__ */ jsx("span", {
                                              className: "block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]",
                                              children: r.desc
                                            }),
                                            /* @__PURE__ */ jsxs("span", {
                                              className: "block text-xs font-black text-[var(--red-dark)]",
                                              children: [
                                                "Lohn ",
                                                sandbox ? "0 € (Sandbox)" : `${fmt(WAGES[r.role])}/Tag`,
                                                " · Einstellung ",
                                                sandbox ? "gratis" : fmt(HIRE_FEE[r.role])
                                              ]
                                            })
                                          ]
                                        })
                                      ]
                                    }),
                                    /* @__PURE__ */ jsxs("div", {
                                      className: "mt-2 flex gap-1.5",
                                      children: [
                                        /* @__PURE__ */ jsxs("button", {
                                          type: "button",
                                          onClick: () => hire(r.role),
                                          className: "pixel-btn flex flex-1 items-center justify-center gap-1 bg-[var(--green)] px-2 py-1.5 text-sm text-white",
                                          children: [
                                            /* @__PURE__ */ jsx(Plus, {
                                              className: "h-4 w-4"
                                            }),
                                            " Anstellen"
                                          ]
                                        }),
                                        /* @__PURE__ */ jsxs("button", {
                                          type: "button",
                                          onClick: () => fire(r.role),
                                          disabled: b.staff[r.role] <= 0,
                                          className: "pixel-btn flex flex-1 items-center justify-center gap-1 bg-[var(--panel-2)] px-2 py-1.5 text-sm",
                                          children: [
                                            /* @__PURE__ */ jsx(Minus, {
                                              className: "h-4 w-4"
                                            }),
                                            " Entlassen"
                                          ]
                                        })
                                      ]
                                    })
                                  ]
                                }, r.role);
                              })
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              className: "mt-3 font-black",
                              children: [
                                "Lohn gesamt (alle Filialen): ",
                                sandbox ? "0 €" : `${fmt(totalWages)}/Tag`
                              ]
                            })
                          ]
                        }),
                        tab === "menu" && /* @__PURE__ */ jsxs("div", {
                          children: [
                            /* @__PURE__ */ jsxs("p", {
                              className: "text-sm font-bold text-stone-700",
                              children: [
                                "Speisekarte der ",
                                TYPES[b.type].name,
                                " „",
                                b.name,
                                "“. Höhere Preise = mehr Gewinn, aber weniger Gäste."
                              ]
                            }),
                            /* @__PURE__ */ jsx("ul", {
                              className: "mt-3 space-y-2",
                              children: TYPES[b.type].dishes.map((d) => /* @__PURE__ */ jsxs("li", {
                                className: "flex items-center gap-2 rounded border-2 border-black/60 bg-white/50 px-2.5 py-2",
                                children: [
                                  /* @__PURE__ */ jsx("span", {
                                    className: "h-6 w-6 shrink-0 rounded-full border-2 border-black/50",
                                    style: { background: d.color },
                                    "aria-hidden": true
                                  }),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      /* @__PURE__ */ jsx("span", {
                                        className: "block font-black leading-tight",
                                        children: d.name
                                      }),
                                      /* @__PURE__ */ jsx("span", {
                                        className: "block text-xs font-bold text-stone-600 [overflow-wrap:anywhere]",
                                        children: d.desc
                                      })
                                    ]
                                  }),
                                  /* @__PURE__ */ jsx("button", {
                                    type: "button",
                                    "aria-label": `${d.name} günstiger`,
                                    onClick: () => {
                                      b.prices[d.name] = clamp((b.prices[d.name] ?? d.price) - 1, 2, 40);
                                      beep(440, 0.05);
                                      bump();
                                    },
                                    className: "pixel-btn shrink-0 bg-[var(--panel-2)] p-1.5",
                                    children: /* @__PURE__ */ jsx(Minus, {
                                      className: "h-4 w-4"
                                    })
                                  }),
                                  /* @__PURE__ */ jsx("span", {
                                    className: "w-14 shrink-0 text-center font-black",
                                    children: fmt(b.prices[d.name] ?? d.price)
                                  }),
                                  /* @__PURE__ */ jsx("button", {
                                    type: "button",
                                    "aria-label": `${d.name} teurer`,
                                    onClick: () => {
                                      b.prices[d.name] = clamp((b.prices[d.name] ?? d.price) + 1, 2, 40);
                                      beep(660, 0.05);
                                      bump();
                                    },
                                    className: "pixel-btn shrink-0 bg-[var(--panel-2)] p-1.5",
                                    children: /* @__PURE__ */ jsx(Plus, {
                                      className: "h-4 w-4"
                                    })
                                  })
                                ]
                              }, d.name))
                            })
                          ]
                        }),
                        tab === "quests" && /* @__PURE__ */ jsx("ul", {
                          className: "space-y-2",
                          children: QUESTS.map((q) => {
                            const claimed = g.claimed.includes(q.id);
                            const done = q.value(g) >= q.target;
                            const frac = clamp(q.value(g) / q.target, 0, 1);
                            return /* @__PURE__ */ jsx("li", {
                              className: `rounded border-2 border-black/60 px-2.5 py-2 ${claimed ? "bg-stone-300/70 opacity-70" : "bg-white/50"}`,
                              children: /* @__PURE__ */ jsxs("div", {
                                className: "flex items-start gap-2",
                                children: [
                                  /* @__PURE__ */ jsx(Target, {
                                    className: `mt-0.5 h-5 w-5 shrink-0 ${done ? "text-[var(--green)]" : "text-[var(--red)]"}`
                                  }),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      /* @__PURE__ */ jsx("span", {
                                        className: "block font-black leading-tight [overflow-wrap:anywhere]",
                                        children: q.label
                                      }),
                                      /* @__PURE__ */ jsxs("span", {
                                        className: "block text-xs font-bold text-stone-600",
                                        children: [
                                          q.format(g),
                                          " · Belohnung ",
                                          fmt(q.reward)
                                        ]
                                      }),
                                      /* @__PURE__ */ jsx("span", {
                                        className: "mt-1.5 block h-3 overflow-hidden rounded border-2 border-black bg-black/20",
                                        children: /* @__PURE__ */ jsx("span", {
                                          className: "block h-full bg-[var(--green)]",
                                          style: { width: `${frac * 100}%` }
                                        })
                                      })
                                    ]
                                  }),
                                  claimed ? /* @__PURE__ */ jsxs("span", {
                                    className: "flex shrink-0 items-center gap-1 font-black text-stone-600",
                                    children: [
                                      /* @__PURE__ */ jsx(Check, {
                                        className: "h-4 w-4"
                                      }),
                                      " Fertig"
                                    ]
                                  }) : /* @__PURE__ */ jsxs("button", {
                                    type: "button",
                                    onClick: () => claimQuest(q),
                                    disabled: !done,
                                    className: "pixel-btn shrink-0 bg-[var(--gold)] px-2.5 py-1.5 text-sm text-[var(--ink)]",
                                    children: [
                                      "+",
                                      fmt(q.reward)
                                    ]
                                  })
                                ]
                              })
                            }, q.id);
                          })
                        }),
                        tab === "finance" && /* @__PURE__ */ jsxs("div", {
                          className: "space-y-2 font-bold",
                          children: [
                            /* @__PURE__ */ jsxs("p", {
                              className: "flex items-center gap-2 font-black",
                              children: [
                                /* @__PURE__ */ jsx(Wallet, {
                                  className: "h-5 w-5 text-[var(--red)]"
                                }),
                                " Finanzen"
                              ]
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              children: [
                                "Kontostand: ",
                                sandbox ? "∞ € (Sandbox)" : fmt(g.money)
                              ]
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              children: [
                                "Einnahmen heute: ",
                                fmt(g.dayIncome)
                              ]
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              children: [
                                "Lohn heute Nacht: ",
                                sandbox ? "0 €" : fmt(totalWages),
                                " · Miete: ",
                                sandbox ? "0 €" : fmt(totalRent)
                              ]
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              className: g.dayIncome - totalWages - totalRent >= 0 ? "text-[var(--green)]" : "text-[var(--red-dark)]",
                              children: [
                                "Gewinn heute bisher: ",
                                fmt(g.dayIncome - (sandbox ? 0 : totalWages + totalRent))
                              ]
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              className: "rounded border-2 border-black/50 bg-white/50 px-2.5 py-2 text-sm [overflow-wrap:anywhere]",
                              children: [
                                "Letzter Tag: ",
                                g.lastFinance
                              ]
                            }),
                            /* @__PURE__ */ jsx("ul", {
                              className: "space-y-1.5",
                              children: g.branches.map((br) => /* @__PURE__ */ jsxs("li", {
                                className: "rounded border-2 border-black/50 bg-white/50 px-2.5 py-1.5 text-sm",
                                children: [
                                  /* @__PURE__ */ jsx("span", {
                                    className: "font-black [overflow-wrap:anywhere]",
                                    children: br.name
                                  }),
                                  /* @__PURE__ */ jsxs("span", {
                                    className: "block text-xs font-bold text-stone-600",
                                    children: [
                                      "Einnahmen ",
                                      fmt(br.earned),
                                      " · Lohn ",
                                      fmt(wagesOf(br)),
                                      "/Tag · Miete ",
                                      fmt(rentOf(br)),
                                      "/Tag"
                                    ]
                                  }),
                                  /* @__PURE__ */ jsx("span", {
                                    className: "block text-xs font-black",
                                    children: branchStatus(br)
                                  })
                                ]
                              }, br.id))
                            }),
                            /* @__PURE__ */ jsxs("p", {
                              className: "text-sm text-stone-700",
                              children: [
                                "Bilanz gesamt: ",
                                g.customersServed,
                                " Gäste glücklich, ",
                                g.lost,
                                " gegangen, ",
                                g.served,
                                " Gerichte serviert, ",
                                fmt(g.totalEarned),
                                " verdient."
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsxs("div", {
                      className: "panel mt-4 p-3 sm:p-4",
                      children: [
                        /* @__PURE__ */ jsx("h2", {
                          className: "font-pixel text-[0.75rem]",
                          children: `Spielstand (${sandbox ? "Sandbox" : "Kampagne"})`
                        }),
                        /* @__PURE__ */ jsxs("div", {
                          className: "mt-3 flex flex-wrap gap-2",
                          children: [
                            /* @__PURE__ */ jsxs("button", {
                              type: "button",
                              onClick: () => void saveGame(),
                              disabled: saving,
                              className: "pixel-btn flex items-center gap-1.5 bg-[var(--green)] px-3 py-2 text-sm text-white",
                              children: [
                                /* @__PURE__ */ jsx(Save, {
                                  className: "h-4 w-4"
                                }),
                                " ",
                                saving ? "Speichert …" : "Speichern"
                              ]
                            }),
                            /* @__PURE__ */ jsxs("button", {
                              type: "button",
                              onClick: () => setPaused(true),
                              className: "pixel-btn flex items-center gap-1.5 bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--cream)]",
                              children: [
                                /* @__PURE__ */ jsx(Pause, {
                                  className: "h-4 w-4"
                                }),
                                " Pause-Menü"
                              ]
                            })
                          ]
                        }),
                        saveStatus && /* @__PURE__ */ jsx("p", {
                          className: "mt-2 text-sm font-bold text-stone-300 [overflow-wrap:anywhere]",
                          children: saveStatus
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          ]
        }),
        rt.event && /* @__PURE__ */ jsx("div", {
          className: "fixed inset-x-0 bottom-0 z-40 px-3 pb-3",
          children: /* @__PURE__ */ jsxs("div", {
            className: "panel-light mx-auto w-full max-w-xl border-[var(--red)] p-4",
            role: "alertdialog",
            "aria-label": "Notfall",
            children: [
              /* @__PURE__ */ jsxs("p", {
                className: "flex items-center gap-2 font-black text-[var(--red-dark)]",
                children: [
                  /* @__PURE__ */ jsx(TriangleAlert, {
                    className: "h-6 w-6 shrink-0"
                  }),
                  "Notfall: ",
                  rt.event.title,
                  rt.event.state === "repairing" && /* @__PURE__ */ jsxs("span", {
                    className: "text-[var(--green)]",
                    children: [
                      "– ",
                      rt.event.firm,
                      " arbeitet … noch ",
                      Math.ceil(rt.event.t),
                      " s"
                    ]
                  }),
                  rt.event.state === "ignored" && /* @__PURE__ */ jsxs("span", {
                    children: [
                      "– ignoriert, noch ",
                      Math.ceil(rt.event.t),
                      " s Schaden"
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx("p", {
                className: "mt-1 font-semibold [overflow-wrap:anywhere]",
                children: rt.event.desc
              }),
              rt.event.state === "open" && /* @__PURE__ */ jsxs("div", {
                className: "mt-3 flex flex-wrap gap-2",
                children: [
                  /* @__PURE__ */ jsxs("button", {
                    type: "button",
                    onClick: () => resolveEvent(true),
                    className: "pixel-btn flex flex-1 items-center justify-center gap-2 bg-[var(--green)] px-3 py-2.5 text-white",
                    children: [
                      /* @__PURE__ */ jsx(Wrench, {
                        className: "h-5 w-5"
                      }),
                      " ",
                      rt.event.firm,
                      " beauftragen (",
                      sandbox ? "gratis" : fmt(rt.event.cost),
                      ", ca. ",
                      rt.event.dur,
                      " s)"
                    ]
                  }),
                  /* @__PURE__ */ jsx("button", {
                    type: "button",
                    onClick: () => resolveEvent(false),
                    className: "pixel-btn bg-[var(--panel-2)] px-3 py-2.5",
                    children: "Ignorieren (Sterne sinken!)"
                  })
                ]
              })
            ]
          })
        }),
        travel && /* @__PURE__ */ jsx("div", {
          className: "fixed inset-0 z-50 overflow-y-auto bg-black/80 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]",
          onClick: () => finishTravel(),
          role: "dialog",
          "aria-label": "Wechsel zur nächsten Filiale",
          children: /* @__PURE__ */ jsx("div", {
            className: "flex min-h-full items-center justify-center",
            children: /* @__PURE__ */ jsxs("div", {
              className: "w-full max-w-4xl",
              children: [
                /* @__PURE__ */ jsxs("p", {
                  className: "font-pixel mb-3 text-center text-[clamp(0.7rem,3vw,1rem)] leading-relaxed text-[var(--cream)] [overflow-wrap:anywhere]",
                  children: [
                    "Wechsel zu „",
                    travel.name,
                    "“ …"
                  ]
                }),
                /* @__PURE__ */ jsx("div", {
                  className: "pixel-frame overflow-hidden bg-black",
                  children: /* @__PURE__ */ jsx("canvas", {
                    ref: travelCanvasRef,
                    width: 960,
                    height: 560,
                    className: "pixel-canvas block h-auto w-full bg-black",
                    "aria-label": "Kamera zoomt raus, fliegt über die Stadtkarte und zoomt in die neue Filiale"
                  })
                }),
                /* @__PURE__ */ jsx("p", {
                  className: "mt-3 text-center font-bold text-stone-300",
                  children: "Klicken oder Taste drücken zum Überspringen"
                })
              ]
            })
          })
        }),
        editor && /* @__PURE__ */ jsx("div", {
          className: "fixed inset-0 z-50 overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]",
          children: /* @__PURE__ */ jsx("div", {
            className: "flex min-h-full items-center justify-center",
            children: /* @__PURE__ */ jsxs("div", {
              className: "panel-light w-full max-w-2xl p-4 sm:p-6",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "Schild bemalen",
              children: [
                /* @__PURE__ */ jsxs("div", {
                  className: "flex items-start gap-3",
                  children: [
                    /* @__PURE__ */ jsx("h2", {
                      className: "font-pixel flex-1 text-[0.85rem] leading-relaxed",
                      children: "Schild bemalen"
                    }),
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": "Editor schließen",
                      onClick: () => setEditor(null),
                      className: "pixel-btn shrink-0 bg-[var(--red)] p-1.5 text-white",
                      children: /* @__PURE__ */ jsx(X, {
                        className: "h-5 w-5"
                      })
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("p", {
                  className: "mt-2 text-sm font-bold text-stone-700",
                  children: [
                    "Male dein eigenes Schild (32×16 Pixel). Danach klickst du in der Filiale auf ein Feld, um es aufzustellen (",
                    sandbox ? "gratis" : fmt(35),
                    " pro Schild). Das Design bleibt im Spielstand gespeichert."
                  ]
                }),
                /* @__PURE__ */ jsxs("label", {
                  className: "mt-3 block font-black",
                  children: [
                    "Name des Schilds",
                    /* @__PURE__ */ jsx("input", {
                      value: editor.name,
                      maxLength: 30,
                      onChange: (e) => setEditor({ ...editor, name: e.target.value }),
                      className: "mt-1 w-full rounded border-2 border-black/50 bg-white/70 px-2 py-1.5 font-black"
                    })
                  ]
                }),
                /* @__PURE__ */ jsx("div", {
                  className: "mt-3 grid touch-none grid-cols-[repeat(32,minmax(0,1fr))] border-[3px] border-black bg-[#f7ead0]",
                  onPointerUp: () => {
                    paintRef.current = false;
                  },
                  onPointerLeave: () => {
                    paintRef.current = false;
                  },
                  children: editor.pixels.map((row, yy) => row.split("").map((ch, xx) => /* @__PURE__ */ jsx("button", {
                    type: "button",
                    "aria-label": `Pixel ${xx + 1}, ${yy + 1}`,
                    className: "aspect-square border border-black/10",
                    style: { background: PIX_PALETTE[ch] ?? "transparent" },
                    onPointerDown: (e) => {
                      e.preventDefault();
                      paintRef.current = true;
                      setEditor((ed) => {
                        if (!ed)
                          return ed;
                        const pixels = ed.pixels.map((r, j) => j === yy ? r.slice(0, xx) + ed.color + r.slice(xx + 1) : r);
                        return { ...ed, pixels };
                      });
                    },
                    onPointerEnter: () => {
                      if (!paintRef.current)
                        return;
                      setEditor((ed) => {
                        if (!ed)
                          return ed;
                        const pixels = ed.pixels.map((r, j) => j === yy ? r.slice(0, xx) + ed.color + r.slice(xx + 1) : r);
                        return { ...ed, pixels };
                      });
                    }
                  }, `${xx}-${yy}`)))
                }),
                /* @__PURE__ */ jsxs("div", {
                  className: "mt-3 flex flex-wrap items-center gap-1.5",
                  children: [
                    ["K", "R", "G", "Y", "W", "B", "P", "U", "O", "X", "T", "V"].map((ch) => /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": `Farbe ${ch}`,
                      onClick: () => setEditor({ ...editor, color: ch }),
                      className: `h-9 w-9 border-[3px] ${editor.color === ch ? "border-[var(--red)] outline outline-2 outline-black" : "border-black"}`,
                      style: { background: PIX_PALETTE[ch] }
                    }, ch)),
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      onClick: () => setEditor({ ...editor, color: "." }),
                      className: `pixel-btn px-2.5 py-1.5 text-sm ${editor.color === "." ? "bg-[var(--gold)]" : "bg-[var(--panel-2)]"}`,
                      children: "Radierer"
                    }),
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      onClick: () => setEditor({ ...editor, pixels: Array.from({ length: 16 }, () => ".".repeat(32)) }),
                      className: "pixel-btn bg-[var(--panel-2)] px-2.5 py-1.5 text-sm",
                      children: "Alles löschen"
                    })
                  ]
                }),
                /* @__PURE__ */ jsxs("div", {
                  className: "mt-4 flex flex-wrap gap-2",
                  children: [
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => {
                        const name = editor.name.trim() || "Mein Schild";
                        let id = editor.editId;
                        if (id) {
                          const d = g.signDesigns.find((x) => x.id === id);
                          if (d) {
                            d.name = name;
                            d.pixels = [...editor.pixels];
                          }
                        } else {
                          id = `eigen-${Date.now()}`;
                          g.signDesigns.push({ id, name, pixels: [...editor.pixels] });
                        }
                        setEditor(null);
                        setTool({ kind: "build", item: "sign", sign: id });
                        beep(660, 0.08);
                        beep(880, 0.1, 0.08);
                        setMessage(`Schild „${name}“ gespeichert! Klicke jetzt auf ein freies Feld in der Filiale, um es aufzustellen.`);
                        bump();
                      },
                      className: "pixel-btn flex flex-1 items-center justify-center gap-2 bg-[var(--green)] px-4 py-2.5 text-white",
                      children: [
                        /* @__PURE__ */ jsx(Save, {
                          className: "h-5 w-5"
                        }),
                        " Design speichern & aufstellen"
                      ]
                    }),
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      onClick: () => setEditor(null),
                      className: "pixel-btn bg-[var(--panel-2)] px-4 py-2.5",
                      children: "Abbrechen"
                    })
                  ]
                })
              ]
            })
          })
        }),
        paused && /* @__PURE__ */ jsx("div", {
          className: "fixed inset-0 z-50 overflow-y-auto bg-black/70 px-3 pb-6 pt-[max(1rem,var(--safe-area-inset-top))]",
          children: /* @__PURE__ */ jsx("div", {
            className: "flex min-h-full items-center justify-center",
            children: /* @__PURE__ */ jsxs("div", {
              className: "panel-light w-full max-w-lg p-4 sm:p-6",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "Pause-Menü",
              children: [
                /* @__PURE__ */ jsxs("div", {
                  className: "flex items-start gap-3",
                  children: [
                    /* @__PURE__ */ jsx("h2", {
                      className: "font-pixel flex-1 text-[0.9rem] leading-relaxed",
                      children: pauseView === "main" ? "Pause" : pauseView === "settings" ? "Einstellungen" : "Anleitung"
                    }),
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      "aria-label": "Pause-Menü schließen",
                      onClick: () => setPaused(false),
                      className: "pixel-btn shrink-0 bg-[var(--red)] p-1.5 text-white",
                      children: /* @__PURE__ */ jsx(X, {
                        className: "h-5 w-5"
                      })
                    })
                  ]
                }),
                pauseView === "main" && /* @__PURE__ */ jsxs("div", {
                  className: "mt-4 space-y-2.5",
                  children: [
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => setPaused(false),
                      className: "pixel-btn flex w-full items-center gap-2 bg-[var(--green)] px-4 py-3 text-left text-white",
                      children: [
                        /* @__PURE__ */ jsx(Play, {
                          className: "h-5 w-5"
                        }),
                        " Weiter spielen"
                      ]
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => void saveGame(),
                      disabled: saving,
                      className: "pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left",
                      children: [
                        /* @__PURE__ */ jsx(Save, {
                          className: "h-5 w-5"
                        }),
                        " ",
                        saving ? "Speichert …" : `Speichern (${sandbox ? "Sandbox" : "Kampagne"})`
                      ]
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => setPauseView("settings"),
                      className: "pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left",
                      children: [
                        /* @__PURE__ */ jsx(Settings, {
                          className: "h-5 w-5"
                        }),
                        " Einstellungen"
                      ]
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => setPauseView("help"),
                      className: "pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left",
                      children: [
                        /* @__PURE__ */ jsx(HelpCircle, {
                          className: "h-5 w-5"
                        }),
                        " Anleitung"
                      ]
                    }),
                    !sandbox && /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => {
                        g.tutorialDone = false;
                        g.tutorialStep = 0;
                        setTutorialReplay(true);
                        setPaused(false);
                        setMessage("Tutorial erneut – Schritt für Schritt durch die Garage.");
                      },
                      className: "pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left",
                      children: [
                        /* @__PURE__ */ jsx(GraduationCap, {
                          className: "h-5 w-5"
                        }),
                        " Tutorial erneut ansehen"
                      ]
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => {
                        setPaused(false);
                        setMenuView("main");
                        setScreen("menu");
                        loadSaves();
                      },
                      className: "pixel-btn flex w-full items-center gap-2 bg-[var(--panel-2)] px-4 py-3 text-left",
                      children: [
                        /* @__PURE__ */ jsx(Home, {
                          className: "h-5 w-5"
                        }),
                        " Zum Hauptmenü"
                      ]
                    }),
                    /* @__PURE__ */ jsxs("button", {
                      type: "button",
                      onClick: () => {
                        if (!confirmRestart) {
                          setConfirmRestart(true);
                          return;
                        }
                        setConfirmRestart(false);
                        startGame(sandbox ? newSandbox() : newCampaign(), sandbox ? "Neue Sandbox – komplett leere Filiale, baue alles selbst!" : "Neue Kampagne! Willkommen in deiner Garage.");
                      },
                      className: `pixel-btn flex w-full items-center gap-2 px-4 py-3 text-left text-white ${confirmRestart ? "bg-[var(--red)]" : "bg-[#7e5a4a]"}`,
                      children: [
                        /* @__PURE__ */ jsx(RotateCcw, {
                          className: "h-5 w-5"
                        }),
                        confirmRestart ? "Wirklich neu starten? Fortschritt geht verloren!" : sandbox ? "Sandbox neu starten" : "Kampagne neu starten"
                      ]
                    }),
                    saveStatus && /* @__PURE__ */ jsx("p", {
                      className: "text-sm font-bold text-stone-600 [overflow-wrap:anywhere]",
                      children: saveStatus
                    }),
                    /* @__PURE__ */ jsx("p", {
                      className: "text-sm font-bold text-stone-600",
                      children: "Das Spiel ist pausiert, solange dieses Menü offen ist."
                    })
                  ]
                }),
                pauseView === "settings" && /* @__PURE__ */ jsxs("div", {
                  children: [
                    settingsContent,
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      onClick: () => setPauseView("main"),
                      className: "pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white",
                      children: "Zurück"
                    })
                  ]
                }),
                pauseView === "help" && /* @__PURE__ */ jsxs("div", {
                  children: [
                    helpContent,
                    /* @__PURE__ */ jsx("button", {
                      type: "button",
                      onClick: () => setPauseView("main"),
                      className: "pixel-btn mt-4 w-full bg-[var(--green)] px-4 py-2.5 text-white",
                      children: "Zurück"
                    })
                  ]
                })
              ]
            })
          })
        })
      ]
    })
  });
}


const jsx2 = __PizzaJsx;
createRoot(document.getElementById("root")).render(/* @__PURE__ */ jsx2(React.StrictMode, {
  children: /* @__PURE__ */ jsx2(App, {})
}));

})();
