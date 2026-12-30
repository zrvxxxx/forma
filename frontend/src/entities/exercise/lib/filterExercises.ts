import { filterBySearch } from '@/shared/lib/search'

export const filterExercises = <T extends { name: string }>(exercises: T[], query: string): T[] =>
  filterBySearch(exercises, query, (exercise) => exercise.name)
