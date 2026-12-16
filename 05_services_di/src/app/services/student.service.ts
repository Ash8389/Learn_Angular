import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  constructor() {}

  students = [
    { id: 1, name: 'Rahul', marks: 85 },
    { id: 2, name: 'Amit', marks: 72 },
    { id: 3, name: 'Priya', marks: 92 },
  ];

  getStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    return this.students.find((student) => student.id === id);
  }

  getTopper() {
    return this.students.reduce((pre, cur) => (cur.id > pre.id ? cur : pre));
  }
}
