import { Component, OnInit } from '@angular/core';
import { Task } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AddEditTasksComponent } from '../Add-editTasks/add-edit-tasks/add-edit-tasks.component';
import { DeleteTasksComponent } from '../delete-tasks/delete-tasks.component';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule, AddEditTasksComponent, DeleteTasksComponent],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent implements OnInit {
  tasks: any[] = [];
  allTasks: any[] = [];
  selectedTask: any = null;
  isFormOpen = false;
  formData = {
    assignedTo: '',
    status: 'Not Started',
    dueDate: '',
    priority: 'Normal',
    description: ''
  };
  pageSize = 2;
  currentPage = 1;
  searchText = '';
  isDeleteOpen = false;
  deleteTaskId: string | null = null;
  deleteId: string | null = null;
  filteredTasks: any;
  showAlert = false;
  alertMessage = '';

  constructor(private todoService: TodoService) { }
  ngOnInit() {
    this.loadTasks();
  }
  loadTasks() {
    this.todoService.getTasks().subscribe(data => {
      this.allTasks = data;
      this.currentPage = 1;
      this.applyFilter();
    });
  }
  applyFilter() {
    if (!this.searchText || this.searchText.trim() === '') {
      this.tasks = [...this.allTasks];
      this.currentPage = 1;
      return;
    }
    this.tasks = this.allTasks.filter(task =>
      task.assignedTo.toLowerCase().includes(this.searchText.toLowerCase()) ||
      task.status.toLowerCase().includes(this.searchText.toLowerCase()) ||
      task.priority.toLowerCase().includes(this.searchText.toLowerCase())
    );
    this.currentPage = 1;
  }
  get paginatedTasks() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.tasks.slice(start, start + this.pageSize);
  }
  get totalPages() {
    return Math.ceil(this.tasks.length / this.pageSize) || 1;
  }
  nextPage() {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }
  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }
  goToFirst() {
    this.currentPage = 1;
  }
  goToLast() {
    this.currentPage = this.totalPages;
  }
  openNew() {
    this.selectedTask = null;
    this.formData = {
      assignedTo: '',
      status: 'Not Started',
      dueDate: '',
      priority: 'Normal',
      description: ''
    };
    this.isFormOpen = true;
  }
  edit(task: any) {
    this.selectedTask = task;
    this.formData = {
      ...task,
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : ''
    };
    this.isFormOpen = true;
  }
  save() {
    if (this.selectedTask) {
      this.todoService.updateTask(this.selectedTask._id, this.formData)
        .subscribe(() => {
          this.loadTasks();
          this.isFormOpen = false;
          this.alertMessage = 'Task Updated successfully!';
          this.showAlert = true;
          setTimeout(() => this.showAlert = false, 3000);
        });
    } else {
      this.todoService.createTask(this.formData).subscribe(() => {
        this.loadTasks();
        this.isFormOpen = false;
        this.alertMessage = 'Task Created successfully!';
        this.showAlert = true;
        setTimeout(() => this.showAlert = false, 3000);
      });

    }
  }
  delete(id: string) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this task?')) {
      this.todoService.deleteTask(id).subscribe(() => {
        this.loadTasks();
        this.alertMessage = 'Task Deleted successfully!';
        this.showAlert = true;
        setTimeout(() => this.showAlert = false, 3000);
      });
    }
  }
  openDelete(task: any) {
    this.deleteId = task._id;
    this.isDeleteOpen = true;
  }
  confirmDelete() {
    if (!this.deleteId) return;

    this.todoService.deleteTask(this.deleteId).subscribe(() => {
      this.loadTasks();
      this.isDeleteOpen = false;
    });
  }
}

