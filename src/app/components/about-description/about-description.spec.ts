import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutDescription } from './about-description';

describe('AboutDescription', () => {
  let component: AboutDescription;
  let fixture: ComponentFixture<AboutDescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutDescription],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutDescription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
