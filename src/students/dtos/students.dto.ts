//dtos文件是用来定义数据传输对象的文件，通常用于在应用程序的不同层之间传递数据。
// 在NestJS中，DTOs通常用于验证和转换数据，以确保数据的结构 ---post请求参数

export class StudentDto {
  name: string;
}
