export async function GET(request: Request) {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'
  const targetUrl = `${backendUrl}/api/sample-audit/`
  
  console.log('[sample-audit] Backend URL:', backendUrl)
  console.log('[sample-audit] Fetching from:', targetUrl)
  
  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    
    console.log('[sample-audit] Response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('[sample-audit] Backend error:', errorText)
      return new Response(JSON.stringify({ 
        error: `Backend error: ${response.status}`,
        details: errorText,
        backendUrl: backendUrl,
        targetUrl: targetUrl
      }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    
    const data = await response.json()
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('[sample-audit] Fetch error:', error)
    return new Response(JSON.stringify({ 
      error: 'Failed to fetch sample audit data',
      details: String(error),
      backendUrl: backendUrl
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
