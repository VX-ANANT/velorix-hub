import { describe, expect, it } from 'vitest';
import { chapters, clampProgress, damp, scrollProgress, relics } from '../src/components/ink-world/story';
import { readFileSync } from 'node:fs';
describe('ink story navigation',()=>{
 it('keeps four acts and three relics',()=>{expect(chapters).toHaveLength(4);expect(relics).toHaveLength(3);expect(chapters[1].title).toBe('The Gates of Singularity');});
 it('maps one viewport swipe to one chapter and bounds both ends',()=>{expect(scrollProgress(610,610)).toBe(1);expect(scrollProgress(1830,610)).toBe(3);expect(scrollProgress(-40,610)).toBe(0);expect(scrollProgress(5000,610)).toBe(3);});
 it('handles invalid progress without producing shader NaNs',()=>{expect(clampProgress(NaN)).toBe(0);expect(clampProgress(Infinity)).toBe(0);});
 it('uses refresh-independent damping at 60 and 120Hz',()=>{let a=0,b=0;for(let i=0;i<60;i++)a=damp(a,3,1/60);for(let i=0;i<120;i++)b=damp(b,3,1/120);expect(a).toBeCloseTo(b,10);expect(a).toBeGreaterThan(2.99);});
 it('keeps the uppercase alias permanent and graphics lazily imported',()=>{expect(readFileSync('src/routes/Artifacts.tsx','utf8')).toContain("statusCode:308");const page=readFileSync('src/components/ink-world/WorldPage.tsx','utf8');expect(page).toContain("import('./engine/WorldEngine')");expect(page).toContain('publicRelease.url');expect(page).not.toContain('100+ DAILY');expect(page).not.toContain('Verified Clean');});
});
