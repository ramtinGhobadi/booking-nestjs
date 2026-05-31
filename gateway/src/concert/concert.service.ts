import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { CreateConcertDto } from './dtos/CreateConcertDto';
import { ClientKafka, Payload } from '@nestjs/microservices';
import { MicroserviceClientService } from 'src/common/microserviceClient.service';
import { ConcertTopics, ServiceNames } from 'src/shared/constants';
import { ChangeStatusDto } from './dtos/ChangeStatusDto';
import { BaseKafkaService } from 'src/common/baseKafka.service';
import { UpdateConcertDto } from './dtos/UpdateConcertDto';



@Injectable()
export class ConcertService extends BaseKafkaService {

    constructor(
        @Inject(ServiceNames.CONCERT_SERVICE)
        client: ClientKafka,
        private readonly microserviceClient: MicroserviceClientService,
    ) {
        super(client, [
            ConcertTopics.CREATE,
            ConcertTopics.CHANGE_STATUS,
            ConcertTopics.UPDATE,
            ConcertTopics.LIST
        ])

    }
    async create(createConcertDto: CreateConcertDto) {
        return this.microserviceClient.call(
            this.client,
            ConcertTopics.CREATE,
            createConcertDto,
        );
    }

    async changeStatus(changeStatusDto: ChangeStatusDto, id: number) {
        const data = { status: changeStatusDto.status, id: id }
        return this.microserviceClient.call(
            this.client,
            ConcertTopics.CHANGE_STATUS,
            data,
        );
    }
    async update(id: number, updateConcertDto: UpdateConcertDto) {
        const payload = { ...updateConcertDto, id: Number(id) };
        return this.microserviceClient.call(
            this.client,
            ConcertTopics.UPDATE,
            payload
        )
    }
    async list(id?: number) {
         const payload = id !== undefined ? { id } : {};
        const data = await this.microserviceClient.call(
            this.client,
            ConcertTopics.LIST,
            payload)
        return data
    }
}
