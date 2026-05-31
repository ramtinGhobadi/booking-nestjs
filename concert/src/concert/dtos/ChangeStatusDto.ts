import { IsEnum } from "class-validator";
import { ConcertStatus } from "../entities/concert.entity";


export class ChangeStatusDto {
  @IsEnum(ConcertStatus, { 
    message: 'وضعیت کنسرت نامعتبر است. مقادیر مجاز: draft, published, canceled, sold_out' 
  })
    status!: ConcertStatus;
    id!:number
}