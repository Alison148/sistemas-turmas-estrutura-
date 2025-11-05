import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // 👈 IMPORTANTE
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AlunoComponent } from './components/aluno/aluno.component';
import { ProfessorComponent } from './components/professor/professor.component';
import { TurmaComponent } from './components/turma/turma.component';
import { DisciplinaComponent } from './components/disciplina/disciplina.component';
import { MatriculaComponent } from './components/matricula/matricula.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    AlunoComponent,
    ProfessorComponent,
    TurmaComponent,
    DisciplinaComponent,
    MatriculaComponent
  ],
  imports: [
    BrowserModule,
    FormsModule, // ✅ ADICIONE AQUI
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
