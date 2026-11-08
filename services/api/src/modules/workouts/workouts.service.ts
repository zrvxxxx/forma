import { Injectable } from "@nestjs/common";
import { WorkoutsRepository } from "./workouts.repository.js";

@Injectable()
export class WorkoutsService {
  constructor(private readonly repository: WorkoutsRepository) {}

  async create() {
    await this.repository.create()
  }
}
