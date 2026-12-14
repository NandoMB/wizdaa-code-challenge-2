import { INestApplication, StandardSchemaValidationPipe } from '@nestjs/common';
import { TypeOrmExceptionFilter } from './common/filters/typeorm-exception.filter.js';

/** Global pipes and filters shared by main.ts and the e2e tests. */
export function configureApp(app: INestApplication): INestApplication {
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  app.useGlobalFilters(new TypeOrmExceptionFilter());
  return app;
}
