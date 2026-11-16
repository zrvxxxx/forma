import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

import { ExerciseType } from "./exercises.entity.js";

@Injectable()
export class ExercisesClient {
  constructor(private readonly config: ConfigService) {}

  async get() {
    const res = await fetch(`${this.config.getOrThrow('EXERCISE_LIBRARY_URL')}/api/v1/translations`)
    if (!res.ok) {
      throw new Error()
    }

    const { data } = await res.json()

    return data as ExerciseType[]
  }
}
