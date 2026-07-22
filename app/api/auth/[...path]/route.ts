/**
 * API proxy route for authentication endpoints
 * Proxies requests to the backend Express server
 */

export async function POST(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const endpoint = path.join('/');
  
  const backendUrl = `http://localhost:5000/auth/${endpoint}`;
  
  try {
    const body = await request.json();
    
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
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

export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const endpoint = path.join('/');
  
  const backendUrl = `http://localhost:5000/auth/${endpoint}`;
  const authHeader = request.headers.get('authorization');
  
  try {
    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader && { 'Authorization': authHeader }),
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
