export class AppError extends Error {
  constructor(message, { code = 'app_error', status = 400 } = {}) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.status = status
    this.isAppError = true
  }
}

