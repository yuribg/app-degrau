import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the Degrau navigation and all reference topics', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Sua jornada');
    const referenceTab = Array.from(compiled.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Degrau'),
    );
    referenceTab?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.reference-card').length).toBe(6);
  });
});
