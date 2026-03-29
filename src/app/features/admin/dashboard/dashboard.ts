import { Component, inject, signal, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../../core/interfaces/user.interface'; // Certifique-se de importar a interface
import { Rating } from "../../../shared/components/rating/rating";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule, CommonModule, Rating],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  private readonly authService = inject(AuthService);

  columnNames: { [key: string]: string } = {
    'id': 'ID',
    'name': 'Nome',
    'email': 'E-mail',
    'createdAt': 'Data de Criação',
    'title': 'Título',
    'platform': 'Plataforma',
    'status': 'Status',
    'rating': 'Avaliação'
  };

  columnsToDisplay = ['id', 'name', 'email', 'createdAt'];
  columnsToDisplayWithExpand = [...this.columnsToDisplay, 'expand'];
  gameColumns = ['title', 'platform', 'status', 'rating'];

  expandedElement = signal<User | null>(null);

  users = this.authService.users;

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.authService.updateSearch(value);
  }

  toggleRow(element: User) {
    this.expandedElement.update(prev => prev === element ? null : element);
  }
}