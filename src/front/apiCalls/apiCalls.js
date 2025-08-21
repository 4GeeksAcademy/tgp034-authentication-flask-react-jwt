baseUrl =
  "https://bug-free-space-xylophone-j9vp95r4754fq9x-3001.app.github.dev/api/";

export async function RegisterUser(email, password) {
  try {
    const response = await fetch(`${baseUrl}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return await response.json();
  } catch (error) {
    console.error("There was a problem with the fetch operation:", error);
  }
}

export async function LoginUser(email, password) {
  try {
    const response = await fetch(`${baseUrl}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    if (response.status === 401) {
      throw "Invalid credentials";
    } else if (response.status === 400) {
      throw "Invalid email or password format";
    }

    const data = await response.json();
    token = data.access_token;
    localStorage.setItem("jwt-token", token);
    return token;
  } catch (error) {
    console.error("There was a problem with the fetch operation:", error);
  }
}

export async function AccessPrivate() {
  const token = localStorage.getItem("jwt-token");

  try {
    const response = await fetch(`${baseUrl}/protected`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw Error("There was a problem in the login request");
    } 

    return await response.json();
    
  } catch (error) {
    console.error("There was a problem with the fetch operation:", error);
  }
}
