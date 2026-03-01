import type { ApiResponseBody } from "../types/ApiResponseBody"
import type {
  LoginCredentials,
  SignUpCredentials,
} from "../types/LoginCredentials"

const URL: string = "https://node.cci.drexel.edu/?port=8080"

export async function fetchAPI(
  route: string,
  method: string,
  body?: LoginCredentials | SignUpCredentials | Record<string, any>,
  access_token?: string
): Promise<ApiResponseBody> {
  const METHOD: string = method.toUpperCase()

  try {
    const response: Response = (await fetch(URL + "/" + route, {
      method: METHOD,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: "Bearer " + (access_token ?? ""),
      },
      body: METHOD !== "GET" ? JSON.stringify(body) : undefined,
    })) as Response

    const responseBody = await response.json()
    console.log("responseBody", responseBody)

    if (response.status >= 400) {
      return {
        success: false,
        body: {
          message: responseBody.message ?? "",
          logged_in: responseBody.logged_in ?? false,
          access_token: responseBody.access_token ?? "",
          user: responseBody.user ?? "",
          error: responseBody.error ?? "",
          data: responseBody,
        },
      }
    }

    return {
      success: true,
      body: {
        message: responseBody.message ?? "",
        logged_in: responseBody.logged_in ?? true,
        access_token: responseBody.access_token ?? "",
        user: responseBody.user ?? "",
        error: responseBody.error ?? "",
        data: responseBody,  // full raw payload, useful for array/object responses
      },
    }
  } catch (error) {
    console.error(error)
    return {
      success: false,
      body: {
        message: "Unknown error occurred while contacting the API:, " + error,
        logged_in: false,
        access_token: "",
        user: null,
        error: "Unknown error occurred while contacting the API: " + error,
        data: null,
      },
    }
  }
}
