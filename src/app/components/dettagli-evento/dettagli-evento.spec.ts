import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DettagliEvento } from './dettagli-evento';

describe('DettagliEvento', () => {
  let component: DettagliEvento;
  let fixture: ComponentFixture<DettagliEvento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DettagliEvento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DettagliEvento);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
