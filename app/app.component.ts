import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'project3';
  email: any;

  onSubmit(form: NgForm) {
    console.log('Form Submitted!', form.value);
    alert('Form submitted successfully!\n' + JSON.stringify(form.value));
  }
}




