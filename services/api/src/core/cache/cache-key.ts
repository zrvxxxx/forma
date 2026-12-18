export const CacheKeys = {
  exercises: (lang: 'en' | 'ru', include?: string) => `exercises:lang:${lang}:include:${include ?? 'none'}`,
}
