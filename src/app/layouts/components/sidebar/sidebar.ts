import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';

export interface MenuItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'main-sidebar',
  imports: [CommonModule, MatListModule, MatIconModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  sidenavCollapsed = input<boolean>(false);
  menuItemClicked = output<void>();
  profileImageSize = computed(() => (this.sidenavCollapsed() ? '32px' : '100px'));

  menuItems = signal<MenuItem[]>([
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Todos', icon: 'list', route: '/todos' },
    { label: 'Auth', icon: 'login', route: '/auth' },
  ]);

  onNavItemClick(item: MenuItem) {
    console.log('emit menuItemClicked', item);
    this.menuItemClicked.emit();
  }
}
