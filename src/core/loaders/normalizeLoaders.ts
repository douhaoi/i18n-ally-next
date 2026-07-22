export function normalizeLoaders<T>(loaders: Array<T | null | undefined>): T[] {
  return loaders.filter((loader): loader is T => loader != null)
}
