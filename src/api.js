const API_BASE_URL = "/api";

export class ApiError extends Error {
    constructor(message, errors) {
        super(message);
        this.name = "ApiError";
        this.errors = errors || {};
    }
}

async function request(path, options = {}) {
    const res = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    });

    const contentType = res.headers.get("content-type");
    const isJson = contentType && contentType.includes("application/json");
    const body = isJson ? await res.json() : await res.text();

    if (!res.ok) {
        const message = (isJson && body.message) || `API error: ${res.status} ${res.statusText}`;
        const errors = (isJson && body.errors) || {};
        throw new ApiError(message, errors);
    }

    return isJson ? body : { message: null, data: body, errors: {} };
}

export const api = {
    get: (path) => request(path, { method: "GET" }),
    post: (path, body) => request(path, { method: "POST", body: JSON.stringify(body) }),
    put: (path, body) => request(path, { method: "PUT", body: JSON.stringify(body) }),
    del: (path) => request(path, { method: "DELETE" }),
};

export default api;