import { AppError } from "./app.js";

export class InvalidCredentialsError extends AppError {
  constructor() {
    super('INVALID_CREDENTIALS', 'Неверный логин или пароль', 401)
  }
}
