import { Controller, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { ConcertService } from './concert.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateConcertDto } from './dtos/CreateConcertDto';
import { ChangeStatusDto } from './dtos/ChangeStatusDto';
import { KafkaRetryDlqInterceptor } from 'src/common/interceptors/kafka-retry-dlq.interceptor';
import { UpdateConcertDto } from './dtos/UpdateConcertDto';



@Controller('concert')
export class ConcertController {

    constructor(
        private readonly concertService: ConcertService
    ) { }
    @UseInterceptors(KafkaRetryDlqInterceptor)
    @MessagePattern('concert_create')
    async create(@Payload() createConcertDto: CreateConcertDto) {
        return this.concertService.create(createConcertDto);
    }
    @UseInterceptors(KafkaRetryDlqInterceptor)
    @MessagePattern('concert_change_status')
    async changeStatus(@Payload() changeStatusDto: ChangeStatusDto) {
        await this.concertService.changeStatus(changeStatusDto)
        return { message: " تغییر وضعیت با موفقیت انجام شد " }
    }
    @UseInterceptors(KafkaRetryDlqInterceptor)
    @MessagePattern('concert_update')
    async update(@Payload() updateConcertDto: UpdateConcertDto) {
        await this.concertService.update(updateConcertDto)
        return { message: "بروز رسانی با موفقیت انجام شد" }
    }
    @MessagePattern('concert_list')
    async list(@Payload() payload: { id?: number }) {
        const id = payload?.id;
        return this.concertService.list(id);
    }

}
