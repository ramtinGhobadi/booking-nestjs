import { IsEnum } from "class-validator";
import { ConcertStatus } from "src/shared/constants";

export class ChangeStatusDto {
  @IsEnum(ConcertStatus, { 
    message: 'وضعیت کنسرت نامعتبر است. مقادیر مجاز: draft, published, canceled, sold_out' 
  })
    status!: ConcertStatus;
}