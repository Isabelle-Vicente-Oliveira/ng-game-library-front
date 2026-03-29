import { CommonModule } from '@angular/common';
import { Component, input, computed } from '@angular/core';
import { PlatformType } from '../../../core/types/platform.type';
import { PlatformConfig } from '../../../core/interfaces/platform-config.interface';

@Component({
  selector: 'app-platform',
  imports: [CommonModule],
  templateUrl: './platform.html',
  styleUrl: './platform.scss',
})

export class Platform {
  typeLabel = input.required<string>({ alias: 'type' });

  private readonly configs: Record<PlatformType, PlatformConfig> = {
    xbox: { color: '#107C10', icon: 'icons/xbox.svg', label: 'Xbox' },
    playstation: { color: '#0070D1', icon: 'icons/ps.svg', label: 'PlayStation' },
    pc: { color: '#ffffff', icon: 'icons/pc.svg', label: 'PC' },
    nintendo: { color: '#e60012', icon: 'icons/switch.svg', label: 'Switch' }
  };

  currentConfig = computed(() => {
    const label = this.typeLabel().toLowerCase();

    const entry = Object.entries(this.configs).find(([_, value]) =>
      value.label.toLowerCase() === label
    );

    return entry ? entry[1] : this.configs.pc;
  });
}
