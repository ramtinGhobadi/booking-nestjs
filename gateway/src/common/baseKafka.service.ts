import { OnModuleInit, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

export abstract class BaseKafkaService implements OnModuleInit {

  protected readonly logger = new Logger(BaseKafkaService.name);

  constructor(
    protected readonly client: ClientKafka,
    private readonly topics: string[],
  ) {}

  async onModuleInit() {
    for (const topic of this.topics) {
      this.client.subscribeToResponseOf(topic);
    }

    await this.client.connect();

    this.logger.log(`Kafka client connected with topics: ${this.topics.join(', ')}`);

  }
}
