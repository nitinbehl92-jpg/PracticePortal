import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectedCardComponent } from './projected-card.component';

describe('ProjectedCardComponent', () => {
  let component: ProjectedCardComponent;
  let fixture: ComponentFixture<ProjectedCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectedCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectedCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
