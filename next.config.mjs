/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
};

 const cspHeader = `
   default-src 'self';
   script-src 'self';
   style-src 'self';
   img-src 'self' data:;
   object-src 'none';
   base-uri 'self';
   frame-ancestors 'none';
 `.replace(/\s{2,}/g, ' ').trim()
 module.exports = {
   async headers() {
     return [{
       source: '/(.*)',
       headers: [
// apply to every route
        { key: 'Content-Security-Policy', value: cspHeader },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
], }]
}, }

export default nextConfig;
