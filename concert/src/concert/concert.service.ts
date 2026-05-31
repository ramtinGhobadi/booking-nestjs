import { Injectable } from '@nestjs/common';

import { Concert, ConcertStatus } from './entities/concert.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateConcertDto } from './dtos/CreateConcertDto';
import { ChangeStatusDto } from './dtos/ChangeStatusDto';
import { RpcNotFoundException } from 'src/common/content/custom-http.exceptions';
import { ErrorMessage } from 'src/common/messages/errors';
import { UpdateConcertDto } from './dtos/UpdateConcertDto';

@Injectable()
export class ConcertService {

    constructor(
        @InjectRepository(Concert)
        private readonly concertRepository: Repository<Concert>,
    ) { }

    async create(createConcertDto: CreateConcertDto) {

        const concert = this.concertRepository.create(createConcertDto)
        return this.concertRepository.save(concert)

    }
    async changeStatus(changeStatusDto: ChangeStatusDto) {
        const concert = await this.concertRepository.update(
            changeStatusDto.id,
            { status: changeStatusDto.status })
        if (concert.affected === 0) {
            throw new RpcNotFoundException(ErrorMessage.CONCERT.EXIST_CONCERT);
        }
    }
    async update(updateConcertDto: UpdateConcertDto) {
        const { id, ...updateData } = updateConcertDto;

        const concert = await this.concertRepository.update(
            id,
            updateData
        );
        if (concert.affected === 0) {
            throw new RpcNotFoundException(ErrorMessage.CONCERT.EXIST_CONCERT);
        }
    }
    async list(id?: number) {
        let data;
        if (id !== undefined) {
            data = await this.concertRepository.findOne({ where: { id: id, status: ConcertStatus.PUBLISHED } })
        } else {
            data = await this.concertRepository.find({ where: { status: ConcertStatus.PUBLISHED } })
        }
        return data;

    }

}
