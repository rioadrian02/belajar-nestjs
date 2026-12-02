import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import type { Request } from "express";
import { Observable } from "rxjs";
import { finalize } from "rxjs";

@Injectable()
export class ResponseTimeInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        const request = context.switchToHttp().getRequest<Request>();

        const startTime = Date.now();

        console.log(
            `[INTERCEPTOR] Mulai: ${request.method} ${request.originalUrl}`
        );

        return next.handle().pipe(
            finalize(() => {
                const duration = Date.now() - startTime;

                console.log(
                    `[INTERCEPTOR] Selesai: ${request.method} ${request.originalUrl} - ${duration}ms`
                );
            })
        )
    }
}