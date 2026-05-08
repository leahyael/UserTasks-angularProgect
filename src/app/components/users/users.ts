import { Component, computed, input, output, signal } from '@angular/core';
import { userobj } from './users.model';
import { AddNewUser } from './add-new-user/add-new-user';
@Component({
  selector: 'app-users',
  imports: [AddNewUser],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
user=input.required<userobj>();
 showForm = input<boolean>(false);
select = output<number>()
 isAddingUser = signal(false);
isSelected = input<boolean>(false);
//*imgavator=computed(()=>
 // {
  //  return 'assets/users/ '})//*
  userForward = output<any>(); 

  onUserWasAdded(data: any) {
    this.isAddingUser.set(false);
    this.userForward.emit(data);
  }

onclick() {
  this.select.emit(this.user().id);
}

closeForm = output<void>();
handleCancel() {
  this.closeForm.emit();
  this.isAddingUser.set(false);


}
}
