import type { LoginCredentials } from "../types/LoginCredentials"

const URL: string = "http://127.0.0.1:5000"

export async function fetchAPI(
  route: string,
  method: string,
  body: LoginCredentials
) {
  const METHOD: string = method.toUpperCase()
  try {
    const apiResponse = await fetch(URL + "/" + route, {
      method: METHOD,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    })
    const result = await apiResponse.json()
    if (!result) {
      return false
    }
    console.log(result)

    // temporary return type until we fix cors -> should return the access token from the result body
    return true
  } catch (error) {
    console.error(error)
    return false
  }
}
