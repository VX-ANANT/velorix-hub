import{r as e}from"./rolldown-runtime-hePW80VL.js";import{C as t,Qt as n,n as r,wn as i}from"./router-compat-4_BP_AHX.js";import{t as a}from"./ErrorTemplate-DfrZcHRA.js";var o=e(i(),1),s=n(),c=[{label:`Sitemap`,href:`/sitemap.xml`,note:`every public URL`},{label:`llms.txt`,href:`/llms.txt`,note:`agent site index`},{label:`Developer docs`,href:`/developers`,note:`VeloRix API & MCP`},{label:`OpenAPI spec`,href:`/openapi.json`,note:`OpenAPI 3.1`},{label:`JSON API`,href:`/api/v1`,note:`read-only REST`},{label:`MCP handshake`,href:`/.well-known/mcp`,note:`Streamable HTTP`}],l=`# 404 Not Found

The requested path does not exist on VeloRix Tournaments.

## Where to look next

${c.map(e=>`- [${e.label}](${e.href}) — ${e.note}`).join(`
`)}
- [Home](/) — VeloRix Tournaments homepage

Contact: service.veloxyra@gmail.com`,u=()=>{let e=r();return(0,o.useEffect)(()=>{console.error(`404 Error: User attempted to access non-existent route:`,e.pathname)},[e.pathname]),(0,s.jsx)(a,{code:`404`,badge:`Match Not Found`,Icon:t,title:`You've been eliminated from this page`,description:`Looks like this lobby doesn't exist or the match already ended. Let's get you back into the game.`,errorTag:`ERROR_CODE: ROUTE_NOT_FOUND · ${e.pathname}`,extra:(0,s.jsxs)(`nav`,{"aria-label":`Where to look next`,className:`mt-10 text-left`,children:[(0,s.jsx)(`h3`,{className:`text-sm font-semibold text-foreground`,children:`Where to look next`}),(0,s.jsx)(`ul`,{className:`mt-3 grid gap-2 sm:grid-cols-2`,children:c.map(e=>(0,s.jsxs)(`li`,{className:`text-sm`,children:[(0,s.jsx)(`a`,{href:e.href,className:`text-primary hover:underline`,children:e.label}),(0,s.jsxs)(`span`,{className:`text-muted-foreground`,children:[` — `,e.note]})]},e.href))}),(0,s.jsx)(`pre`,{className:`mt-6 max-h-56 overflow-auto rounded-lg border border-border bg-secondary/40 p-4 text-left text-[11px] leading-relaxed text-muted-foreground whitespace-pre-wrap`,children:l})]})})};export{u as t};