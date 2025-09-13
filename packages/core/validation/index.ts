/**
 * @fileoverview
 * Provides a generic validation utility for objects based on a schema of rules.
 * Supports auto-validation for common field types (email, password, name, phone, username, url, age)
 * and custom validation via minLength, maxLength, regex, and strongPassword.
 */

/**
 * Describes validation rules for a single field.
 * @property {boolean} [required] - If true, the field must not be empty or undefined.
 * @property {number} [minLength] - Minimum length for string values.
 * @property {number} [maxLength] - Maximum length for string values.
 * @property {RegExp} [regex] - Custom regular expression to validate the field value.
 * @property {boolean} [strongPassword] - If true, enforces strong password requirements.
 */
export type FieldRule = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  regex?: RegExp;
  strongPassword?: boolean;
};

/**
 * Maps each field of an object type T to its validation rules.
 * @template T
 */
export type ValidationSchema<T> = {
  [K in keyof T]: FieldRule;
};

/**
 * Represents the result of a validation operation.
 * @template T
 * @property {true} success - Indicates validation passed; includes validated data.
 * @property {false} success - Indicates validation failed; includes error messages per field.
 */
export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: Record<keyof T, string> };

/**
 * Validates an object against a schema of field rules.
 *
 * Validation logic:
 * - Checks required fields.
 * - Skips further checks for non-required empty fields.
 * - Applies auto-rules for fields named like "email", "password", "name", "phone", "username", "url"/"website", "age".
 * - Applies custom rules: minLength, maxLength, regex, strongPassword.
 *
 * @template T - Type of the object to validate.
 * @param {T} data - The object containing field values to validate.
 * @param {ValidationSchema<T>} schema - The schema specifying validation rules for each field.
 * @returns {ValidationResult<T>} - Validation result with either validated data or error messages.
 */
export function validate<T extends Record<string, any>>(
  data: T,
  schema: ValidationSchema<T>
): ValidationResult<T> {
  const errors = {} as Record<keyof T, string>;

  for (const key in schema) {
    const rules = schema[key];
    const value = data[key];

    // Required check
    if (rules.required && (value === undefined || value === "")) {
      errors[key] = `${capitalize(key)} is required`;
      continue;
    }

    // Skip further checks if not required & empty
    if (!rules.required && (value === undefined || value === "")) {
      continue;
    }

    const lowerKey = key.toLowerCase();

    // Auto rules
    if (lowerKey.includes("email")) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        errors[key] = "Invalid email format";
        continue;
      }
    }

    if (lowerKey.includes("password")) {
      if (typeof value === "string" && value.length < 8) {
        errors[key] = "Password must be at least 8 characters";
        continue;
      }
      if (rules.strongPassword) {
        const strongRegex =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        if (!strongRegex.test(value)) {
          errors[key] =
            "Password must contain at least 8 characters, including uppercase, lowercase, number, and special character";
          continue;
        }
      }
    }

    if (lowerKey.includes("name")) {
      if (typeof value === "string" && value.length < 2) {
        errors[key] = "Name must be at least 2 characters";
        continue;
      }
    }

    if (lowerKey.includes("phone")) {
      const phoneRegex = /^\+?[0-9]{7,15}$/;
      if (!phoneRegex.test(value)) {
        errors[key] = "Invalid phone number";
        continue;
      }
    }

    if (lowerKey.includes("username")) {
      const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
      if (!usernameRegex.test(value)) {
        errors[key] =
          "Username must be 3-20 characters, only letters, numbers, and underscores";
        continue;
      }
    }

    if (lowerKey.includes("url") || lowerKey.includes("website")) {
      try {
        new URL(value);
      } catch {
        errors[key] = "Invalid URL";
        continue;
      }
    }

    if (lowerKey.includes("age")) {
      if (isNaN(value) || value < 0 || value > 120) {
        errors[key] = "Invalid age";
        continue;
      }
    }

    // Custom minLength
    if (rules.minLength && typeof value === "string" && value.length < rules.minLength) {
      errors[key] = `${capitalize(key)} must be at least ${rules.minLength} characters`;
      continue;
    }

    // Custom maxLength
    if (rules.maxLength && typeof value === "string" && value.length > rules.maxLength) {
      errors[key] = `${capitalize(key)} must be less than ${rules.maxLength} characters`;
      continue;
    }

    // Custom regex
    if (rules.regex && !rules.regex.test(value)) {
      errors[key] = `${capitalize(key)} is invalid`;
      continue;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return { success: true, data };
}

/**
 * Capitalizes the first character of a string.
 * @param {string} str - The string to capitalize.
 * @returns {string} - The capitalized string.
 */
function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}