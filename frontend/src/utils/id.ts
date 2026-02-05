export function createId(prefix: string = "id"): string {
  // Good enough for a frontend-only sample
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`
}
