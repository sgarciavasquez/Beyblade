import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Combo {
  combo_id: string;
  blade: string;
  ratchet: string;
  bit: string;
  label: string;
  active: boolean;
}

export interface MatchRow {
  match_id: string;
  timestamp: string;
  event: string;
  format: string;
  opponent: string;
  combo_id: string;
  combo_label: string;
  win: boolean;
  score_for: number;
  score_against: number;
  notes: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  private API_URL =
    'https://script.google.com/macros/s/AKfycbzJ1pCF4Um3bPvoegoF9Utqw25zPhWm-TL5FaBFHRDznWmAVhWUS-b0-dxXZX3qIyX1/exec';

  private TOKEN = 'KBM_SeBas_2026_x9J!kP';

  getCombos() {
    return this.http.get<{ ok: boolean; combos: Combo[] }>(
      `${this.API_URL}?action=combos&token=${encodeURIComponent(this.TOKEN)}`
    );
  }

  createCombo(data: { blade: string; ratchet: string; bit: string; label?: string; active?: boolean }) {
    return this.http.post<{ ok: boolean; combo_id: string; label: string }>(this.API_URL, {
      action: 'add_combo',
      token: this.TOKEN,
      ...data,
    });
  }

  
  createMatch(data: {
    event: string;
    format: string;
    opponent: string;
    combo_id: string;
    combo_label: string;
    win: boolean;
    score_for: number;
    score_against: number;
    notes?: string;
  }) {
    return this.http.post<{ ok: boolean; match_id: string }>(this.API_URL, {
      action: 'add_match',
      token: this.TOKEN,
      ...data,
    });
  }
}
