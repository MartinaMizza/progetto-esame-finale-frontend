import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaEventi } from './lista-eventi';

describe('ListaEventi', () => {
  let component: ListaEventi;
  let fixture: ComponentFixture<ListaEventi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaEventi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaEventi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
