import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { Partitioners } from 'kafkajs';
async function bootstrap() {

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
   
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ['localhost:9092'],
      },

      consumer: {
        groupId: 'concert-consumer',
      },
      producer: {
        createPartitioner: Partitioners.LegacyPartitioner,
         allowAutoTopicCreation: true,
      },
    },
  });

  await app.listen();
}
bootstrap();