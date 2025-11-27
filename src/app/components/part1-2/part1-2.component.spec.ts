import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Part12Component } from './part1-2.component';

describe('Part12Component', () => {
  let component: Part12Component;
  let fixture: ComponentFixture<Part12Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Part12Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Part12Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
