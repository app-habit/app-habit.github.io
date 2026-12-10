import vi, { type Dict } from './vi';
import en from './en';

export type Lang = 'vi' | 'en';
export type { Dict };
export const dict: Record<Lang, Dict> = { vi, en };
