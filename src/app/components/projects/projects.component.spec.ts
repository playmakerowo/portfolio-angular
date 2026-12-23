import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PROJECTS } from '../../data/projects.data';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  const count = () => fixture.nativeElement.querySelectorAll('.project').length;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectsComponent);
    fixture.detectChanges();
  });

  it('should list every project', () => {
    expect(count()).toBe(PROJECTS.length);
  });

});
