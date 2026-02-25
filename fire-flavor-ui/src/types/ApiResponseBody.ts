export type ApiResponseBody = {
  success: boolean
  body: {
    message: string | null
    access_token: string | null
    logged_in: boolean | null
  }
}
