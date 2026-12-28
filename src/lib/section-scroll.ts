/** Leave the destination below the fixed navigation header. */
export function sectionScrollTop(elementTop: number, scrollY: number, headerHeight: number): number {
  return Math.max(0, elementTop + scrollY - headerHeight - 16);
}