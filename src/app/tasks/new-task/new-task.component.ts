import { Component, EventEmitter, inject, Inject, Input, Output, } from '@angular/core';
import { NewTaskData, Task } from '../task/task.model';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewtaskComponent {

  @Input({required: true}) userId!: string;
  // @Input({required:true}) addNewTask!: Task
  @Output() close = new EventEmitter<void>();
  
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';
  private tasksService = inject(TasksService); // outra forma de injeção

  onCancel(){
    this.close.emit();
  }

  onSubmit(){
    this.tasksService.addTask({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      date: this.enteredDate,
    },
    this.userId
    );
    this.close.emit();
  }
}
