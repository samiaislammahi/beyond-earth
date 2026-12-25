import type { NextConfig } from "next";

function getSupabaseOrigins(): string[] {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!raw) return ["https://*.supabase.co", "wss://*.supabase.co"];

  try {
    const parsed = new URL(raw);
    const origins = new Set<string>([
      "https://*.supabase.co",
      "wss://*.supabase.co",
      parsed.origin,
    ]);
    if (parsed.protocol === "https:") {
      origins.add(`wss://${parsed.host}`);
    } else if (parsed.protocol === "http:") {
      origins.add(`ws://${parsed.host}`);
    }
    return Array.from(origins);
  } catch {
    return ["https://*.supabase.co", "wss://*.supabase.co"];
  }
}

function buildContentSecurityPolicy(): string {
  const isDev = process.env.NODE_ENV !== "production";
  const supabaseOrigins = getSupabaseOrigins().join(" ");

  const directives = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${supabaseOrigins}${isDev ? " ws: http://localhost:* http://127.0.0.1:*" : ""}`,
    "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isDev ? [] : ["upgrade-insecure-requests"]),
  ];

  return directives.join("; ");
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const isProd = process.env.NODE_ENV === "production";
    const securityHeaders = [
      {
        key: "Content-Security-Policy",
        value: buildContentSecurityPolicy(),
      },
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "X-Frame-Options",
        value: "DENY",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      {
        key: "X-DNS-Prefetch-Control",
        value: "off",
      },
      ...(isProd
        ? [
            {
              key: "Strict-Transport-Security",
              value: "max-age=63072000; includeSubDomains; preload",
            },
          ]
        : []),
    ];

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
