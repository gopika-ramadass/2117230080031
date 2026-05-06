import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Helper to get credentials from auth.json
function getCredentials() {
  try {
    const filePath = path.join(process.cwd(), '..', 'auth.json');
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error('Failed to read auth.json:', error);
    return null;
  }
}

async function getNewToken(creds: any) {
  try {
    const response = await fetch("http://20.207.122.201/evaluation-service/auth", {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(creds),
    });
    const data = await response.json();
    return data.access_token;
  } catch (error) {
    console.error('Failed to refresh token:', error);
    return null;
  }
}

// Memory cache for the token
let cachedToken = "";

const API_BASE = "http://20.207.122.201/evaluation-service/notifications";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const url = new URL(API_BASE);
  searchParams.forEach((value, key) => url.searchParams.append(key, value));

  const creds = getCredentials();
  if (!creds) {
    return NextResponse.json({ error: "Configuration missing (auth.json)" }, { status: 500 });
  }

  // Use cached token or get a new one
  if (!cachedToken) {
    cachedToken = await getNewToken(creds);
  }

  try {
    let response = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${cachedToken}` },
      cache: 'no-store'
    });

    // If 401, refresh token and retry once
    if (response.status === 401) {
      console.log("Token expired, refreshing...");
      cachedToken = await getNewToken(creds);
      response = await fetch(url.toString(), {
        headers: { Authorization: `Bearer ${cachedToken}` },
        cache: 'no-store'
      });
    }

    if (!response.ok) {
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
