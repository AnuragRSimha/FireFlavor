import type { ApiResponseBody } from "../types/ApiResponseBody"
import type { LoginCredentials } from "../types/LoginCredentials"

const URL: string = "https://node.cci.drexel.edu/?port=8080"

export async function fetchAPI(
  route: string,
  method: string,
  body: LoginCredentials
): Promise<ApiResponseBody> {
  const METHOD: string = method.toUpperCase()

  try {
    const response: Response = await fetch(URL + "/" + route, {
      method: METHOD,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    })

    const responseBody = await response.json()

    if (response.status >= 400) {
      console.error("OOOP can't authenticate", response.status)
      return {
        success: false,
        body: {
          message: responseBody.message,
          logged_in: responseBody.logged_in,
          access_token: responseBody.access_token,
        },
      }
    }
    return {
      success: true,
      body: {
        message: responseBody.message,
        logged_in: responseBody.logged_in,
        access_token: responseBody.access_token,
      },
    }
  } catch (error) {
    console.error(error)
    return {
      success: false,
      body: {
        message: "Unknown error occurred while contacting the API:, " + error,
        logged_in: false,
        access_token: null,
      },
    }
  }
}
