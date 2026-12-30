export const normalizeSearchValue = (value: string) =>
  value.trim().toLocaleLowerCase().replaceAll('ё', 'е')

export const filterBySearch = <T>(
  items: T[],
  query: string,
  getText: (item: T) => string,
): T[] => {
  const normalizedQuery = normalizeSearchValue(query)

  if (!normalizedQuery) {
    return items
  }

  return items.filter((item) => normalizeSearchValue(getText(item)).includes(normalizedQuery))
}
