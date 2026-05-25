import "server-only";

const publicPrefix = "NEXT_PUBLIC_";

export function getServerEnv(name: string, fallback?: string) {
  if (name.startsWith(publicPrefix)) {
    throw new Error(`Server env helper must not read public variable: ${name}`);
  }

  return process.env[name] ?? fallback;
}

export function requireServerEnv(name: string) {
  const value = getServerEnv(name);

  if (!value) {
    throw new Error(`Missing required server environment variable: ${name}`);
  }

  return value;
}
