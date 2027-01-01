import { createFileRoute } from '@tanstack/react-router';
import WorldPage from '@/components/ink-world/WorldPage';
import { buildRouteSeoLinks, buildRouteSeoMeta } from '@/lib/seo';
export const Route=createFileRoute('/artifacts')({
 head:()=>({meta:buildRouteSeoMeta({title:'Artifacts — Lynx Onyx Relics & Android APK | VeloRix',description:'Inspect the Onyx Talons, Supply Drop Monolith and Payout Core. Download the VeloRix Android APK with a three-step install guide.',path:'/artifacts'}),links:buildRouteSeoLinks('/artifacts')}),
 component:Artifacts,
});
function Artifacts(){return <WorldPage mode="vault"/>;}
