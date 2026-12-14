import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';

/** PostgreSQL error codes mapped to HTTP responses. */
const PG_ERRORS: Record<string, { status: HttpStatus; message: string }> = {
  '23505': { status: HttpStatus.CONFLICT, message: 'Resource already exists' }, // unique_violation
  '23503': { status: HttpStatus.CONFLICT, message: 'Related resource does not exist or is still referenced' }, // foreign_key_violation
  '23514': { status: HttpStatus.UNPROCESSABLE_ENTITY, message: 'Value violates a business rule' }, // check_violation
  '23P01': { status: HttpStatus.CONFLICT, message: 'Overlaps an existing resource' }, // exclusion_violation
  '23502': { status: HttpStatus.BAD_REQUEST, message: 'Required field is missing' }, // not_null_violation
  '22P02': { status: HttpStatus.BAD_REQUEST, message: 'Invalid input syntax' }, // invalid_text_representation
  '40001': { status: HttpStatus.CONFLICT, message: 'Concurrent update, please retry' }, // serialization_failure
  '40P01': { status: HttpStatus.CONFLICT, message: 'Concurrent update, please retry' }, // deadlock_detected
};

@Catch(QueryFailedError, EntityNotFoundError)
export class TypeOrmExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(TypeOrmExceptionFilter.name);

  catch(exception: QueryFailedError | EntityNotFoundError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof EntityNotFoundError) {
      return response
        .status(HttpStatus.NOT_FOUND)
        .json({ statusCode: HttpStatus.NOT_FOUND, message: 'Resource not found' });
    }

    const driverError = exception.driverError as { code?: string; detail?: string };
    const mapped = driverError?.code ? PG_ERRORS[driverError.code] : undefined;

    if (!mapped) {
      this.logger.error(exception.message, exception.stack);
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Internal server error',
      });
    }

    return response.status(mapped.status).json({
      statusCode: mapped.status,
      message: mapped.message,
      detail: driverError.detail,
    });
  }
}
