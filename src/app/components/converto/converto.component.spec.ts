import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConvertoComponent } from './converto.component';

describe('ConvertoComponent', () => {
  let component: ConvertoComponent;
  let fixture: ComponentFixture<ConvertoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConvertoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConvertoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
