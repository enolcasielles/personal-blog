import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  transpilePackages: ['next-mdx-remote'],
  headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

// Next necesita `unsafe-eval` solo en desarrollo (React Refresh).
const unsafeEval = process.env.NODE_ENV === 'development' ? "'unsafe-eval'" : '';

// `unsafe-inline` sigue siendo necesario en scripts: las páginas son estáticas
// y Next inyecta scripts inline sin nonce.
const ContentSecurityPolicy = `
    default-src 'self' vercel.live;
    script-src 'self' 'unsafe-inline' ${unsafeEval} vercel.live va.vercel-scripts.com www.googletagmanager.com;
    style-src 'self' 'unsafe-inline' vercel.live;
    img-src 'self' blob: data: vercel.live vercel.com www.googletagmanager.com *.google-analytics.com;
    media-src 'self';
    connect-src 'self' vercel.live wss://ws-us3.pusher.com vitals.vercel-insights.com www.googletagmanager.com *.google-analytics.com *.analytics.google.com;
    font-src 'self' data: vercel.live assets.vercel.com;
    frame-src 'self' vercel.live;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
`;

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains; preload',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

export default withNextIntl(nextConfig);
