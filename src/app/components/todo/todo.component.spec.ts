import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { TodoComponent } from './todo.component';
import { TodoService } from '../../services/todo.service';

describe('TodoComponent', () => {
  let component: TodoComponent;
  let fixture: ComponentFixture<TodoComponent>;
  let todoServiceSpy: jasmine.SpyObj<TodoService>;

  const mockTasks = [
    { _id: '1', assignedTo: 'John', status: 'Not Started', dueDate: '2026-01-01', priority: 'High', description: 'Task 1' },
    { _id: '2', assignedTo: 'Sara', status: 'Completed', dueDate: '2026-01-02', priority: 'Low', description: 'Task 2' },
    { _id: '3', assignedTo: 'Mike', status: 'In Progress', dueDate: '2026-01-03', priority: 'Normal', description: 'Task 3' }
  ];

  beforeEach(async () => {
    todoServiceSpy = jasmine.createSpyObj('TodoService', ['getTasks', 'deleteTask']);

    todoServiceSpy.getTasks.and.returnValue(of(mockTasks));
    todoServiceSpy.deleteTask.and.returnValue(of({}));

    await TestBed.configureTestingModule({
      imports: [TodoComponent],
      providers: [{ provide: TodoService, useValue: todoServiceSpy }]
    }).compileComponents();

    fixture = TestBed.createComponent(TodoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); 
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load and display todo tasks', () => {
    expect(component.tasks.length).toBe(3);

    const rows = fixture.debugElement.queryAll(By.css('table tr'));
    expect(rows.length).toBe(3);
  });

  it('should filter tasks when search text is entered', () => {
    component.searchText = 'John';
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('table tr'));
    expect(rows.length).toBe(2);
  });

  it('should open Add Task modal', () => {
    component.openNew();
    expect(component.isFormOpen).toBeTrue();
  });

  it('should open Delete modal when clicking delete', () => {
    component.openDelete(mockTasks[0]);
    expect(component.isDeleteOpen).toBeTrue();
    expect(component.deleteId).toBe('1');
  });

  it('should call delete API when confirmDelete is called', () => {
    component.deleteId = '1';
    component.confirmDelete();

    expect(todoServiceSpy.deleteTask).toHaveBeenCalledWith('1');
  });
});
