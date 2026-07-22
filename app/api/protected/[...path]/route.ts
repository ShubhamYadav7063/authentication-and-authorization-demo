/**
 * API proxy route for protected API endpoints
 * Proxies requests to the backend Express server
 */

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const endpoint = path.join('/');
  
  const backendUrl = `http://localhost:5000/api/${endpoint}`;
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader) {
    return Response.json(
      { error: 'Authorization header required' },
      { status: 401 }
    );
  }

  try {
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
      },
    });

    const data = await response.json();
    
    return Response.json(data, { status: response.status });
  } catch (error: any) {
    console.error('[v0] Proxy error:', error.message);
    return Response.json(
      { error: error.message || 'Proxy error' },
      { status: 500 }
    );
  }
}
