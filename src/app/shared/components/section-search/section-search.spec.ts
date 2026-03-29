import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionSearch } from './section-search';

describe('SectionSearch', () => {
  let component: SectionSearch;
  let fixture: ComponentFixture<SectionSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
