import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const htmlPath = path.join(process.cwd(), 'public', 'index.html');
    let html = fs.readFileSync(htmlPath, 'utf8');
    
    const url = new URL(request.url);
    if (url.pathname !== '/') {
      // Strip TSR hydration state so the client router handles the route from scratch
      html = html.replace(/<script class="\$tsr"[\s\S]*?<\/script>/, '');
      // Strip the pre-rendered HTML to avoid hydration mismatch
      html = html.replace(/<main class="min-h-dvh">[\s\S]*?<\/main>/, '<main class="min-h-dvh"></main>');
    }

    return new NextResponse(html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  } catch (err) {
    console.error('Error reading index.html:', err);
    return new NextResponse('Not found', { status: 404 });
  }
}
