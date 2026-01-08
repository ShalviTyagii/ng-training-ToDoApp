import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delete-tasks',
   standalone: true,
 imports: [CommonModule, FormsModule],
  templateUrl: './delete-tasks.component.html',
  styleUrl: './delete-tasks.component.css'
})
export class DeleteTasksComponent {
 @Input() isOpen = false; 
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
 onConfirm() {
    this.confirm.emit();
  }
  onCancel() {
    this.cancel.emit();
  }
}
