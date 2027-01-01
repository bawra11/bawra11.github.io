(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,53189,a=>{"use strict";var b=a.i(43476),c=a.i(71645);a.i(40358);var d=a.i(14446);let e=["GET","POST","PUT","PATCH","DELETE"],f={method:"POST",path:"/orders",request:JSON.stringify({item:"Kathi roll",quantity:2,customer:{email:"riya@example.com"}},null,2),status:201,body:JSON.stringify({id:1042,item:"Kathi roll",quantity:2,status:"cooking"},null,2),errors:[{id:1,status:401,body:JSON.stringify({error:"Sign in first."},null,2),when:{where:"header",field:"authorization",test:"missing",value:""}},{id:2,status:400,body:JSON.stringify({error:"Which item?",field:"item"},null,2),when:{where:"body",field:"item",test:"missing",value:""}},{id:3,status:422,body:JSON.stringify({error:"Ten at most.",field:"quantity"},null,2),when:{where:"body",field:"quantity",test:"above",value:"10"}},{id:4,status:500,body:JSON.stringify({error:"The kitchen is on fire."},null,2),when:{where:"body",field:"coupon",test:"is",value:"CRASH"}}]},g=a=>"POST"===a||"PUT"===a||"PATCH"===a,h=a=>204!==a&&205!==a,i=a=>a.replace(/\/$/,"").split("/").slice(1),j=a=>i(a).filter(a=>a.startsWith(":")).map(a=>a.slice(1)),k=/^(?!\.\.?$)(?:[A-Za-z0-9._~-]+|:[A-Za-z_][A-Za-z0-9_]*)$/,l=/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,m=a=>a.length>1e5?"That's over 100,000 characters. Trim it down.":null;function n(a){if(m(a))return m(a);if(!a.trim())return null;try{return JSON.parse(a),null}catch(e){let{message:b}=e,c=/ at position (\d+)$/.exec(b),d=/(?:\(line (\d+) column \d+\)|at line (\d+) column \d+ of the JSON data)$/.exec(b)?.slice(1).find(Boolean)??(c&&a.slice(0,Number(c[1])).split("\n").length);return d?`This isn't JSON. Look near line ${d}.`:"This isn't JSON. Look for a missing quote, comma or bracket."}}let o=a=>{try{return decodeURIComponent(a)}catch{return a}},p=a=>null==a||""===a||"object"==typeof a&&0===Object.keys(a).length,q=a=>"number"==typeof a?a:"string"==typeof a&&a.trim()?Number(a):0/0,r=(a,b)=>"number"==typeof a?a===q(b):"object"!=typeof a&&void 0!==a&&String(a)===b;function s({test:a,value:b},c){switch(a){case"missing":return p(c);case"there":return!p(c);case"is":return r(c,b);case"not":return!r(c,b);case"above":return q(c)>q(b);case"below":return q(c)<q(b)}}let t={missing:"is missing or empty",there:"is there",is:"is",not:"is not",above:"is above",below:"is below"},u={body:"the body",query:"the query",header:"the headers",path:"the path"};function v({method:a,path:b,request:c,errors:d}){let e=a=>{let b=new Map;for(let{when:c}of d){if(c?.where!==a||"missing"!==c.test&&"not"!==c.test)continue;let d=c.field.trim(),e="header"===a?d.toLowerCase():d;d&&("not"===c.test||!b.has(e))&&b.set(e,[d,"not"===c.test?c.value:"test"])}return[...b.values()]},f=String(new URLSearchParams(e("query")));return{url:`/${i(b).map(a=>{var b;let c;return a.startsWith(":")?(b=a.slice(1),c=d.flatMap(({when:a})=>a?.where==="path"&&a.field.trim()===b?[a]:[]),encodeURIComponent(([...Array.from({length:21},(a,b)=>String(b+1)),...c.map(a=>a.value).filter(Boolean)].find(a=>!c.some(b=>s(b,a)))??"1").replace(/\p{Surrogate}/gu,"�"))):a}).join("/")}${f&&`?${f}`}`,headers:e("header").map(a=>a.join(": ")).join("\n"),body:g(a)?c:""}}let w=new Set(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","server","user-agent"]);var x=a.i(2238);let y={autoComplete:"off",autoCapitalize:"none",autoCorrect:"off",spellCheck:!1};function z({label:a,value:d,onChange:e,wrong:f,most:g,rows:h,list:i,digits:j}){let k=(0,c.useId)(),l={...y,value:d,maxLength:g,"aria-invalid":!!f,"aria-describedby":`${k}-wrong`};return(0,b.jsxs)("div",{className:x.default.field,children:[(0,b.jsxs)("label",{children:[a,h?(0,b.jsx)("textarea",{...l,rows:h,onChange:a=>e(a.target.value)}):(0,b.jsx)("input",{...l,inputMode:j?"numeric":void 0,list:i?.length?`${k}-list`:void 0,onChange:a=>e(a.target.value)})]}),!!i?.length&&(0,b.jsx)("datalist",{id:`${k}-list`,children:i.map(a=>(0,b.jsx)("option",{value:a},a))}),(0,b.jsx)(B,{id:`${k}-wrong`,children:f})]})}let A=({label:a,value:c,onChange:d,wrong:e})=>(0,b.jsx)(z,{label:a,digits:!0,most:3,value:Number.isNaN(c)?"":String(c),wrong:e,onChange:a=>{let b=a.replace(/\D/g,"");d(b?Number(b):0/0)}}),B=({id:a,children:c})=>(0,b.jsx)("p",{id:a,role:"alert",className:x.default.wrong,children:c}),C=(a,b)=>a.find(a=>a.at===b)?.says;function D({error:a,place:e,last:f,wrong:g,names:h,onChange:i,onMove:j,onRemove:k}){let l,m=(0,c.useId)(),[n,o]=(0,c.useState)(a.when??{where:"body",field:"",test:"missing",value:""}),{when:p}=a,q=`errors.${e}`,r=C(g,`${q}.where`),s=b=>{let c={...p??n,...b};o(c),i({...a,when:c})};return(0,b.jsxs)("fieldset",{className:x.default.card,"data-error":a.id,tabIndex:-1,children:[(0,b.jsx)("legend",{children:(0,b.jsx)(d.Word,{k:"ma.error",values:{n:e+1},children:"Error {n}"})}),(0,b.jsxs)("div",{className:x.default.row,children:[(0,b.jsx)("div",{className:x.default.short,children:(0,b.jsx)(A,{label:(0,b.jsx)(d.Word,{k:"ma.status",children:"Status"}),value:a.status,wrong:C(g,`${q}.status`),onChange:b=>i({...a,status:b})})}),(0,b.jsxs)("div",{className:x.default.field,children:[(0,b.jsxs)("label",{children:[(0,b.jsx)(d.Word,{k:"ma.rule",children:"Answer with this"}),(0,b.jsxs)("select",{"aria-invalid":!!r,"aria-describedby":`${m}-where`,value:p?.where??"",onChange:b=>b.target.value?s({where:b.target.value}):i({...a,when:null}),children:[Object.entries(u).map(([a,c])=>(0,b.jsxs)("option",{value:a,children:["when something in ",c]},a)),(0,b.jsx)("option",{value:"",children:"every time"})]})]}),(0,b.jsx)(B,{id:`${m}-where`,children:r})]})]}),p?(0,b.jsxs)("div",{role:"group","aria-labelledby":`${m}-when`,className:x.default.when,children:[(0,b.jsx)("span",{id:`${m}-when`,hidden:!0,children:"Condition"}),(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.field",children:"Field"}),most:200,list:h[p.where],value:p.field,wrong:C(g,`${q}.field`),onChange:a=>s({field:a})}),(0,b.jsx)("div",{className:x.default.field,children:(0,b.jsxs)("label",{children:[(0,b.jsx)(d.Word,{k:"ma.test",children:"Test"}),(0,b.jsx)("select",{value:p.test,onChange:a=>s({test:a.target.value}),children:Object.entries(t).map(([a,c])=>(0,b.jsx)("option",{value:a,children:c},a))})]})}),"missing"!==(l=p.test)&&"there"!==l&&(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.value",children:"Value"}),most:500,value:p.value,wrong:C(g,`${q}.value`),onChange:a=>s({value:a})})]}):(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.always",children:"Nothing below this one gets a turn."})}),(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.body",children:"Body"}),rows:4,value:a.body,wrong:C(g,`${q}.body`),onChange:b=>i({...a,body:b})}),(0,b.jsxs)("div",{className:x.default.buttons,children:[(0,b.jsx)("button",{className:"ticket","data-tone":"paper","data-do":"up",disabled:0===e,onClick:()=>j(-1),children:(0,b.jsx)(d.Word,{k:"ma.up",children:"Move up"})}),(0,b.jsx)("button",{className:"ticket","data-tone":"paper","data-do":"down",disabled:f,onClick:()=>j(1),children:(0,b.jsx)(d.Word,{k:"ma.down",children:"Move down"})}),(0,b.jsx)("button",{className:"ticket","data-tone":"red",onClick:k,children:(0,b.jsx)(d.Word,{k:"ma.remove",children:"Remove"})})]})]})}a.i(38106);var E=a.i(59022),F=a.i(77219),G=a.i(43682);function H({method:a,path:b,status:c,body:d,errors:e}){let f=(a,b)=>{let c;return c=h(a)&&b.trim()?b:"",`\`${c.replace(/[\\`]|\$\{/g,"\\$&").replaceAll("\r","\\r")}\``},g=e.map(({status:a,body:b,when:c})=>{let d=c?`where: ${JSON.stringify(c.where)}, field: ${JSON.stringify(c.field.trim())}, test: ${JSON.stringify(c.test)}, value: ${JSON.stringify(c.value)}`:"always: true";return`  { status: ${a}, ${d}, body: ${f(a,b)} },
`});return`const METHOD = ${JSON.stringify(a)};
const PATH = ${JSON.stringify(b)};
const SUCCESS = { status: ${c}, body: ${f(c,d)} };
// Checked from top to bottom. The first one that fits answers.
const ERRORS = [
${g.join("")}];
`}let I=String.raw`
function decoded(text) {
  try { return decodeURIComponent(text); } catch { return text; }
}

// The path's :names with what was sent for each, or null when the address is another one.
function matched(url) {
  const parts = (path) => path.replace(/\/$/, "").split("/").slice(1);
  const rest = url.replace(/^[a-z]+:\/\/[^/?#]*/i, "").replace(/[?#].*$/s, "");
  if (rest && !rest.startsWith("/")) return null;
  const want = parts(PATH);
  const got = parts(rest);
  if (want.length !== got.length) return null;
  const names = Object.create(null);
  for (const [i, part] of want.entries()) {
    if (part.startsWith(":") && got[i]) names[part.slice(1)] = decoded(got[i]);
    else if (part !== got[i]) return null;
  }
  return names;
}

// The body as data. A whole number too long for JavaScript stays text, or it would equal the ones next to it.
function read(text) {
  JSON.parse(text); // Broken JSON stops here, before anything in it is changed.
  return JSON.parse(text.replace(/"(?:[^"\\]+|\\.)*"|-?\d[\d.eE+-]*/g, (t) => (/^-?\d+$/.test(t) && !Number.isSafeInteger(Number(t)) ? '"' + t + '"' : t)));
}

function inside(body, field) {
  return field.split(".").reduce((v, name) => (typeof v === "object" && v !== null && Object.hasOwn(v, name) ? v[name] : undefined), body);
}

function fits({ test, value }, sent) {
  const empty = sent === undefined || sent === null || sent === "" || (typeof sent === "object" && Object.keys(sent).length === 0);
  const number = (v) => (typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN);
  const same = typeof sent === "number" ? sent === number(value) : typeof sent !== "object" && sent !== undefined && String(sent) === value;
  if (test === "missing") return empty;
  if (test === "there") return !empty;
  if (test === "is") return same;
  if (test === "not") return !same;
  return test === "above" ? number(sent) > number(value) : number(sent) < number(value);
}

function answer({ method, url, headers, text }) {
  const no = (status, error) => ({ status, body: JSON.stringify({ error }) });
  const names = matched(url);
  if (!names) return no(404, "This mock only answers " + PATH + ".");
  if (method !== METHOD) return no(405, "This mock only answers " + METHOD + ".");
  let body;
  if (/^P/.test(METHOD) && text.trim()) {
    try { body = read(text); } catch { return no(400, "The request body isn't JSON."); }
  }
  const query = new URLSearchParams((/^[^?#]*\?([^#]*)/.exec(url) || [])[1]);
  const sent = ({ where, field }) => {
    if (where === "body") return inside(body, field);
    if (where === "query") return query.get(field);
    if (where === "path") return names[field];
    const name = field.toLowerCase();
    return Object.hasOwn(headers, name) ? headers[name] : undefined;
  };
  return ERRORS.find((e) => e.always || fits(e, sent(e))) || SUCCESS;
}
`,J=String.raw`
const PORT = process.env.PORT ? Number(process.env.PORT) : 4010;
const MOST = 1_000_000;

const server = createServer(async (req, res) => {
  // An app on any port may call this. It only listens to this computer.
  res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Vary", "Origin");
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", req.headers["access-control-request-method"] || METHOD);
    res.setHeader("Access-Control-Allow-Headers", req.headers["access-control-request-headers"] || "*");
    return res.writeHead(204).end();
  }
  const chunks = [];
  let size = 0;
  try {
    for await (const chunk of req) {
      size += chunk.length;
      if (size <= MOST) chunks.push(chunk);
    }
  } catch {
    return res.destroy(); // The caller hung up.
  }
  const text = Buffer.concat(chunks).toString();
  const { status, body } = size > MOST
    ? { status: 413, body: JSON.stringify({ error: "That's over 1 MB." }) }
    : answer({ method: req.method, url: req.url, headers: req.headers, text });
  if (body) res.setHeader("Content-Type", "application/json");
  res.writeHead(status).end(body);
  console.log(req.method + " " + req.url + " -> " + status);
});

server.on("error", (error) => {
  const other = PORT < 65535 ? PORT + 1 : PORT - 1;
  const run = (process.platform === "win32" ? "$env:PORT=" + other + ";" : "PORT=" + other) + " node mock-server.mjs";
  console.error(error.code === "EADDRINUSE" ? "Port " + PORT + " is taken. Try: " + run : error.message);
  process.exit(1);
});

if (Number.isInteger(PORT) && PORT >= 0 && PORT <= 65535) {
  server.listen(PORT, "127.0.0.1", () => console.log(METHOD + " http://127.0.0.1:" + server.address().port + PATH));
} else {
  console.error("PORT has to be a number up to 65535.");
  process.exitCode = 1;
}
`,K={path:"The path",request:"The example request",status:"The success status",body:"The success body",errors:"The errors"},L={status:"status",body:"body",where:"place",field:"field",value:"value"};function M({mock:a,wrong:c}){let e=!c.length;return(0,b.jsxs)("section",{className:x.default.part,"aria-labelledby":"ma-take",children:[(0,b.jsx)("h2",{id:"ma-take",children:(0,b.jsx)(d.Word,{k:"ma.take",children:"Take it"})}),!e&&(0,b.jsxs)("div",{className:x.default.waits,children:[(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.waits",children:"The files wait until this is fixed:"})}),(0,b.jsx)("ul",{children:c.map(a=>(0,b.jsxs)("li",{children:[function(a){let[,b,c]=a.split(".");return b?`Error ${Number(b)+1}'s ${L[c]}`:K[a]}(a.at),": ",a.says]},a.at))})]}),(0,b.jsxs)(N,{name:"mock-server.mjs",ready:e,make:()=>`// A mock of one endpoint. It needs Node and nothing else.
// Run it:           node mock-server.mjs
// On another port:  PORT=4011 node mock-server.mjs
//   in PowerShell:  $env:PORT=4011; node mock-server.mjs
import { createServer } from "node:http";

${H(a)}${I}${J}`,children:[(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.server",children:"A real server for your own computer. It needs Node 18 or newer, and nothing else."})}),(0,b.jsx)("pre",{className:x.default.code,tabIndex:0,children:"node mock-server.mjs"}),!c.some(a=>"path"===a.at)&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.where",children:"Then call it here. Every request shows up in the terminal."})}),(0,b.jsxs)("pre",{className:x.default.code,tabIndex:0,children:["http://127.0.0.1:4010",v(a).url.replace(/\?.*/,"")]})]}),(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.port",children:"Two mocks? Give the second one another port."})}),(0,b.jsx)("pre",{className:x.default.code,tabIndex:0,children:"PORT=4011 node mock-server.mjs"}),(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.windows",children:"In PowerShell on Windows, like this:"})}),(0,b.jsx)("pre",{className:x.default.code,tabIndex:0,children:"$env:PORT=4011; node mock-server.mjs"})]}),(0,b.jsxs)(N,{name:"handlers.js",ready:e,make:()=>`// Handlers for Mock Service Worker (MSW) 3.
// On MSW 2, change the next line to: import { http, HttpResponse } from "msw";
import { http, HttpResponse } from "msw/http";

${H(a)}${I}
// In a test: setupServer(...handlers). In the browser: setupWorker(...handlers).
export const handlers = [
  http.${a.method.toLowerCase()}("*" + (PATH.replace(/\\/$/, "") || "/"), async ({ request }) => {
    if (!matched(request.url)) return; // Another address that only ends the same.
    const { status, body } = answer({
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(request.headers),
      text: await request.text(),
    });
    return new HttpResponse(body || null, { status, headers: body ? { "Content-Type": "application/json" } : {} });
  }),
];
`,children:[(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.handlers",children:"The same answers for an app or a test that uses Mock Service Worker."})}),(0,b.jsx)("pre",{className:x.default.code,tabIndex:0,children:"npm install --save-dev msw"}),(0,b.jsx)("pre",{className:x.default.code,tabIndex:0,children:'import { setupServer } from "msw/node";\nimport { handlers } from "./handlers.js";\n\nsetupServer(...handlers).listen();'})]})]})}function N({name:a,ready:e,make:f,children:g}){let[h,i]=(0,c.useState)(),j=(0,c.useRef)(null),k=h&&e&&h.text===f()?h:void 0;return(0,c.useEffect)(()=>{h&&!h.went&&(j.current?.focus(),j.current?.select())},[h]),(0,b.jsxs)("div",{className:x.default.card,children:[(0,b.jsx)("h3",{children:a}),g,(0,b.jsxs)("div",{className:x.default.buttons,children:[(0,b.jsx)("button",{className:"ticket",disabled:!e,onClick:()=>(0,G.f)(new Blob([f()],{type:"text/javascript"}),a),children:(0,b.jsx)(d.Word,{k:"ma.download",values:{file:a},children:"Download {file}"})}),(0,b.jsx)("button",{className:"ticket","data-tone":"paper",disabled:!e,onClick:async()=>{let a=f(),b=await (0,F.f)(a);b&&(0,E.u)("ding"),i(c=>({text:a,went:b,nth:(c?.nth??0)+1}))},children:(0,b.jsx)(d.Word,{k:"ma.copy",values:{file:a},children:"Copy {file}"})})]}),(0,b.jsx)("p",{role:"status",className:x.default.note,children:k&&(0,b.jsx)("span",{"data-copied":!0,children:k.went?(0,b.jsx)(d.Word,{k:"ma.copied",children:"It's yours. Run it before you trust it."}):(0,b.jsx)(d.Word,{k:"ma.no",children:"Your browser said no. It's selected: press Ctrl C, or ⌘ C on a Mac."})},k.nth)}),k&&!k.went&&(0,b.jsx)("textarea",{ref:j,className:x.default.byhand,"aria-label":a,readOnly:!0,rows:6,spellCheck:!1,value:k.text})]})}function O({mock:a,ready:e}){let[f,j]=(0,c.useState)({}),[k,l]=(0,c.useState)(),n={...v(a),...f},{headers:p,wrong:q}=function(a){let b=Object.create(null),c=null;for(let[d,e]of a.split("\n").entries()){if(!e.trim())continue;let[,a,f]=/^\s*([^\s:]+)\s*:(.*)$/.exec(e.trim())??[];if(!a){c??=d+1;continue}let g=a.toLowerCase();g in b?w.has(g)||(b[g]+=`${"cookie"===g?";":","} ${f.trim()}`):b[g]=f.trim()}return{headers:b,wrong:c}}(n.headers),r=g(a.method)&&m(n.body)||void 0,t=e&&!r,u=JSON.stringify(n),y=k?.mock===a&&k.call===u?k:void 0,A=a=>j(b=>({...b,...a}));return(0,b.jsxs)("form",{className:x.default.part,"aria-labelledby":"ma-try",onSubmit:b=>{b.preventDefault(),t&&l({mock:a,call:u,answer:function(a,b){let c,d=(a,b)=>({status:a,body:JSON.stringify({error:b}),by:"mock"}),e=b.url.trim(),f=function(a,b){let c=b.replace(/^[a-z]+:\/\/[^/?#]*/i,"").replace(/[?#].*$/s,"");if(c&&!c.startsWith("/"))return null;let d=i(a),e=i(c);if(d.length!==e.length)return null;let f=Object.create(null);for(let[a,b]of d.entries())if(b.startsWith(":")&&e[a])f[b.slice(1)]=o(e[a]);else if(b!==e[a])return null;return f}(a.path,e);if(!f)return d(404,`This mock only answers ${a.path}.`);if(b.method.toUpperCase()!==a.method)return d(405,`This mock only answers ${a.method}.`);if(g(a.method)&&b.body.trim())try{var j;j=b.body,JSON.parse(j),c=JSON.parse(j.replace(/"(?:[^"\\]+|\\.)*"|-?\d[\d.eE+-]*/g,a=>/^-?\d+$/.test(a)&&!Number.isSafeInteger(Number(a))?`"${a}"`:a))}catch{return d(400,"The request body isn't JSON.")}let k=new URLSearchParams(/^[^?#]*\?([^#]*)/.exec(e)?.[1]??""),l=Object.entries(b.headers),m=a.errors.findIndex(a=>!a.when||s(a.when,(({where:a,field:b})=>{let d=b.trim();if("body"===a){let a;return a=c,d.split(".").reduce((a,b)=>"object"==typeof a&&null!==a&&Object.hasOwn(a,b)?a[b]:void 0,a)}return"query"===a?k.get(d):"path"===a?f[d]:l.find(([a])=>a.toLowerCase()===d.toLowerCase())?.[1]})(a.when))),{status:n,body:p}=a.errors[m]??a;return{status:n,body:h(n)&&p.trim()?p:"",by:m<0?"success":m}}(a,{method:a.method,url:n.url,headers:p,body:n.body}),nth:(k?.nth??0)+1})},children:[(0,b.jsx)("h2",{id:"ma-try",children:(0,b.jsx)(d.Word,{k:"ma.try",children:"Try it"})}),(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.tryhow",children:"It answers right here. Nothing leaves this page."})}),(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.address",children:"Address"}),most:2e3,value:n.url,onChange:a=>A({url:a})}),(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.headers",children:"Headers"}),most:8e3,rows:2,value:n.headers,onChange:a=>A({headers:a})}),(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.more",children:"Real callers add some of their own, such as content-type."})}),(0,b.jsx)("p",{role:"status",className:x.default.note,children:q&&(0,b.jsx)(d.Word,{k:"ma.badheader",values:{n:q},children:"Line {n} isn't a header, so I left it out. Write it like authorization: test."})}),g(a.method)&&(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.body",children:"Body"}),rows:7,value:n.body,wrong:r,onChange:a=>A({body:a})}),(0,b.jsxs)("div",{className:x.default.buttons,children:[(0,b.jsx)("button",{className:"ticket",disabled:!t,children:(0,b.jsx)(d.Word,{k:"ma.send",children:"Send it"})}),(0,b.jsx)("button",{type:"button",className:"ticket","data-tone":"paper",onClick:()=>j({}),children:(0,b.jsx)(d.Word,{k:"ma.again",children:"Fill it in again"})})]}),!t&&(0,b.jsx)("p",{className:x.default.note,children:(0,b.jsx)(d.Word,{k:"ma.first",children:"Fix what's marked first."})}),(0,b.jsx)("div",{role:"status",children:y&&(0,b.jsxs)("p",{className:x.default.answer,"data-answer":!0,children:[(0,b.jsx)("strong",{children:y.answer.status})," ",(0,b.jsx)(P,{mock:a,by:y.answer.by})]},y.nth)}),y&&(y.answer.body?(0,b.jsx)("pre",{className:x.default.code,tabIndex:0,"data-body":!0,children:y.answer.body}):(0,b.jsx)("p",{"data-body":!0,children:(0,b.jsx)(d.Word,{k:"ma.nobody",children:"No body."})}))]})}function P({mock:a,by:c}){return"success"===c?(0,b.jsx)(d.Word,{k:"ma.bysuccess",children:"The success answered."}):"mock"===c?(0,b.jsx)(d.Word,{k:"ma.bymock",children:"None of yours. That's the mock itself talking."}):(0,b.jsxs)("span",{children:["Error ",c+1," answered: ",function(a){if(!a)return"every time";let{where:b,field:c,test:d,value:e}=a,f="is"===d||"not"===d?` “${e}”`:"above"===d||"below"===d?` ${e.trim()}`:"";return`${c.trim()} in ${u[b]} ${t[d]}${f}`}(a.errors[c].when),"."]})}a.s(["MockApi",0,function(){let[a,m]=(0,c.useState)(f),[o,p]=(0,c.useState)(null),q=(0,c.useRef)(null),r=(0,c.useRef)([]),s=a=>m(b=>({...b,...a})),t=(a,b,c=null)=>{r.current=b,p(a=>c?{to:c,nth:(a?.nth??0)+1}:null),s({errors:a})},u=(0,c.useMemo)(()=>{let b,c,d;return b=[],c=(a,c)=>{c&&b.push({at:a,says:c})},d=(a,b,c)=>Number.isInteger(a)&&a>=b&&a<=c,c("path",function(a){if(!a.startsWith("/"))return"Start the path with a slash, like /orders.";if("/"!==a&&!i(a).every(a=>k.test(a)))return"Use letters, numbers, dots, dashes and :names between the slashes, like /orders/:id.";let b=j(a);return new Set(b).size<b.length?"Two parts of the path have the same name.":null}(a.path)),g(a.method)&&c("request",n(a.request)),c("status",d(a.status,200,299)?null:"A success is a whole number from 200 to 299."),h(a.status)&&c("body",n(a.body)),a.errors.forEach((b,e)=>{c(`errors.${e}.status`,d(b.status,400,599)?null:"An error is a whole number from 400 to 599.");let f=b.when&&function({where:a,field:b,test:c,value:d},e){let f=b.trim();return"body"!==a||g(e.method)?f?"path"!==a||j(e.path).includes(f)?"header"!==a||l.test(f)?"above"!==c&&"below"!==c||d.trim()&&Number.isFinite(Number(d))?null:["value","Above and below need a number."]:["field","A header's name has no spaces or brackets."]:["field",`The path has no :${f} in it.`]:["field","Which field? Type its name."]:["where",`A ${e.method} has no body to look in. Pick another place.`]}(b.when,a);f&&c(`errors.${e}.${f[0]}`,f[1]),c(`errors.${e}.body`,n(b.body))}),a.errors.length>20&&c("errors","20 errors is the most one mock takes."),b},[a]),v=(0,c.useMemo)(()=>({body:function(a){let b;try{b=JSON.parse(a)}catch{return[]}let c=[],d=[["",b]];for(let[a,b]of d)if("object"==typeof b&&null!==b){for(let[e,f]of Array.isArray(b)?b.slice(0,1).map(a=>["0",a]):Object.entries(b))if(!(!e||e.includes("."))&&e===e.trim()){if(200===c.length)return c;c.push(a+e),d.push([`${a}${e}.`,f])}}return c}(a.request),path:j(a.path)}),[a.request,a.path]),{errors:w}=a,y=w.length>=20;return(0,c.useLayoutEffect)(()=>{let[a]=r.current.flatMap(a=>q.current.querySelector(a)??[]);r.current=[],a?.focus()},[w]),(0,b.jsxs)("div",{ref:q,className:x.default.desk,"data-editor":!0,children:[(0,b.jsxs)("div",{className:x.default.side,children:[(0,b.jsxs)("section",{className:x.default.part,"aria-labelledby":"ma-end",children:[(0,b.jsx)("h2",{id:"ma-end",children:(0,b.jsx)(d.Word,{k:"ma.end",children:"The endpoint"})}),(0,b.jsxs)("div",{className:x.default.row,children:[(0,b.jsx)("div",{className:x.default.field,children:(0,b.jsxs)("label",{children:[(0,b.jsx)(d.Word,{k:"ma.method",children:"Method"}),(0,b.jsx)("select",{value:a.method,onChange:a=>s({method:a.target.value}),children:e.map(a=>(0,b.jsx)("option",{children:a},a))})]})}),(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.path",children:"Path"}),most:200,value:a.path,wrong:C(u,"path"),onChange:a=>s({path:a})})]}),g(a.method)&&(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.request",children:"Example request"}),rows:7,value:a.request,wrong:C(u,"request"),onChange:a=>s({request:a})})]}),(0,b.jsxs)("fieldset",{className:x.default.card,children:[(0,b.jsx)("legend",{children:(0,b.jsx)(d.Word,{k:"ma.success",children:"Success"})}),(0,b.jsx)("div",{className:x.default.short,children:(0,b.jsx)(A,{label:(0,b.jsx)(d.Word,{k:"ma.status",children:"Status"}),value:a.status,wrong:C(u,"status"),onChange:a=>s({status:a})})}),h(a.status)?(0,b.jsx)(z,{label:(0,b.jsx)(d.Word,{k:"ma.body",children:"Body"}),rows:7,value:a.body,wrong:C(u,"body"),onChange:a=>s({body:a})}):(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.bodiless",children:"This status never carries a body."})})]}),(0,b.jsxs)("section",{className:x.default.part,"aria-labelledby":"ma-errors",children:[(0,b.jsx)("h2",{id:"ma-errors",children:(0,b.jsx)(d.Word,{k:"ma.errors",children:"What can go wrong"})}),(0,b.jsx)("p",{children:(0,b.jsx)(d.Word,{k:"ma.order",children:"Checked from top to bottom. The first one that fits answers."})}),w.map((a,c)=>(0,b.jsx)(D,{error:a,place:c,last:c===w.length-1,wrong:u,names:v,onChange:a=>s({errors:w.map(b=>b.id===a.id?a:b)}),onMove:a=>((a,b)=>{let c=[...w],[d]=c.splice(a,1),e=`[data-error="${d.id}"] `;c.splice(a+b,0,d);let[f,g]=b<0?["up","down"]:["down","up"];t(c,[`${e}[data-do=${f}]:enabled`,`${e}[data-do=${g}]`],a+b+1)})(c,a),onRemove:()=>{let a,b;b=(a=w.filter((a,b)=>b!==c))[c]??a.at(-1),t(a,[b?`[data-error="${b.id}"]`:"[data-do=add]"])}},a.id)),(0,b.jsx)(B,{children:C(u,"errors")}),(0,b.jsx)("div",{className:x.default.buttons,children:(0,b.jsx)("button",{className:"ticket","data-do":"add",disabled:y,onClick:()=>{let b=Math.max(0,...w.map(a=>a.id))+1;t([...w,{id:b,status:400,body:'{\n  "error": "Something is off."\n}',when:{where:g(a.method)?"body":"query",field:"",test:"missing",value:""}}],[`[data-error="${b}"] input`])},children:(0,b.jsx)(d.Word,{k:"ma.add",children:"Add an error"})})}),(0,b.jsx)("p",{role:"status",className:x.default.note,children:y&&(0,b.jsx)(d.Word,{k:"ma.full",children:"20 errors is the most one mock takes."})}),(0,b.jsx)("p",{role:"status",className:x.default.note,children:o&&(0,b.jsx)(d.Word,{k:"ma.moved",values:{n:o.to},children:"That one is number {n} now."},o.nth)})]})]}),(0,b.jsxs)("div",{className:x.default.side,children:[(0,b.jsx)(O,{mock:a,ready:!u.length}),(0,b.jsx)(M,{mock:a,wrong:u})]})]})}],53189)},2238,a=>{a.v({answer:"wmahtG_answer",buttons:"wmahtG_buttons",byhand:"wmahtG_byhand",card:"wmahtG_card",code:"wmahtG_code",desk:"wmahtG_desk",field:"wmahtG_field",note:"wmahtG_note",part:"wmahtG_part",row:"wmahtG_row",short:"wmahtG_short",side:"wmahtG_side",waits:"wmahtG_waits",when:"wmahtG_when",wrong:"wmahtG_wrong"})}]);