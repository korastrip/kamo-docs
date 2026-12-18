import { logoSVG } from '../data/logo';

export function GET() {
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${logoSVG()}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}
