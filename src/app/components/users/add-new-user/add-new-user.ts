import { Component, output } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { userobj } from '../users.model';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-add-new-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-new-user.html',
  styleUrl: './add-new-user.css',
})
export class AddNewUser {
  usertypes=["Admin","private-user"]
  userAdded = output<any>();
  cancel = output<void>();
AddUserForm= new FormGroup({
name: new FormControl('' ,[Validators.required]),
email: new FormControl('' ,[Validators.required,Validators.email]),
password: new FormControl('',[Validators.required , Validators.minLength(8)]),
confirmpassword:new FormControl('',[Validators.required]),
settings: new FormGroup({
    notifications: new FormControl(true),
    isPublic: new FormControl(false)}),
usertype: new FormArray(this.usertypes.map(()=> new FormControl(false)))
} , {validators : this.passwordvallidtion})
 onsubmitform(){
    if (this.AddUserForm.valid) {
      this.userAdded.emit(this.AddUserForm.value);
      this.AddUserForm.reset();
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
