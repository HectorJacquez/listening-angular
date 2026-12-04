import { ChangeDetectionStrategy, Component } from '@angular/core';

/** A recording of my own year-end story. The story itself runs on my music server, which is
 *  private, so this page shows a video of it instead of the live thing. */
@Component({
  selector: 'app-wrapped',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './wrapped.html',
  styleUrl: './wrapped.css',
})
export class Wrapped {}
