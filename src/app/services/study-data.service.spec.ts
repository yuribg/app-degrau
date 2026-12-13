import { TestBed } from '@angular/core/testing';
import { StudyDataService } from './study-data.service';

describe('StudyDataService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [StudyDataService] });
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('stores entries under their calendar date and publishes the saved value', () => {
    const store = TestBed.inject(StudyDataService);
    const entry = {
      reflection: 'Um dia de estudo',
      volunteerHours: 1.5,
      teachingHours: 0,
      topics: { '1': 'Uma reflexão' },
    };

    store.saveEntry('2026-12-13', entry);

    expect(JSON.parse(localStorage.getItem('degrau:entry:2026-12-13') || '{}')).toEqual(entry);
    expect(store.entries()['2026-12-13']).toEqual(entry);
    expect(store.status()).toBe('Salvo');
  });

  it('imports a valid backup and reports invalid backup data', () => {
    const store = TestBed.inject(StudyDataService);
    store.importBackup(JSON.stringify({
      version: 1,
      entries: {
        '2026-12-13': {
          reflection: '',
          volunteerHours: 0,
          teachingHours: 2,
          topics: {},
        },
      },
    }));

    expect(store.entries()['2026-12-13'].teachingHours).toBe(2);
    expect(store.status()).toBe('Backup importado');

    store.importBackup('{"version":2,"entries":{}}');
    expect(store.status()).toContain('formato de backup esperado');

    store.importBackup(JSON.stringify({
      version: 1,
      entries: {
        '2026-13-40': {
          reflection: '',
          volunteerHours: 0,
          teachingHours: 0,
          topics: {},
        },
      },
    }));
    expect(store.status()).toContain('registro de 2026-13-40 é inválido');
  });
});
