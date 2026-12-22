export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

/** El nombre del archivo es el que ve quien lo descarga. /cv.pdf redirige aquí. */
export const CV_URL = "/CV_Alberto_Garcia_Backend_Java.pdf";
