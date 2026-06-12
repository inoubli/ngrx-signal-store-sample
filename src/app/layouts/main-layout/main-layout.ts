import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../components/header/header';
import { Sidebar } from '../components/sidebar/sidebar';
import { MatSidenavModule } from '@angular/material/sidenav';

@Component({
  selector: 'main-layout',
  imports: [RouterOutlet, Header, Sidebar, MatSidenavModule],
  templateUrl: './main-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayout {
  collapsed = signal(false);

  sidenavWidth = computed(() => (this.collapsed() ? '64px' : '240px'));

  constructor() {
    effect(() => {
      console.log('Sidebar collapsed:', this.collapsed());
    });
  }

  toggleSidebar() {
    this.collapsed.update((v) => !v);
  }
}
