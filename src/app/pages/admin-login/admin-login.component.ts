// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-admin-login',
//   templateUrl: './admin-login.component.html',
//   styleUrls: ['./admin-login.component.css']
// })
// export class AdminLoginComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }


import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  loginForm;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
    username: ['admin', Validators.required],
    password: ['admin123', Validators.required]
  });
  }

  onLogin() {
    console.log('onLogin ejecutado');
    if (this.loginForm.invalid) return;
    const { username, password } = this.loginForm.value;
    localStorage.setItem('adminUser', username || '');
    localStorage.setItem('adminPass', password || '');
    this.router.navigate(['/admin/list']);
  }
}
