import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-disciplina',
  templateUrl: './disciplina.component.html',
  styleUrls: ['./disciplina.component.css']
})
export class DisciplinaComponent implements OnInit {
  disciplinas: any[] = [];
  nome = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.api.getDisciplinas().subscribe((res) => (this.disciplinas = res));
  }

  add() {
    this.api
      .post(`${this.api['baseUrl']}/disciplinas`, { nome: this.nome })
      .subscribe(() => {
        this.load();
        this.nome = '';
      });
  }
}
