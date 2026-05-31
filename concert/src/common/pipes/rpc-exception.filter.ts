import { Catch, ArgumentsHost, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express'; // اگر از fastify استفاده می‌کنید، تایپ‌ها را مطابق آن تغییر دهید

@Catch()
export class RpcToHttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();


    if (exception && typeof exception === 'object' && exception.statusCode) {
      return response.status(exception.statusCode).json({
        statusCode: exception.statusCode,
        message: exception.message,
        error: exception.error || 'Error',
      });
    }

    // 2. اگر خطا از نوع خطاهای استاندارد HTTP خود NestJS بود
    if (exception instanceof HttpException) {
      return response.status(exception.getStatus()).json(exception.getResponse());
    }

    // 3. در صورتی که خطای ناشناخته‌ای بود، همان 500 را برمی‌گردانیم
    console.error('Unhandled Exception:', exception);
    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'خطای سرور داخلی',
      error: 'Internal Server Error',
    });
  }
}
