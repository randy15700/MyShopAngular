import { Component } from '@angular/core';
import { OrdersTable } from '../orders-table/orders-table';
import { UsersTable } from '../users-table/users-table';
import { ProductsTable } from '../products-table/products-table';

@Component({
  imports: [OrdersTable, UsersTable, ProductsTable],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {}
