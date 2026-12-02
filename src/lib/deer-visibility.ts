export function tampilkanRusa(path: string): boolean {
  const pathname = path.split(/[?#]/)[0] ?? "/";
  return !["/program", "/raksa-bumi", "/pasar-seni-garut-2026"].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}