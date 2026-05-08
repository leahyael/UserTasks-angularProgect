import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Tasks } from './components/tasks/tasks';
import { userobj } from './components/users/users.model';
import { Users } from './components/users/users';

@Component({
  selector: 'app-root',
  imports: [Header, Users,Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isAdding=false;
  protected readonly title = signal('users-app');
  fakedata=[
    {id:1,name:'yael',avatar:'assets/logouser.png'},
    {id:2,name:'noa',avatar:'assets/logouser.png'},
    {id:3,name:'adi',avatar:'assets/logouser.png'},
]
  selecteduser = signal<userobj|null>(null);
  onAddUser(userData: any) {
    const newUser = {
      id: this.fakedata.length + 1,
      name: userData.name,
      avatar: 'assets/logouser.png'
    };
    this.fakedata.push(newUser);
    this.isAdding = false;
  }
 handleSelection(id: number) {
    const found = this.fakedata.find(u => u.id === id)||null;
      this.selecteduser.set(found);
    }
    onAddNewUserClick() {
    this.isAdding = true;
  }
onClose() {
  this.isAdding = false; 
}

  }



