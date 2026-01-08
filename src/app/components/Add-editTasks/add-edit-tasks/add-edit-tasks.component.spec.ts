import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AddEditTasksComponent } from './add-edit-tasks.component';

describe('AddEditTasksComponent', () => {
  let component: AddEditTasksComponent;
  let fixture: ComponentFixture<AddEditTasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditTasksComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AddEditTasksComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not display modal when isOpen is false', () => {
    component.isOpen = false;
    fixture.detectChanges();

    const modal = fixture.debugElement.query(By.css('.modal-backdrop'));
    expect(modal).toBeNull();
  });

  it('should display modal when isOpen is true', () => {
    component.isOpen = true;
    fixture.detectChanges();

    const modal = fixture.debugElement.query(By.css('.modal-backdrop'));
    expect(modal).toBeTruthy();
  });

  it('should bind form data correctly', () => {
    component.isOpen = true;
    component.formData = {
      assignedTo: 'John',
      status: 'In Progress',
      dueDate: '2026-01-08',
      priority: 'High',
      description: 'Test task'
    };

    fixture.detectChanges();

    const input = fixture.debugElement.query(By.css('input')).nativeElement;
    expect(input.value).toBe('John');
  });

  it('should emit save event when save button is clicked', () => {
    component.isOpen = true;
    fixture.detectChanges();

    spyOn(component.save, 'emit');

    const saveBtn = fixture.debugElement.query(By.css('.save-btn'));
    saveBtn.nativeElement.click();

    expect(component.save.emit).toHaveBeenCalled();
  });

  it('should emit close event when cancel button is clicked', () => {
    component.isOpen = true;
    fixture.detectChanges();

    spyOn(component.close, 'emit');

    const cancelBtn = fixture.debugElement.query(By.css('.cancel-btn'));
    cancelBtn.nativeElement.click();

    expect(component.close.emit).toHaveBeenCalled();
  });

  it('should show Edit Task title when isEdit is true', () => {
    component.isOpen = true;
    component.isEdit = true;
    fixture.detectChanges();

    const title = fixture.debugElement.query(By.css('h3')).nativeElement;
    expect(title.textContent).toContain('Edit');
  });

  it('should show New Task title when isEdit is false', () => {
    component.isOpen = true;
    component.isEdit = false;
    fixture.detectChanges();

    const title = fixture.debugElement.query(By.css('h3')).nativeElement;
    expect(title.textContent).toContain('New');
  });
});
