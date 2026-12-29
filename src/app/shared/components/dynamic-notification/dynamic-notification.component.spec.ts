import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicNotificationComponent } from './dynamic-notification.component';

describe('DynamicNotificationComponent', () => {
  let component: DynamicNotificationComponent;
  let fixture: ComponentFixture<DynamicNotificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicNotificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicNotificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
