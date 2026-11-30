import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `
    <button mrjButton variant="secondary" size="lg">Save</button>
    <a mrjButton href="/home" class="custom">Home</a>
    <button mrjButton disabled>Disabled</button>
  `,
})
class Host {}

describe('Button', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [Host] });
  });

  function render(): HTMLElement {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('applies variant and size classes to a native button', () => {
    const button = render().querySelector('button')!;

    expect(button.classList.contains('mrj-button')).toBe(true);
    expect(button.classList.contains('mrj-button--secondary')).toBe(true);
    expect(button.classList.contains('mrj-button--lg')).toBe(true);
  });

  it('defaults native buttons to type="button"', () => {
    const button = render().querySelector('button')!;

    expect(button.getAttribute('type')).toBe('button');
  });

  it('does not set a type on anchors', () => {
    const anchor = render().querySelector('a')!;

    expect(anchor.hasAttribute('type')).toBe(false);
    expect(anchor.classList.contains('custom')).toBe(true);
  });

  it('reflects disabled state on both elements', () => {
    const host = render();
    const disabledButton = host.querySelectorAll('button')[1];

    expect(disabledButton.hasAttribute('disabled')).toBe(true);
    expect(disabledButton.getAttribute('aria-disabled')).toBe('true');
  });
});
