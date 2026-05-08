import { Component, input, output, Type } from '@angular/core';
import { taskobj } from './task.model';
import { NewTask } from '../new-task/new-task';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-task',
  imports: [NewTask, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  task=input.required<taskobj>();
  taskcompleted=output<number>();
  onclickcompletetask(){
    this.taskcompleted.emit(this.task().id)
  }

}
