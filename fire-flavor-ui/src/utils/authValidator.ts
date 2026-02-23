import type { LoginCredentials } from "../types/LoginCredentials"
import type { ValidationResult } from "../types/ValidationResult"

export function validateLoginCredentials(
  credentials: LoginCredentials
): ValidationResult {
  const email = credentials.email?.trim() ?? ""
  const password = credentials.password?.trim() ?? ""

  if (email.length === 0 || email.length > 100) {
    return {
      isValid: false,
      message: "Email cannot be empty or bigger than 100 characters",
    }
    //   }
    //   else if (!email.includes("@")) {
    //     return {
    //         isValid: false,
    //         message: "Email must include @ symbol"
    //     }
  }

  if (password.length < 8 || password.length > 100) {
    return {
      isValid: false,
      message:
        "Password cannot be less than 8 characters or bigger than 100 characters",
    }
  }
  return { isValid: true, message: "" }
}
