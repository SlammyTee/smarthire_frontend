// app/services/apiService.ts

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

// 🔁 Refresh access token
async function refreshAccessToken(): Promise<string | null> {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    const refresh = localStorage.getItem("refreshToken");

    if (!refresh) return null;

    try {
        const response = await fetch(`${baseUrl}/api/token/refresh/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ refresh }),
        });

        if (!response.ok) throw new Error("Refresh failed");

        const data = await response.json();

        localStorage.setItem("accessToken", data.access);

        return data.access;
    } catch (error) {
        // ❌ Refresh failed → logout
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        if (typeof window !== "undefined") {
            window.location.href = "/auth/login";
        }

        return null;
    }
}

// 🔐 Centralized fetch with auto-refresh
async function fetchWithAuth(url: string, options: RequestInit = {}) {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    let accessToken = localStorage.getItem("accessToken");

    const makeRequest = async (token: string | null) => {
        return fetch(`${baseUrl}${url}`, {
            ...options,
            headers: {
                ...(options.headers || {}),
                Authorization: token ? `Bearer ${token}` : "",
            },
        });
    };

    let response = await makeRequest(accessToken);

    // 🔥 If expired → refresh
    if (response.status === 401) {
        if (!isRefreshing) {
            isRefreshing = true;
            refreshPromise = refreshAccessToken();
        }

        const newToken = await refreshPromise;
        isRefreshing = false;

        if (!newToken) {
            throw new Error("Session expired. Please login again.");
        }

        // Retry original request
        response = await makeRequest(newToken);
    }

    return response;
}

const apiService = {

    // 🔓 Public POST (no token)
    postWithoutToken: async function (url: string, data: any): Promise<any> {
        const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

        const response = await fetch(`${baseUrl}${url}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const contentType = response.headers.get("content-type");

        let responseData;
        if (contentType && contentType.includes("application/json")) {
            responseData = await response.json();
        } else {
            responseData = await response.text();
        }

        if (!response.ok) {
            throw new Error(
                typeof responseData === "string"
                    ? responseData
                    : responseData?.error || `Error ${response.status}`
            );
        }

        return responseData;
    },

    // 🔐 POST with token
    postWithToken: async function(url: string, data: any): Promise<any> {
        const response = await fetchWithAuth(url, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Error ${response.status}: ${text}`);
        }

        return response.json();
    },

    // 📄 Upload (FormData)
    uploadResume: async function(url: string, data: any): Promise<any> {
        const response = await fetchWithAuth(url, {
            method: 'POST',
            body: data,
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Error ${response.status}: ${text}`);
        }

        return response.json();
    },

    // 🔐 GET
    getWithToken: async function(url: string): Promise<any> {
        const response = await fetchWithAuth(url, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Error ${response.status}: ${text}`);
        }

        return response.json();
    },

    // 🔐 PATCH
    patchWithToken: async function (url: string, data: Record<string, any>): Promise<any> {
        const response = await fetchWithAuth(url, {
            method: "PATCH",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Error ${response.status}: ${text}`);
        }

        return response.json();
    },

    // 🔐 PUT
    putWithToken: async function (url: string, data: any): Promise<any> {
        const response = await fetchWithAuth(url, {
            method: "PUT",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Error ${response.status}: ${text}`);
        }

        return response.json();
    },

    // 🔐 DELETE
    deleteWithToken: async function (url: string): Promise<any> {
        const response = await fetchWithAuth(url, {
            method: "DELETE",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Error ${response.status}: ${text}`);
        }

        if (response.status === 204) return null;

        return response.json();
    },
};

export default apiService;