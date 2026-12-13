import { Injectable, signal } from '@angular/core';

export interface DayEntry {
  reflection: string;
  volunteerHours: number;
  teachingHours: number;
  topics: Record<string, string>;
}

const STORAGE_PREFIX = 'degrau:entry:';
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

@Injectable({ providedIn: 'root' })
export class StudyDataService {
  readonly entries = signal<Record<string, DayEntry>>({});
  readonly status = signal('');

  constructor() {
    this.loadEntries();
  }

  saveEntry(date: string, entry: DayEntry): void {
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${date}`, JSON.stringify(entry));
      this.entries.update((current) => ({ ...current, [date]: entry }));
      this.status.set('Salvo');
    } catch {
      this.status.set('Não foi possível salvar neste dispositivo.');
    }
  }

  exportBackup(): string {
    return JSON.stringify({ version: 1, entries: this.entries() }, null, 2);
  }

  reportError(message: string): void {
    this.status.set(message);
  }

  importBackup(contents: string): void {
    try {
      const backup: unknown = JSON.parse(contents);
      if (!this.isBackup(backup)) {
        throw new Error('O arquivo não tem o formato de backup esperado.');
      }

      const entries = this.normalizeEntries(backup.entries);
      const previous = this.readStoredItems();
      try {
        this.clearStoredEntries();
        for (const [date, entry] of Object.entries(entries)) {
          localStorage.setItem(`${STORAGE_PREFIX}${date}`, JSON.stringify(entry));
        }
      } catch {
        this.clearStoredEntries();
        for (const [key, value] of previous) {
          localStorage.setItem(key, value);
        }
        throw new Error('Não foi possível importar o backup neste dispositivo.');
      }

      this.entries.set(entries);
      this.status.set('Backup importado');
    } catch (error) {
      this.status.set(
        error instanceof Error ? error.message : 'Não foi possível ler o backup.',
      );
    }
  }

  private loadEntries(): void {
    try {
      this.entries.set(this.readStoredEntries());
    } catch {
      this.status.set('Não foi possível ler os registros salvos neste dispositivo.');
    }
  }

  private readStoredEntries(): Record<string, DayEntry> {
    const stored: Record<string, DayEntry> = {};
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (!key?.startsWith(STORAGE_PREFIX)) {
        continue;
      }
      const date = key.slice(STORAGE_PREFIX.length);
      const raw = localStorage.getItem(key);
      if (raw === null) {
        continue;
      }
      try {
        const parsed: unknown = JSON.parse(raw);
        if (this.isDateKey(date) && this.isDayEntry(parsed)) {
          stored[date] = parsed;
        } else {
          this.status.set(`Um registro de ${date} não pôde ser carregado.`);
        }
      } catch {
        this.status.set(`Um registro de ${date} está corrompido e não pôde ser carregado.`);
      }
    }
    return stored;
  }

  private normalizeEntries(input: Record<string, unknown>): Record<string, DayEntry> {
    const normalized: Record<string, DayEntry> = {};
    for (const [date, value] of Object.entries(input)) {
      if (!this.isDateKey(date) || !this.isDayEntry(value)) {
        throw new Error(`O registro de ${date} é inválido.`);
      }
      normalized[date] = {
        reflection: value.reflection,
        volunteerHours: value.volunteerHours,
        teachingHours: value.teachingHours,
        topics: { ...value.topics },
      };
    }
    return normalized;
  }

  private readStoredItems(): Array<[string, string]> {
    const stored: Array<[string, string]> = [];
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key?.startsWith(STORAGE_PREFIX)) {
        const value = localStorage.getItem(key);
        if (value !== null) {
          stored.push([key, value]);
        }
      }
    }
    return stored;
  }

  private isDateKey(value: string): boolean {
    if (!DATE_PATTERN.test(value)) {
      return false;
    }
    const [year, month, day] = value.split('-').map(Number);
    const parsed = new Date(0);
    parsed.setFullYear(year, month - 1, day);
    parsed.setHours(0, 0, 0, 0);
    return (
      parsed.getFullYear() === year &&
      parsed.getMonth() === month - 1 &&
      parsed.getDate() === day
    );
  }

  private clearStoredEntries(): void {
    const keys: string[] = [];
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      if (key?.startsWith(STORAGE_PREFIX)) {
        keys.push(key);
      }
    }
    keys.forEach((key) => localStorage.removeItem(key));
  }

  private isBackup(value: unknown): value is { version: number; entries: Record<string, unknown> } {
    return (
      typeof value === 'object' &&
      value !== null &&
      'version' in value &&
      value.version === 1 &&
      'entries' in value &&
      typeof value.entries === 'object' &&
      value.entries !== null &&
      !Array.isArray(value.entries)
    );
  }

  private isDayEntry(value: unknown): value is DayEntry {
    if (typeof value !== 'object' || value === null || !('topics' in value)) {
      return false;
    }
    const entry = value as Partial<DayEntry>;
    return (
      typeof entry.reflection === 'string' &&
      typeof entry.volunteerHours === 'number' &&
      Number.isFinite(entry.volunteerHours) &&
      entry.volunteerHours >= 0 &&
      typeof entry.teachingHours === 'number' &&
      Number.isFinite(entry.teachingHours) &&
      entry.teachingHours >= 0 &&
      typeof entry.topics === 'object' &&
      entry.topics !== null &&
      !Array.isArray(entry.topics) &&
      Object.values(entry.topics).every((text) => typeof text === 'string')
    );
  }
}
