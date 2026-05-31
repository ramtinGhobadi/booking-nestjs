import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class MicroserviceClientService {
  
  async call(client: ClientKafka, pattern: string, data: any) {
    try {
      const response = await lastValueFrom(client.send(pattern, data));
      return response;
    } catch (error: any) {

      const statusCode = error?.statusCode || HttpStatus.INTERNAL_SERVER_ERROR;
      const message = error?.message || 'خطای ناشناخته در ارتباط با میکروسرویس';
      const errorName = error?.error || 'Internal Server Error';
      throw new HttpException(
        {
          statusCode: statusCode,
          message: message,
          error: errorName,
        },
        statusCode,
      );
    }
  }
}
