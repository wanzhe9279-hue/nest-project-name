import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentsService {
  ImStudent(name?: string): string {
    return 'I am a student' + name;
  }
  getStudentName(id: number): string {
    const ID_NAME_MAP: { [key: number]: string } = {
      1: 'Alice',
      2: 'Bob',
    };
    return ID_NAME_MAP[id] ?? 'not found';
  }
}
