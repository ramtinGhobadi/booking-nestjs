import { Module } from '@nestjs/common';
import { ServiceNames } from './constants';
import { ClientsModule, ClientsProviderAsyncOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { Partitioners } from 'kafkajs';


function createKafkaClientConfig(serviceName: string): ClientsProviderAsyncOptions {
  return {
    name: serviceName,
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
      const brokers = configService.get<string>('KAFKA_BROKER');
      const baseClientId = configService.get<string>('GATEWAY_CLIENT_ID');
      const baseGroupId = configService.get<string>('GATEWAY_GROUP_ID');

      if (!brokers || !baseClientId || !baseGroupId) {
        throw new Error('Kafka configuration is missing in environment variables');
      }


      return {
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: `${baseClientId}-${serviceName}`,
            brokers: brokers.split(','),
          },
          consumer: {
            groupId: `${baseGroupId}-${serviceName}-consumer`,
          },
          producer: {
           createPartitioner: Partitioners.DefaultPartitioner,
          },
        },
      };
    },
  };
}

@Module({
  imports: [
    ClientsModule.registerAsync([
      createKafkaClientConfig(ServiceNames.CONCERT_SERVICE),
      createKafkaClientConfig(ServiceNames.USER_SERVICE),
    ]),
  ],
  exports: [ClientsModule],
})
export class MicroservicesModule {}
