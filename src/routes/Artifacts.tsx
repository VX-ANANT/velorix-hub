import { createFileRoute, redirect } from '@tanstack/react-router';
export const Route=createFileRoute('/Artifacts')({beforeLoad:()=>{throw redirect({to:'/artifacts',statusCode:308});}});
