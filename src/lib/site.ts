import { load as yamlLoad } from 'js-yaml';
import siteRaw from '../content/settings/site.yml?raw';

export interface Sosial {
  instagram?: string;
  x?: string;
  facebook?: string;
  youtube?: string;
}

export interface SiteSettings {
  nama: string;
  tagline: string;
  deskripsi: string;
  footer_tentang?: string;
  kontak_email?: string;
  kontak_wa?: string;
  sosial?: Sosial;
  buletin?: {
    aktif?: boolean;
    judul?: string;
    teks?: string;
    action?: string;
  };
}

export const site: SiteSettings = yamlLoad(siteRaw) as SiteSettings;

/** Rubrik editorial — urutan menentukan navigasi & tampilan. */
export const RUBRIK = [
  { slug: 'nyeleneh', nama: 'Nyeleneh' },
  { slug: 'opini', nama: 'Opini' },
  { slug: 'esai', nama: 'Esai' },
  { slug: 'politik', nama: 'Politik' },
  { slug: 'pendidikan', nama: 'Pendidikan' },
  { slug: 'kultur', nama: 'Kultur' },
  { slug: 'liputan', nama: 'Liputan' },
] as const;

export type RubrikSlug = (typeof RUBRIK)[number]['slug'];

export function namaRubrik(slug: string): string {
  return RUBRIK.find((r) => r.slug === slug)?.nama ?? slug;
}

const BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

/** Format tanggal panjang Indonesia: 27 November 2026 */
export function fmtTanggal(d: Date): string {
  return `${d.getUTCDate()} ${BULAN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** Format ISO (YYYY-MM-DD) untuk schema/og. */
export function isoTanggal(d: Date): string {
  return d.toISOString().split('T')[0];
}

/** Estimasi waktu baca (200 kata/menit). */
export function waktuBaca(body: string): number {
  const kata = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(kata / 200));
}
