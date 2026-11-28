import axios from "axios";

interface ApiErrorBody {
  message?: string;
}

export function getApiErrorMessage(
  error: unknown,
  fallback: string,
  maskedStatuses: number[] = [],
): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (error.response && maskedStatuses.includes(error.response.status)) {
      return fallback;
    }

    return error.response?.data?.message || fallback;
  }

  return fallback;
}
