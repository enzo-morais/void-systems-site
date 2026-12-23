import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Política de conteúdo: o site só carrega arquivos do próprio endereço.
// 'unsafe-inline' em script/style é exigido pelo Next (scripts de hidratação e estilos inline).
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  ...(isProd ? [{ key: "Content-Security-Policy", value: csp }] : []),
];

// Endereços que existiam antes de o site virar só vitrine: levam ao início, para links antigos não caírem em erro.
const antigos = ["/bots", "/produtos", "/equipe", "/login", "/perfil", "/meus-bots", "/discloud", "/dashboard"];

// Página Clientes desativada por enquanto. Para voltar: apague esta linha e devolva "/clientes" ao menu (SiteHeader) e ao sitemap.
const desativadas = ["/clientes"];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [...antigos, ...desativadas].map((p) => ({ source: `${p}/:resto*`, destination: "/", permanent: false }));
  },
  images: { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
