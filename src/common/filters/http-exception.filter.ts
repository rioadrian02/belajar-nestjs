import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import type { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const req = host.switchToHttp().getRequest<Request>();
        const res = host.switchToHttp().getResponse<Response>();
        const body = exception.getResponse();
        const status = exception.getStatus();

        let message: string | string[];

        if(typeof body === 'string') {
            message = body
        } 

        message = (body as {message: string | string[]}).message;

        res.status(status).json({
            success: false,
            statusCode: status,
            message,
            path: req.url,
            timestamp: new Date().toISOString()
        });
    }
}