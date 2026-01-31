import { config } from "../config.ts";

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  try {
    const { password } = await req.json();
    
    if (!password) {
      return Response.json({ 
        error: 'password is required' 
      }, { status: 400 });
    }
    
    const correctPassword = config.blogAdminPassword;
    
    if (password === correctPassword) {
      return Response.json({ 
        success: true,
        message: 'Authentication successful'
      });
    }
    
    return Response.json({ 
      success: false, 
      message: "Invalid password" 
    }, { status: 401 });
  } catch (error) {
    console.error('Error authenticating blog admin:', error);
    return Response.json({ 
      error: error.message || 'Authentication failed'
    }, { status: 500 });
  }
});
