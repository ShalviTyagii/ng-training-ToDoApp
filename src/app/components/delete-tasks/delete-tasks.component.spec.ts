import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DeleteTasksComponent } from './delete-tasks.component';

describe('DeleteTasksComponent', () => {
  let component: DeleteTasksComponent;
  let fixture: ComponentFixture<DeleteTasksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteTasksComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteTasksComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not show modal when isOpen is false', () => {
    component.isOpen = false;
    fixture.detectChanges();

    const modal = fixture.debugElement.query(By.css('.modal-backdrop'));
    expect(modal).toBeNull();
  });

  it('should show modal when isOpen is true', () => {
    component.isOpen = true;
    fixture.detectChanges();

    const modal = fixture.debugElement.query(By.css('.modal-backdrop'));
    expect(modal).toBeTruthy();
  });

  it('should emit confirm event when delete button is clicked', () => {
    component.isOpen = true;
    fixture.detectChanges();

    spyOn(component.confirm, 'emit');

    const deleteBtn = fixture.debugElement.query(By.css('.delete-btn'));
    deleteBtn.nativeElement.click();

    expect(component.confirm.emit).toHaveBeenCalled();
  });

  it('should emit cancel event when cancel button is clicked', () => {
    component.isOpen = true;
    fixture.detectChanges();

    spyOn(component.cancel, 'emit');

    const cancelBtn = fixture.debugElement.queryAll(By.css('button'))[1];
    cancelBtn.nativeElement.click();

    expect(component.cancel.emit).toHaveBeenCalled();
  });
});
