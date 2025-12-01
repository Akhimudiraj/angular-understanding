import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fromsdemo } from './fromsdemo';

describe('Fromsdemo', () => {
  let component: Fromsdemo;
  let fixture: ComponentFixture<Fromsdemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Fromsdemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fromsdemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
