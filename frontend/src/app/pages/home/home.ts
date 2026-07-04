import { ChangeDetectionStrategy, Component } from '@angular/core'

import { AutoGradientTitle } from '../../components/auto-gradient-title/auto-gradient-title'

@Component({
  selector: 'app-home',
  imports: [AutoGradientTitle],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
