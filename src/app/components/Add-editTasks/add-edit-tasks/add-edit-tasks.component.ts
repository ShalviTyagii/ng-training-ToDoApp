import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-edit-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-edit-tasks.component.html',
  styleUrl: './add-edit-tasks.component.css'
})
export class AddEditTasksComponent {
  @Input() isOpen = false;
  @Input() formData: any;
  @Input() isEdit = false;

  @Output() save = new EventEmitter<any>();
  @Output() close = new EventEmitter();

  submit() {
    this.save.emit(this.formData);
  }
}
