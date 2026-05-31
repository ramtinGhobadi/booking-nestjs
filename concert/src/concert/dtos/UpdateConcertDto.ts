
import { PartialType } from '@nestjs/mapped-types';
import { CreateConcertDto } from './CreateConcertDto';
import { IsNotEmpty, IsNumber } from 'class-validator';



export class UpdateConcertDto extends PartialType(CreateConcertDto) {
    @IsNotEmpty()
    @IsNumber()
    id!: number;
}
