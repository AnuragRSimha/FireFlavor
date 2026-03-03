import type { UserDto } from "./UserDto"

export type ApiResponseBody = {
  success: boolean
  body: {
    message: string | null
    access_token: string | null
    logged_in: boolean | null
    user: UserDto | null
    error: string | null
    data?: any  // raw response payload for non-standard endpoints (e.g. Flask routes)
  }
  responseBody: any
}
