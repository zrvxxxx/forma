const normalizeSearchValue = (value: string) =>
  value.trim().toLocaleLowerCase().replaceAll('ё', 'е')

export const filterExercises = <T extends { name: string }>(exercises: T[], query: string): T[] => {
  const normalizedQuery = normalizeSearchValue(query)

  if (!normalizedQuery) {
    return exercises
  }

  return exercises.filter((exercise) =>
    normalizeSearchValue(exercise.name).includes(normalizedQuery),
  )
}
