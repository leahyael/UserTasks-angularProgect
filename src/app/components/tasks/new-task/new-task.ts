import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { addnewtaskobj } from '../task/task.model';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  title='';
  summary='';
  dueDate=new Date().toISOString().split('T')[0];

  addnewtask=output<addnewtaskobj>();
  cancel=output<void>();

onsubmit(form:NgForm){
  this.addnewtask.emit({
    title: this.title,
    summary: this.summary,
    dueDate: this.dueDate
  
  });
  
}
 onCancel() {
  this.cancel.emit(); 
}
}
