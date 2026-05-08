import { Component, computed, input, signal } from '@angular/core';
import { faketasks } from './faketasks';
import { Task } from './task/task';
import { taskobj } from './task/task.model';
import { NewTask } from './new-task/new-task';
import { addnewtaskobj } from './task/task.model';
@Component({
  selector: 'app-tasks',
  imports: [Task,NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
username=input.required<string>();
userid=input.required<number>();
shouldshowaddtaskform=signal(false);
datatasks=signal<taskobj[]>(faketasks);
usertasks=computed(()=>{
  return this.datatasks().filter((task:taskobj)=>task.userId===this.userid())
})

ontaskcompleted(taskid:number){
  this.datatasks.update(_datatasks=> _datatasks.filter(task=>task.id!==taskid));
}
onclickaddtask(){
this.shouldshowaddtaskform.set(true);
}
onaddnewtask(NewTask : addnewtaskobj){
const newtask: taskobj ={
  id:(this.datatasks().length+1),
  userId: this.userid(),
  title: NewTask.title,
  summary: NewTask.summary,
  dueDate: NewTask.dueDate
};

this.datatasks.update((_datatasks) => _datatasks.concat(newtask))
}
onclickcancel() {
  this.shouldshowaddtaskform.set(false);
}
 
}