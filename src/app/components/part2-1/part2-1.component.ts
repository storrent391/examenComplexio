import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GoRestUser } from '../../models/gorestUser.model';
import { GoRestService } from '../../services/gorest.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-part1-2',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './part2-1.component.html',
  styleUrl: './part2-1.component.css'
})
export class Part21Component implements OnInit {

  user: GoRestUser = {
    name: '',
    gender: '',
    email: '',
    status: ''
  };

  createdUser: GoRestUser | null = null;
  errorMessage = '';

  constructor(private api: GoRestService) {}

  ngOnInit(): void {}

  createUser(): void {
    this.createdUser = null;
    this.errorMessage = '';

    // Validació simple estil teu
    if (!this.user.name || !this.user.gender || !this.user.email || !this.user.status) {
      this.errorMessage = 'Cal omplir tots els camps.';
      return;
    }

    this.api.create(this.user).subscribe({
      next: (data) => {
        this.createdUser = data;
        console.log('Usuari creat:', data);
      },
      error: (err) => {
        console.error(err);
        if (err.error?.[0]?.message) {
          this.errorMessage = err.error[0].field + ': ' + err.error[0].message;
        } else {
          this.errorMessage = 'Error en crear l’usuari.';
        }
      }
    });
  }
}
