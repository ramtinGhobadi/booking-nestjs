import { Module } from '@nestjs/common';
import { ConcertService } from './concert.service';
import { ConcertController } from './concert.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Concert } from './entities/concert.entity';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { KafkaRetryDlqInterceptor } from 'src/common/interceptors/kafka-retry-dlq.interceptor';
import { ClientsModule } from '@nestjs/microservices';

@Module({
     imports:[ 
      ClientsModule.register([{ name: 'KAFKA_DLQ_CONCERT'}]),
      TypeOrmModule.forFeature([Concert])],
  providers: [ConcertService
  //   {
  //   provide:APP_INTERCEPTOR,
  //   useClass:KafkaRetryDlqInterceptor
  // }
],
  controllers: [ConcertController]
})
export class ConcertModule {}
