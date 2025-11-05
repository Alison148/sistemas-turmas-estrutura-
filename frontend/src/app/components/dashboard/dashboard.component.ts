import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  alunos: any[] = [];
  turmas: any[] = [];
  matriculas: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.api.getAlunos().subscribe((res) => (this.alunos = res));
    this.api.getTurmas().subscribe((res) => (this.turmas = res));
    this.api.getMatriculas().subscribe((res) => (this.matriculas = res));
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}
