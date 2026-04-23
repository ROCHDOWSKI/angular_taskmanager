import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1 class="page-title">Dashboard</h1>
      <p class="subtitle">Welcome back! Here are your recent patients.</p>

      <div class="patients-grid">
        <div class="patient-card" *ngFor="let patient of patients">
          <div class="avatar">{{ patient.name.charAt(0) }}</div>
          <div class="patient-info">
            <h3>{{ patient.name }}</h3>
            <p><strong>Age:</strong> {{ patient.age }} | <strong>Blood Type:</strong> {{ patient.bloodType }}</p>
            <p class="diagnosis"><em>{{ patient.diagnosis }}</em></p>
          </div>
          <div class="status" [class.stable]="patient.status === 'Stable'" [class.critical]="patient.status === 'Critical'">
            {{ patient.status }}
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container { padding: 2rem; max-width: 900px; margin: 0 auto; }
    .page-title { font-size: 2.2rem; color: #2c3e50; margin-bottom: 0.5rem; }
    .subtitle { color: #7f8c8d; font-size: 1.1rem; margin-bottom: 2rem; }
    
    .patients-grid { display: flex; flex-direction: column; gap: 1rem; }
    .patient-card { display: flex; align-items: center; background: white; padding: 1.2rem; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); }
    
    .avatar { width: 50px; height: 50px; background: #3498db; color: white; display: flex; justify-content: center; align-items: center; font-size: 1.5rem; font-weight: bold; border-radius: 50%; margin-right: 1.5rem; }
    
    .patient-info { flex: 1; }
    .patient-info h3 { margin: 0 0 0.2rem 0; color: #2c3e50; }
    .patient-info p { margin: 0; color: #7f8c8d; font-size: 0.9rem; }
    .diagnosis { margin-top: 0.4rem !important; color: #34495e !important; }
    
    .status { padding: 6px 12px; border-radius: 12px; font-size: 0.85rem; font-weight: bold; }
    .stable { background: #eafeea; color: #27ae60; }
    .critical { background: #fee; color: #e74c3c; }
  `]
})
export class DashboardComponent {
  patients = [
    { name: 'Alice Dupont', age: 45, bloodType: 'O+', diagnosis: 'Hypertension Management', status: 'Stable' },
    { name: 'Jean Martin', age: 62, bloodType: 'A-', diagnosis: 'Post-op Recovery', status: 'Critical' },
    { name: 'Sarah Connor', age: 33, bloodType: 'AB+', diagnosis: 'Routine Checkup', status: 'Stable' }
  ];
}
