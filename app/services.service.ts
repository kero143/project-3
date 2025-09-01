import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {
  private userName = 'Kero';

  private formData = {
    name: '',
    email: ''
  };

  constructor() {}

  getUserName(): string {
    return this.userName;
  }

  setUserName(name: string): void {
    this.userName = name;
  }

  
  setFormData(name: string, email: string): void {
    this.formData.name = name;
    this.formData.email = email;
  }

  
  getFormData() {
    return this.formData;
  }
}


