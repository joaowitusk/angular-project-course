import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { UserComponent } from './user/user.component';
import { BrowserModule } from '@angular/platform-browser';
import { TasksModule } from './tasks/tasks.module';
import { SharedModule } from './shared/shared.module';

// isso permite remover os imports dos componentes, deixando-os mais limpos e concentrando tudo aqui, todos os componentes que precisam ser utilizados
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    UserComponent,
  ],
  bootstrap: [AppComponent],
  imports: [BrowserModule, SharedModule, TasksModule],
})
export class AppModule {}
