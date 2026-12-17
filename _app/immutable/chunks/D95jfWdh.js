
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="8d8cd675-bfa8-5fdd-9255-e83007ca0dbf")}catch(e){}}();
var e=/^@[^\s:]+:((?:\[[0-9A-Fa-f:.]+\]|[A-Za-z0-9.-]+)(?::\d{1,5})?)$/,t=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function n(t){return e.exec(t.trim())?.[1]?.toLowerCase()??null}function r(e){let n=e.trim();return!n.startsWith(`@`)&&t.test(n)?{kind:`email`,address:n}:{kind:`user`,user:n}}function i(e){return e.trim().toLowerCase().replace(/^https?:\/\//,``).replace(/\/+$/,``)}function a(e,t){return i(e)===t}export{n as i,r as n,a as r,i as t};
//# debugId=8d8cd675-bfa8-5fdd-9255-e83007ca0dbf
