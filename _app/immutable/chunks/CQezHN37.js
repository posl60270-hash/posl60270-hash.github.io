
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="64c571b4-2774-5f6b-a27e-e28342593d8c")}catch(e){}}();
import{bt as e}from"./DzevU_aK.js";import{r as t}from"./CpGpVyUM.js";import{n}from"./DVJgYHTV.js";import"./D5H8TNC8.js";import{s as r}from"./DGKnvSDW.js";import{n as i}from"./DIu_o2GM.js";import{i as a,r as o}from"./DkQhub4D.js";import{s}from"./CkJKsmrQ.js";var c=e({current:null});async function l(e){a()&&await o(e).then(()=>!0,e=>(console.debug(`[sable report] opening the bug report link externally failed`,e),!1))||window.open(e,`_blank`,`noopener,noreferrer`)}async function u(e=``){let a=r();if(a===null)return;if(a.kind===`url`){await l(a.url);return}let o=`Sable v26.12.3 on ${await i()}`;c.current={room:a.room,description:[o,e].filter(Boolean).join(`

`)},await t(n(`/(app)/to/[...permalink]`,{permalink:s(a.room)}))}export{u as n,c as t};
//# debugId=64c571b4-2774-5f6b-a27e-e28342593d8c
