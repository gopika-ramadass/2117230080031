import { NextRequest, NextResponse } from 'next/server';

const API_BASE = "http://20.207.122.201/evaluation-service/notifications";
const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJnb3Bpa2Euci4yMDIzLmNzYnNAcml0Y2hlbm5haS5lZHUuaW4iLCJleHAiOjE3NzgwNDg0MDAsImlhdCI6MTc3ODA0NzUwMCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImMwOTkyNzQzLTdmMjYtNDM1Yy05MzlkLTUwMDgxY2IxYmIyYyIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImdvcGlrYSByYW1hZGFzcyIsInN1YiI6IjM4MmJmZGQ5LTk4ZDItNDg2My1hNmJjLTAwZTA1OTE0ZTNhMCJ9LCJlbWFpbCI6ImdvcGlrYS5yLjIwMjMuY3Nic0ByaXRjaGVubmFpLmVkdS5pbiIsIm5hbWUiOiJnb3Bpa2EgcmFtYWRhc3MiLCJyb2xsTm8iOiIyMTE3MjMwMDgwMDMxIiwiYWNjZXNzQ29kZSI6IkJUQ0RxVCIsImNsaWVudElEIjoiMzgyYmZkZDktOThkMi00ODYzLWE2YmMtMDBlMDU5MTRlM2EwIiwiY2xpZW50U2VjcmV0IjoiVkJ5QUJ2UkFyakhYQnlBUCJ9.9LIY_DYPW9lhAsmejdP86_7mEsjzIQRfB62Osmh6EJ8";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = new URL(API_BASE);
  
  searchParams.forEach((value, key) => {
    url.searchParams.append(key, value);
  });

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
      // Ensure we don't cache too aggressively during development/evaluation
      cache: 'no-store'
    });

    if (!response.ok) {
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
