import { Component, OnInit } from '@angular/core';
import { Auth } from '../services/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { RouterLink, RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule, TableModule, Button, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  userData: any = null;
  tableRows: { key: string; value: any }[] = [];

  constructor(
    private authService: Auth,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.userData = this.authService.getUserData();

    if (this.userData) {
      this.tableRows = Object.keys(this.userData).map((key) => ({
        key: key.toUpperCase(),
        value: this.userData[key],
      }));
    }
  }
  onLogout(): void {
    this.router.navigate(['']);
  }
}
