import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-matricula',
  templateUrl: './matricula.component.html',
  styleUrls: ['./matricula.component.css']
})
export class MatriculaComponent implements OnInit {
  matriculas: any[] = [];
  alunoId = '';
  turmaId = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.api.getMatriculas().subscribe((res) => (this.matriculas = res));
  }

  add() {
    this.api
      .post(`${this.api['baseUrl']}/matriculas`, {
        alunoId: this.alunoId,
        turmaId: this.turmaId
      })
      .subscribe(() => {
        this.load();
        this.alunoId = '';
        this.turmaId = '';
      });
  }
}
