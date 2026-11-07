import { Injectable } from "@nestjs/common";

@Injectable()
export class WorkoutsService {
  async create() {
    console.log('workouts')
  }
}
