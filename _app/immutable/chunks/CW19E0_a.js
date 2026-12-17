
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="f38bacec-1d65-5a43-baf1-a29fc8381973")}catch(e){}}();
var e=class extends Error{constructor(e){super(`timed out after ${e} ms`),this.name=`TimeoutError`}};function t(t,n){return new Promise((r,i)=>{let a=setTimeout(()=>{i(new e(n))},n);t.then(r,i).finally(()=>{clearTimeout(a)})})}export{t as n,e as t};
//# debugId=f38bacec-1d65-5a43-baf1-a29fc8381973
