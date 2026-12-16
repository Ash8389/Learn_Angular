import { Component } from '@angular/core';

import { StudentService } from '../services/student.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-students-comp',
  imports: [FormsModule],
  templateUrl: './students-comp.component.html',
  styleUrl: './students-comp.component.css',
})
export class StudentsCompComponent {
  students: any[] = [];
  id: null | number = null;
  studentById: any = null;
  searched = false;

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getStudents();
  }

  getTopper() {
    return this.studentService.getTopper();
  }

  getStudentById() {
    if (this.id == null) return;

    this.searched = true;

    this.studentById = this.studentService.getStudentById(this.id);
  }
}
