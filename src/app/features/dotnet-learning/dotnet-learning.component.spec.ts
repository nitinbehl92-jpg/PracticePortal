import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DotnetLearningComponent } from './dotnet-learning.component';

describe('DotnetLearningComponent', () => {
  let component: DotnetLearningComponent;
  let fixture: ComponentFixture<DotnetLearningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DotnetLearningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DotnetLearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
