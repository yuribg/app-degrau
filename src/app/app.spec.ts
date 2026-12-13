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
    expect(compiled.querySelector('.login-card')).toBeTruthy();

    const email = compiled.querySelector<HTMLInputElement>('#login-email')!;
    const password = compiled.querySelector<HTMLInputElement>('#login-password')!;
    const form = compiled.querySelector<HTMLFormElement>('.login-form')!;
    email.value = 'usuario@email.com';
    email.dispatchEvent(new Event('input', { bubbles: true }));
    password.value = '123';
    password.dispatchEvent(new Event('input', { bubbles: true }));
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(compiled.querySelector('h1')?.textContent).toContain('Sua jornada');
    const referenceTab = Array.from(compiled.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Degrau'),
    );
    referenceTab?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.reference-card').length).toBe(6);

    compiled.querySelector<HTMLButtonElement>('.logout-button')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.login-card')).toBeTruthy();
  });
});
