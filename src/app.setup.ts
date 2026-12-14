import { INestApplication, StandardSchemaValidationPipe } from '@nestjs/common';

/** Global pipes shared by main.ts and the e2e tests. */
export function configureApp(app: INestApplication): INestApplication {
  app.useGlobalPipes(new StandardSchemaValidationPipe());
  return app;
}
