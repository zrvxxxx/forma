import type { Workout } from "@/entities/workout/model/types";
import api from "@/shared/api/api";

const useCreateWorkout = (workout: Workout) => {
  const onClick = async () => {
    const body = { ...workout } 

    if (body.date === '') {
      const d = new Date();

      body.date = 
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    }

    api('workouts', {
      method: 'POST',
      body: JSON.stringify(body)
    }) 
  }

  return {
    onClick
  }
}

export default useCreateWorkout
