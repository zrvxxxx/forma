import { notFound, useParams } from 'next/navigation';
import z from 'zod';

import styles from './WorkoutInfoPage.module.scss'

const WorkoutInfoPage = () => {
  const { id } = useParams()

  if (!z.uuid().safeParse(id).success) {
    notFound();
  }
  return (
    <div>workout info page</div>
  )
}

export default WorkoutInfoPage
