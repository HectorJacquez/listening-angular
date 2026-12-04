import { TestBed } from '@angular/core/testing';
import { Wrapped } from './wrapped';

describe('Wrapped', () => {
  function render() {
    const f = TestBed.createComponent(Wrapped);
    f.detectChanges();
    return f.nativeElement as HTMLElement;
  }

  it('shows the 2026 story video with controls and a poster', () => {
    const el = render();
    const video = el.querySelector('video')!;
    expect(video.getAttribute('src')).toBe('wrapped-2026-story.mp4');
    expect(video.getAttribute('poster')).toBe('wrapped-2026-poster.jpg');
    expect(video.hasAttribute('controls')).toBe(true);
  });

  it('never starts playing sound on its own', () => {
    expect(render().querySelector('video')!.hasAttribute('autoplay')).toBe(false);
  });
});
