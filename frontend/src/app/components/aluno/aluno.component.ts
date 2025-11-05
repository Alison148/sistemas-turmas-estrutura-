import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-aluno',
  templateUrl: './aluno.component.html',
  styleUrls: ['./aluno.component.css']
})
export class AlunoComponent implements OnInit {
  alunos: any[] = [];
  nome = '';
  email = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadAlunos();
  }

  loadAlunos() {
    this.api.getAlunos().subscribe((data) => (this.alunos = data));
  }

  addAluno() {
    this.api
      .post(`${this.api['baseUrl']}/alunos`, { nome: this.nome, email: this.email })
      .subscribe(() => {
        this.loadAlunos();
        this.nome = '';
        this.email = '';
      });
  }
}
