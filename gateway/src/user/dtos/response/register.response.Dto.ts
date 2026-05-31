import { ApiProperty } from '@nestjs/swagger';

export class RegisterResponseDto {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiProperty({ example: 'کاربر با موفقیت ثبت شد' })
  message!: string;

  @ApiProperty({
    example: {
      id: 12,
      name: 'امیر رضایی',
      mobile: '09123456789',
      password: '123456'
    },
  })
  
  data!: {
    id: number;
    name: string;
    mobile: string;
  };
}
