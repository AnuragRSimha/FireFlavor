import type {
  LoginCredentials,
  SignUpCredentials,
} from "../types/LoginCredentials"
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
  } else if (!/^.+@.+\.[a-zA-Z0-9-]{2,}$/.test(email)) {
    return {
      isValid: false,
      message: "Email must be a valid email address",
    }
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

export function validateSignUpCredentials(
  credentials: SignUpCredentials
): ValidationResult {
  const firstName = credentials.firstName?.trim() ?? ""
  const lastName = credentials.lastName?.trim() ?? ""
  const username = credentials.username?.trim() ?? ""
  const email = credentials.email?.trim() ?? ""
  const password = credentials.password?.trim() ?? ""

  if (firstName.length === 0 || firstName.length > 100) {
    return {
      isValid: false,
      message: "First name cannot be empty or bigger than 100 characters",
    }
  }
  if (lastName.length === 0 || lastName.length > 100) {
    return {
      isValid: false,
      message: "Last name cannot be empty or bigger than 100 characters",
    }
  }
  if (username.length === 0 || username.length > 100) {
    return {
      isValid: false,
      message: "Username cannot be empty or bigger than 100 characters",
    }
  }
  if (email.length === 0 || email.length > 100) {
    return {
      isValid: false,
      message: "Email cannot be empty or bigger than 100 characters",
    }
  } else if (!/^.+@.+\.[a-zA-Z0-9-]{2,}$/.test(email)) {
    return {
      isValid: false,
      message: "Email must be a valid email address",
    }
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
