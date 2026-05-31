import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Inject,
  Logger,
} from '@nestjs/common';
import { ClientKafka, KafkaContext, RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

@Injectable()
export class KafkaRetryDlqInterceptor implements NestInterceptor {
  private readonly logger = new Logger(KafkaRetryDlqInterceptor.name);

  constructor(
    @Inject('KAFKA_DLQ_CONCERT') private readonly kafkaProducer: ClientKafka,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {

    const kafkaContext = context.switchToRpc().getContext<KafkaContext>();
    const originalTopic = kafkaContext.getTopic();
    const message = kafkaContext.getMessage();

    return next.handle().pipe(
     
      retry({
        count: 3, 
        delay: 2000, 
      }),

      catchError((error) => {
        this.logger.error(`Processing failed after retries on topic: ${originalTopic}`);

        const dlqTopic = `${originalTopic}.dlq`;
        
    
        const dlqPayload = {
          originalPayload: message.value,
          error: error.message || 'خطای ناشناخته',
          failedAt: new Date().toISOString(),
        };

        this.kafkaProducer.emit(dlqTopic, dlqPayload);

        return throwError(() => new RpcException({
            statusCode: 500,
            message: '  مشکلی پیش امد به با ادمین تماس بگیرید',
            error: error.message
        }));
      }),
    );
  }
}
