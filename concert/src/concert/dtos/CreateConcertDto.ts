import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  Min,
  IsNumber,
  IsEnum,
  IsDateString,
} from 'class-validator';
import { ConcertStatus } from '../entities/concert.entity';


export class CreateConcertDto {
  @IsString({ message: 'عنوان کنسرت باید متن باشد.' })
  @IsNotEmpty({ message: 'وارد کردن عنوان کنسرت الزامی است.' })
  @MaxLength(200, { message: 'عنوان کنسرت نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد.' })
  title!: string;

  @IsString({ message: 'نام خواننده باید متن باشد.' })
  @IsNotEmpty({ message: 'وارد کردن نام خواننده الزامی است.' })
  @MaxLength(150, { message: 'نام خواننده نمی‌تواند بیشتر از ۱۵۰ کاراکتر باشد.' })
  singer_name!: string;

  @IsString({ message: 'توضیحات باید متن باشد.' })
  @IsOptional()
  description?: string;

  @IsString({ message: 'نام محل برگزاری باید متن باشد.' })
  @IsNotEmpty({ message: 'وارد کردن نام محل برگزاری الزامی است.' })
  @MaxLength(200, { message: 'نام محل برگزاری نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد.' })
  venue_name!: string;

  @IsString({ message: 'آدرس محل برگزاری باید متن باشد.' })
  @IsNotEmpty({ message: 'وارد کردن آدرس محل برگزاری الزامی است.' })
  @MaxLength(300, { message: 'آدرس محل برگزاری نمی‌تواند بیشتر از ۳۰۰ کاراکتر باشد.' })
  venue_address!: string;

  @IsString({ message: 'نام شهر باید متن باشد.' })
  @IsNotEmpty({ message: 'وارد کردن نام شهر الزامی است.' })
  @MaxLength(100, { message: 'نام شهر نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد.' })
  city!: string;

  @IsDateString({}, { message: 'فرمت تاریخ معتبر نیست. لطفاً از فرمت استاندارد (مثل 2024-12-01) استفاده کنید.' })
  @IsNotEmpty({ message: 'وارد کردن تاریخ رویداد الزامی است.' })
  event_date!: string;

  @IsInt({ message: 'ظرفیت VIP باید یک عدد صحیح باشد.' })
  @Min(0, { message: 'ظرفیت VIP نمی‌تواند کمتر از صفر باشد.' })
  @IsOptional()
  vip_capacity?: number;

  @IsInt({ message: 'ظرفیت عادی (Normal) باید یک عدد صحیح باشد.' })
  @Min(0, { message: 'ظرفیت عادی نمی‌تواند کمتر از صفر باشد.' })
  @IsOptional()
  normal_capacity?: number;

  @IsInt({ message: 'ظرفیت اقتصادی (Economy) باید یک عدد صحیح باشد.' })
  @Min(0, { message: 'ظرفیت اقتصادی نمی‌تواند کمتر از صفر باشد.' })
  @IsOptional()
  economy_capacity?: number;

  @IsNumber({}, { message: 'قیمت بلیط VIP باید یک عدد معتبر باشد.' })
  @Min(0, { message: 'قیمت بلیط VIP نمی‌تواند کمتر از صفر باشد.' })
  @IsNotEmpty({ message: 'وارد کردن قیمت بلیط VIP الزامی است.' })
  vip_price!: number;

  @IsNumber({}, { message: 'قیمت بلیط عادی (Normal) باید یک عدد معتبر باشد.' })
  @Min(0, { message: 'قیمت بلیط عادی نمی‌تواند کمتر از صفر باشد.' })
  @IsNotEmpty({ message: 'وارد کردن قیمت بلیط عادی الزامی است.' })
  normal_price!: number;

  @IsNumber({}, { message: 'قیمت بلیط اقتصادی (Economy) باید یک عدد معتبر باشد.' })
  @Min(0, { message: 'قیمت بلیط اقتصادی نمی‌تواند کمتر از صفر باشد.' })
  @IsNotEmpty({ message: 'وارد کردن قیمت بلیط اقتصادی الزامی است.' })
  economy_price!: number;

  @IsEnum(ConcertStatus, { 
    message: 'وضعیت کنسرت نامعتبر است. مقادیر مجاز: draft, published, canceled, sold_out' 
  })
  @IsOptional()
  status?: ConcertStatus;
}
