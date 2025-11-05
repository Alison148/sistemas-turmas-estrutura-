import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-turma',
  templateUrl: './turma.component.html',
  styleUrls: ['./turma.component.css']
})
export class TurmaComponent implements OnInit {
  turmas: any[] = [];
  nome = '';
  ano = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.api.getTurmas().subscribe((res) => (this.turmas = res));
  }

  add() {
    this.api
      .post(`${this.api['baseUrl']}/turmas`, { nome: this.nome, ano: this.ano })
      .subscribe(() => {
        this.load();
        this.nome = '';
        this.ano = '';
      });
  }
}
