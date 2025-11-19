import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardGridPageComponent } from './card-grid-page.component';

describe('CardGridPageComponent', () => {
  let component: CardGridPageComponent;
  let fixture: ComponentFixture<CardGridPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardGridPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CardGridPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
