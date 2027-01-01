import { createFileRoute } from '@tanstack/react-router';
import WorldPage from '@/components/ink-world/WorldPage';
import { buildRouteSeoLinks, buildRouteSeoMeta } from '@/lib/seo';
export const Route=createFileRoute('/experience')({
 head:()=>({meta:buildRouteSeoMeta({title:'The Gates of Singularity — The Myth of Lynx Onyx | VeloRix',description:'Explore an original VeloRix ink-world story. Follow Lynx Onyx through the closing zone, the Singularity Gates and the Onyx Talons.',path:'/experience'}),links:buildRouteSeoLinks('/experience')}),
 component:Experience,
});
function Experience(){return <WorldPage mode="story"/>;}
