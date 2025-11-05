import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth.guard';

import { AlunoComponent } from './components/aluno/aluno.component';
import { ProfessorComponent } from './components/professor/professor.component';
import { TurmaComponent } from './components/turma/turma.component';
import { DisciplinaComponent } from './components/disciplina/disciplina.component';
import { MatriculaComponent } from './components/matricula/matricula.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'alunos', component: AlunoComponent, canActivate: [AuthGuard] },
  { path: 'professores', component: ProfessorComponent, canActivate: [AuthGuard] },
  { path: 'turmas', component: TurmaComponent, canActivate: [AuthGuard] },
  { path: 'disciplinas', component: DisciplinaComponent, canActivate: [AuthGuard] },
  { path: 'matriculas', component: MatriculaComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' } // 👈 evita tela vazia se digitar rota errada
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
