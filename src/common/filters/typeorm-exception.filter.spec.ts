import { ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { EntityNotFoundError, QueryFailedError } from 'typeorm';
import { TypeOrmExceptionFilter } from './typeorm-exception.filter.js';

function mockHost() {
  const json = vi.fn();
  const status = vi.fn(() => ({ json }));
  const host = {
    switchToHttp: () => ({ getResponse: () => ({ status }) }),
  } as unknown as ArgumentsHost;
  return { host, status, json };
}

function pgError(code: string, detail?: string) {
  return new QueryFailedError('INSERT ...', [], Object.assign(new Error('pg'), { code, detail }));
}

describe('TypeOrmExceptionFilter', () => {
  const filter = new TypeOrmExceptionFilter();

  beforeEach(() => {
    vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
  });

  it('maps a unique violation to 409 with the detail', () => {
    const { host, status, json } = mockHost();
    filter.catch(pgError('23505', 'Key (email)=(a@b.com) already exists.'), host);
    expect(status).toHaveBeenCalledWith(HttpStatus.CONFLICT);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({ detail: 'Key (email)=(a@b.com) already exists.' }),
    );
  });

  it('maps invalid input syntax to 400', () => {
    const { host, status } = mockHost();
    filter.catch(pgError('22P02'), host);
    expect(status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
  });

  it('maps a missing entity (findOneByOrFail) to 404', () => {
    const { host, status } = mockHost();
    filter.catch(new EntityNotFoundError('Thing', { id: 'x' }), host);
    expect(status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
  });

  it('hides unknown database errors behind a 500', () => {
    const { host, status, json } = mockHost();
    filter.catch(pgError('XX000'), host);
    expect(status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(json).toHaveBeenCalledWith(
      expect.not.objectContaining({ detail: expect.anything() }),
    );
  });
});
