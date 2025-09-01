import { Component, OnInit } from '@angular/core';
import { ServicesService } from '../services.service';

@Component({
  selector: 'app-information',
  templateUrl: './information.component.html',
  styleUrls: ['./information.component.css']
})
export class InformationComponent implements OnInit {

  description = '';
  userName: string = '';

  constructor(private service: ServicesService) {}

  ngOnInit(): void {
    this.userName = this.service.getUserName();
  }

  updateName() {
    this.service.setUserName('Updated from Information Page');
    this.userName = this.service.getUserName();
  }

  showMessage() {
    alert('Hello from Information Component!');
  }
}


