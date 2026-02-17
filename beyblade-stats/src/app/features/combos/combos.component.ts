import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, Combo } from '../../core/services/api.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-combos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './combos.html',
  styleUrls: ['./combos.css'],
})
export class CombosComponent implements OnInit {
  loading = false;
  newBlade = '';
  newRatchet = '';
  newBit = '';
  error: string | null = null;
  combos: Combo[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.fetchCombos();
  }

  fetchCombos(): void {
    this.loading = true;
    this.error = null;

    this.api.getCombos().subscribe({
      next: (res) => {
        this.combos = res.combos ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No pude cargar combos.';
        this.loading = false;
      },
    });
  }

  addCombo(): void {
    const blade = this.newBlade.trim();
    const ratchet = this.newRatchet.trim();
    const bit = this.newBit.trim();
    if (!blade || !ratchet || !bit) {
      this.error = 'Completa Blade, Ratchet y Bit.';
      return;
    }

    this.error = null;

    this.api.createCombo({
      blade,
      ratchet,
      bit,
      label: `${blade} ${ratchet} ${bit}`,
      active: true,
    }).subscribe({
      next: () => {
        this.newBlade = '';
        this.newRatchet = '';
        this.newBit = '';
        this.fetchCombos();
      },
      error: (err) => {
        console.error(err);
        this.error = 'No pude crear combo (si ves CORS en consola, lo resolvemos con proxy).';
      },
    });
  }
}
