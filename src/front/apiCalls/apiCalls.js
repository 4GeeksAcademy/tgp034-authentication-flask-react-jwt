const baseUrl =
  "https://bug-free-space-xylophone-j9vp95r4754fq9x-3001.app.github.dev/api";

export async function RegisterUser(email, password) {
  try {
    const response = await fetch(`${baseUrl}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || data.msg || "Network response was not ok");
    }
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
}

export async function LoginUser(email, password) {
  try {
    const response = await fetch(`${baseUrl}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || data.msg || "Network response was not ok");
    }

    const token = data.access_token;
    localStorage.setItem("authToken", token);
    return token;
  } catch (error) {
    throw new Error(error.message);
  }
}

export async function AccessPrivate() {
  const token = localStorage.getItem("authToken");

  try {
    const response = await fetch(`${baseUrl}/protected`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || data.msg || "Network response was not ok");
    }

    return token;
    
  } catch (error) {
    throw new Error(error.message);
  }
}
