// Configuration for Deno functions
export const config = {
  // Your Node.js backend API URL
  apiUrl: Deno.env.get("API_URL") || "http://localhost:5000/api",
  
  // OpenAI
  openaiKey: Deno.env.get("OPENAI_API_KEY") || "",
  assistantId: Deno.env.get("OPENAI_ASSISTANT_ID") || "",
  
  // Email (SMTP)
  smtp: {
    host: Deno.env.get("SMTP_HOST") || "",
    port: parseInt(Deno.env.get("SMTP_PORT") || "587"),
    secure: Deno.env.get("SMTP_SECURE") === "true",
    user: Deno.env.get("SMTP_USER") || "",
    pass: Deno.env.get("SMTP_PASS") || "",
    from: Deno.env.get("FROM_EMAIL") || "info@mentrai.es"
  },
  
  // JWT Secret (same as Node.js backend)
  jwtSecret: Deno.env.get("JWT_SECRET") || "your-secret-key",
  
  // Blog admin
  blogAdminPassword: Deno.env.get("BLOG_ADMIN_PASSWORD") || ""
};

// Helper to verify JWT token
export async function verifyToken(token: string) {
  try {
    // Call your Node.js backend to verify the token
    const response = await fetch(`${config.apiUrl}/auth/verify`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });
    
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

// Helper to make authenticated requests to your backend
export async function apiRequest(endpoint: string, options: any = {}) {
  const url = `${config.apiUrl}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }
  
  return await response.json();
}
