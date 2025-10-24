import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import getOrCreateDB from './models/server/dbSetup'
import getOrCreateStorage from './models/server/storage.collection'

// Cache the setup promise to run only once
let setupPromise: Promise<void> | null = null;

const initializeAppwrite = () => {
  if (!setupPromise) {
    setupPromise = Promise.all([
      getOrCreateDB(),
      getOrCreateStorage(),
    ]).then(() => {
      console.log("✅ Appwrite initialized successfully");
    }).catch((err) => {
      console.error("❌ Appwrite setup error:", err);
      // Reset promise to allow retry on next request
      setupPromise = null;
      throw err;
    });
  }
  return setupPromise;
};

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  // Initialize Appwrite only once (non-blocking)
  initializeAppwrite().catch(() => {
    // Silently fail - already logged
  });
  
  return NextResponse.next()
}
 
// See "Matching Paths" below to learn more
export const config = {
  /* match all request paths except for the the ones that starts with:
  - api
  - _next/static
  - _next/image
  - favicon.com

  */
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
}