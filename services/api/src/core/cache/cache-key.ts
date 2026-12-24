export const CacheKeys = {
  exercises: (lang: 'en' | 'ru', include?: string) =>
    `exercises:lang:${lang}:include:${include ?? 'none'}`,
  exercise: (lang: 'en' | 'ru', slug: string) => `exercises:lang:${lang}:slug:${slug}`,
}
