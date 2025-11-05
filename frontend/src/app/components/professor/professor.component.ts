import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-professor',
  templateUrl: './professor.component.html',
  styleUrls: ['./professor.component.css']
})
export class ProfessorComponent implements OnInit {
  professores: any[] = [];
  nome = '';
  especialidade = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.api.getProfessores().subscribe((res) => (this.professores = res));
  }

  add() {
    this.api
      .post(`${this.api['baseUrl']}/professores`, { nome: this.nome, especialidade: this.especialidade })
      .subscribe(() => {
        this.load();
        this.nome = '';
        this.especialidade = '';
      });
  }
}
