/**
 * Adds the GitHub Pages base path ("/shaikAbdul") in front of files in /public.
 * Example: assetPath('/Shaik_Abdul_Bari_Resume.pdf') -> '/shaikAbdul/Shaik_Abdul_Bari_Resume.pdf'
 */
export function assetPath(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
