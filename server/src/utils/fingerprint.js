import { createHash } from 'node:crypto';

export function maskSecrets(text) {
  return text
    .replace(/(mongodb(?:\+srv)?:\/\/)[^\s'"]+@/gi, '$1<credentials>@')
    .replace(/\bBearer\s+[\w.~+/=-]+/gi, 'Bearer <token>')
        .replace(/((?:password|passwd|token|secret|api_?key)["']?\s*[:=]\s*)(["']?)[^\s,"'}]+/gi, '$1$2<hidden>')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '<email>');
}

export function normalize(text) {
  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean);
  const message = lines.find((line) => /Error\b|Exception/.test(line)) ?? lines[0] ?? '';
  const frames = lines
    .filter((line) => line.startsWith('at ') && !/node_modules|node:/.test(line))
    .slice(0, 3);

  return [message, ...frames]
    .join('\n')
    .replace(/\d{4}-\d\d-\d\d[T ][\d:.]+Z?/g, '<time>')
    .replace(/\b[0-9a-f]{24}\b/gi, '<id>')
    .replace(/(?:[A-Za-z]:)?(?:[\\/][^\\/:\s'"()]+)+[\\/]/g, '')
    .replace(/(\.[cm]?[jt]sx?):\d+(:\d+)?/g, '$1');
}

export function fingerprint(text) {
  return createHash('sha256').update(normalize(maskSecrets(text))).digest('hex');
}