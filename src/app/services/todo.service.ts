import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/todo.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private api = 'http://localhost:5000/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.api);
  }

  createTask(task: Task) {
    return this.http.post<Task>(this.api, task);
  }

  updateTask(id: string, task: Task) {
    return this.http.put<Task>(`${this.api}/${id}`, task);
  }

  deleteTask(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
