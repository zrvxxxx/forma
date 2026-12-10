import { AppError } from "./app.js";

export class UserAlreadyExistsError extends AppError {
  constructor() {
    super('USER_ALREADY_EXISTS', 'Такой пользователь уже существует', 409)
  }
}
