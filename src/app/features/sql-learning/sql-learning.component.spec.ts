import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SqlLearningComponent } from './sql-learning.component';

describe('SqlLearningComponent', () => {
  let component: SqlLearningComponent;
  let fixture: ComponentFixture<SqlLearningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SqlLearningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SqlLearningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
