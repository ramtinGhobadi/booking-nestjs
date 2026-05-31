import {
  IsNotEmpty,
  MinLength,
  Matches,
  IsString,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {

  @ApiProperty({
    example: 'امیر رضایی',
    description: 'نام و نام خانوادگی کاربر',
    minLength: 3,
  })
  @IsString()
  @IsNotEmpty({ message: 'نام و نام خانوادگی نمی‌تواند خالی باشد' })
  name!: string;

  @ApiProperty({
    example: '09123456789',
    description: 'شماره موبایل کاربر',
    pattern: '^09\\d{9}$',
  })
  @IsString()
  @IsNotEmpty({ message: 'شماره موبایل الزامی است' })
  @Matches(/^09\d{9}$/, {
    message: 'فرمت شماره موبایل صحیح نیست',
  })
  mobile!: string;

  @ApiProperty({
    example: '123456',
    description: 'رمز عبور',
    minLength: 6,
  })
  @IsString()
  @IsNotEmpty({ message: 'رمز عبور الزامی است' })
  @MinLength(6, {
    message: 'رمز عبور باید حداقل ۶ کاراکتر باشد',
  })
  password!: string;
}
