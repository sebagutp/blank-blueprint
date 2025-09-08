// In-memory store for temporary access tokens
// This will reset when the server restarts, which is desired for security
const tokenStore = new Map<string, { timestamp: number; used: boolean }>();

// Clean up expired tokens (older than 5 minutes)
const EXPIRATION_TIME = 5 * 60 * 1000; // 5 minutes

export function generateThankYouToken(): string {
  const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
  const timestamp = Date.now();
  
  // Clean up old tokens before adding new one
  cleanupExpiredTokens();
  
  tokenStore.set(token, { timestamp, used: false });
  return token;
}

export function validateAndConsumeToken(token: string): boolean {
  const tokenData = tokenStore.get(token);
  
  if (!tokenData) {
    return false; // Token doesn't exist
  }
  
  if (tokenData.used) {
    return false; // Token already used
  }
  
  const isExpired = Date.now() - tokenData.timestamp > EXPIRATION_TIME;
  if (isExpired) {
    tokenStore.delete(token);
    return false; // Token expired
  }
  
  // Mark token as used and remove from store
  tokenStore.delete(token);
  return true;
}

function cleanupExpiredTokens(): void {
  const now = Date.now();
  for (const [token, data] of tokenStore.entries()) {
    if (now - data.timestamp > EXPIRATION_TIME) {
      tokenStore.delete(token);
    }
  }
}

// Clean up expired tokens every 10 minutes
setInterval(cleanupExpiredTokens, 10 * 60 * 1000);