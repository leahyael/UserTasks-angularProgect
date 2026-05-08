import { Component, output } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { userobj } from '../users.model';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-add-new-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-new-user.html',
  styleUrl: './add-new-user.css',
})
export class AddNewUser {
  userAdded = output<any>();
  cancel = output<void>();
AddUserForm= new FormGroup({
name: new FormControl('' ,[Validators.required]),
email: new FormControl('' ,[Validators.required,Validators.email]),
password: new FormControl('',[Validators.required , Validators.minLength(8)]),
confirmpassword:new FormControl('',[Validators.required])

} , {validators : this.passwordvallidtion})
 onsubmitform(){
    if (this.AddUserForm.valid) {
      this.userAdded.emit(this.AddUserForm.value);
    }
  }

passwordvallidtion(group:AbstractControl){
  const password=group.get("password")?.value ?? ''
  const confirmpassword=group.get("confirmpassword")?.value ?? ''
  return password===confirmpassword ? null : {mismatchpassword:true}

}
onCancel() {
  this.cancel.emit();
}
}
