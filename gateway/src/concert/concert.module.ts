import { Module } from '@nestjs/common';
import { ConcertService } from './concert.service';
import { ConcertController } from './concert.controller';
import { MicroserviceClientService } from 'src/common/microserviceClient.service';
import { MicroservicesModule } from 'src/shared/microservices.module';

@Module({
  imports:[MicroservicesModule],
  providers: [ConcertService,MicroserviceClientService],
  controllers: [ConcertController]
})
export class ConcertModule {}
