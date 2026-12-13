import { Component, Signal, computed, signal } from '@angular/core';
import { DEGRAU_TOPICS } from './data/degrau-topics';
import { DayEntry, StudyDataService } from './services/study-data.service';

type Tab = 'agenda' | 'degrau' | 'relatorio';

interface CalendarCell {
  date: string;
  day: number;
  inMonth: boolean;
}

const emptyEntry = (): DayEntry => ({
  reflection: '',
  volunteerHours: 0,
  teachingHours: 0,
  topics: {},
});

const MOCK_EMAIL = 'usuario@email.com';
const MOCK_PASSWORD = '123';

const localDateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const fromDateKey = (date: string): Date => {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
};

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly topics = DEGRAU_TOPICS;
  protected readonly weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  protected readonly today = localDateKey(new Date());
  protected readonly store: StudyDataService;
  protected readonly entries: Signal<Record<string, DayEntry>>;
  protected readonly status: Signal<string>;
  protected readonly todayLabel = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  protected readonly activeTab = signal<Tab>('agenda');
  protected readonly selectedDate = signal(this.today);
  protected readonly viewMonth = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  protected readonly reportMonth = signal(this.today.slice(0, 7));
  protected readonly panelOpen = signal(false);
  protected readonly expandedDailyTopics = signal(new Set<string>());
  protected readonly expandedReferenceTopics = signal(new Set<string>(['1']));
  protected readonly authenticated = signal(false);
  protected readonly loginEmail = signal('');
  protected readonly loginPassword = signal('');
  protected readonly loginError = signal('');

  protected readonly calendarCells = computed(() => {
    const month = this.viewMonth();
    const offset = (new Date(month.getFullYear(), month.getMonth(), 1).getDay() + 6) % 7;
    return Array.from({ length: 42 }, (_, index): CalendarCell => {
      const date = new Date(month.getFullYear(), month.getMonth(), index - offset + 1);
      return {
        date: localDateKey(date),
        day: date.getDate(),
        inMonth: date.getMonth() === month.getMonth(),
      };
    });
  });

  protected readonly calendarTitle = computed(() =>
    new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(this.viewMonth()),
  );

  protected readonly selectedDateLabel = computed(() =>
    new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(fromDateKey(this.selectedDate())),
  );

  protected readonly currentEntry = computed(() => {
    const entry = this.entries()[this.selectedDate()];
    return entry ? { ...emptyEntry(), ...entry, topics: { ...entry.topics } } : emptyEntry();
  });

  protected readonly report = computed(() => {
    const month = this.reportMonth();
    const entries = this.entries();
    const monthEntries = Object.entries(entries).filter(([date]) => date.startsWith(`${month}-`));
    const filledEntries = monthEntries.filter(([, entry]) => this.isFilled(entry));
    const [year, monthNumber] = month.split('-').map(Number);
    const daysInMonth = new Date(year, monthNumber, 0).getDate();
    const topicCounts = this.topics.map((topic) => ({
      topic,
      count: filledEntries.filter(([, entry]) => Boolean(entry.topics[topic.id]?.trim())).length,
    }));
    const volunteerHours = monthEntries.reduce((sum, [, entry]) => sum + entry.volunteerHours, 0);
    const teachingHours = monthEntries.reduce((sum, [, entry]) => sum + entry.teachingHours, 0);

    return {
      daysInMonth,
      daysFilled: filledEntries.length,
      frequency: daysInMonth ? Math.round((filledEntries.length / daysInMonth) * 100) : 0,
      topicCounts,
      volunteerHours,
      teachingHours,
      totalHours: volunteerHours + teachingHours,
      filledDays: filledEntries.map(([date]) => Number(date.slice(-2))).sort((a, b) => a - b),
    };
  });

  protected readonly reportTitle = computed(() => {
    const [year, month] = this.reportMonth().split('-').map(Number);
    return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(
      new Date(year, month - 1, 1),
    );
  });

  constructor(store: StudyDataService) {
    this.store = store;
    this.entries = store.entries;
    this.status = store.status;
  }

  protected login(event: SubmitEvent): void {
    event.preventDefault();
    if (
      this.loginEmail().trim().toLowerCase() === MOCK_EMAIL &&
      this.loginPassword() === MOCK_PASSWORD
    ) {
      this.authenticated.set(true);
      this.loginPassword.set('');
      this.loginError.set('');
      return;
    }
    this.loginError.set('E-mail ou senha incorretos. Tente novamente.');
  }

  protected logout(): void {
    this.authenticated.set(false);
    this.loginPassword.set('');
  }

  protected updateLoginEmail(value: string): void {
    this.loginEmail.set(value);
    this.loginError.set('');
  }

  protected updateLoginPassword(value: string): void {
    this.loginPassword.set(value);
    this.loginError.set('');
  }

  protected setTab(tab: Tab): void {
    this.activeTab.set(tab);
    this.panelOpen.set(false);
  }

  protected navigateCalendar(offset: number): void {
    const month = this.viewMonth();
    this.viewMonth.set(new Date(month.getFullYear(), month.getMonth() + offset, 1));
  }

  protected chooseDate(cell: CalendarCell): void {
    this.selectedDate.set(cell.date);
    if (!cell.inMonth) {
      const date = fromDateKey(cell.date);
      this.viewMonth.set(new Date(date.getFullYear(), date.getMonth(), 1));
    }
    this.panelOpen.set(true);
  }

  protected goToToday(): void {
    this.selectedDate.set(this.today);
    this.viewMonth.set(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    this.panelOpen.set(true);
  }

  protected hasEntry(date: string): boolean {
    const entry = this.entries()[date];
    return entry ? this.isFilled(entry) : false;
  }

  protected isSelected(date: string): boolean {
    return this.selectedDate() === date;
  }

  protected accessibleDate(date: string): string {
    return new Intl.DateTimeFormat('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(fromDateKey(date));
  }

  protected isFilled(entry: DayEntry): boolean {
    return (
      Boolean(entry.reflection.trim()) ||
      entry.volunteerHours > 0 ||
      entry.teachingHours > 0 ||
      Object.values(entry.topics).some((text) => Boolean(text.trim()))
    );
  }

  protected updateReflection(value: string): void {
    this.updateEntry({ reflection: value });
  }

  protected updateHours(field: 'volunteerHours' | 'teachingHours', value: string): void {
    const parsed = Number(value);
    this.updateEntry({ [field]: Number.isFinite(parsed) ? Math.max(0, parsed) : 0 });
  }

  protected updateTopic(topicId: string, value: string): void {
    const entry = this.currentEntry();
    this.updateEntry({ topics: { ...entry.topics, [topicId]: value } });
  }

  protected isTopicComplete(topicId: string): boolean {
    return Boolean(this.currentEntry().topics[topicId]?.trim());
  }

  protected isDailyTopicExpanded(topicId: string): boolean {
    return this.expandedDailyTopics().has(topicId);
  }

  protected toggleDailyTopic(topicId: string): void {
    this.expandedDailyTopics.update((current) => {
      const next = new Set(current);
      next.has(topicId) ? next.delete(topicId) : next.add(topicId);
      return next;
    });
  }

  protected isReferenceExpanded(topicId: string): boolean {
    return this.expandedReferenceTopics().has(topicId);
  }

  protected toggleReferenceTopic(topicId: string): void {
    this.expandedReferenceTopics.update((current) => {
      const next = new Set(current);
      next.has(topicId) ? next.delete(topicId) : next.add(topicId);
      return next;
    });
  }

  protected closePanel(): void {
    this.panelOpen.set(false);
  }

  protected onReportMonthChange(value: string): void {
    if (/^\d{4}-\d{2}$/.test(value)) {
      this.reportMonth.set(value);
    }
  }

  protected formatHours(value: number): string {
    return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
  }

  protected exportData(): void {
    const file = new Blob([this.store.exportBackup()], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = `degrau-backup-${this.today}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  protected async importData(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    try {
      this.store.importBackup(await file.text());
    } catch {
      this.store.reportError('Não foi possível ler o arquivo selecionado.');
    } finally {
      input.value = '';
    }
  }

  private updateEntry(change: Partial<DayEntry>): void {
    const entry = this.currentEntry();
    this.store.saveEntry(this.selectedDate(), {
      ...entry,
      ...change,
      topics: change.topics ?? entry.topics,
    });
  }
}
