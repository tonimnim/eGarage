const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type RequestOptions = RequestInit & {
  params?: Record<string, string>;
};

async function getCsrfToken(): Promise<void> {
  await fetch(`${API_URL}/sanctum/csrf-cookie`, {
    credentials: "include",
  });
}

export async function api(
  endpoint: string,
  options: RequestOptions = {}
): Promise<Response> {
  const { params, headers: customHeaders, ...rest } = options;

  let url = `${API_URL}${endpoint}`;
  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  const headers: HeadersInit = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...customHeaders,
  };

  // Include XSRF token from cookie if available
  if (typeof document !== "undefined") {
    const xsrfToken = document.cookie
      .split("; ")
      .find((row) => row.startsWith("XSRF-TOKEN="))
      ?.split("=")[1];
    if (xsrfToken) {
      (headers as Record<string, string>)["X-XSRF-TOKEN"] =
        decodeURIComponent(xsrfToken);
    }
  }

  const response = await fetch(url, {
    credentials: "include",
    headers,
    ...rest,
  });

  return response;
}

// Initialize CSRF protection before mutating requests
export async function initCsrf(): Promise<void> {
  await getCsrfToken();
}
