import type { UserDto } from "./UserDto"

export type ApiResponseBody = {
  success: boolean
  body: {
    message: string | null
    access_token: string | null
    logged_in: boolean | null
    user: UserDto | null
    error: string | null
  }
}
