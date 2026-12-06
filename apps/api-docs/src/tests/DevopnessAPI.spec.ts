// why: sync-request spawns a sync-rpc worker child at module-load time, which
// keeps Jest workers from exiting. Mocking the network boundary also avoids
// loading the real module. Responses are real http-response-object instances,
// so Response.getBody() throws for status >= 300 exactly as in production
// (http-response-object@3.0.2).
jest.mock('sync-request', () => ({
    __esModule: true,
    default: jest.fn(),
}));

import request, { Response } from 'sync-request';
// http-response-object is a CommonJS `export =` module; it is the class
// sync-request uses to build real Response objects.
import GenericResponse = require('http-response-object');

import DevopnessAPI from '../DevopnessAPI';

const requestMock = jest.mocked(request);

function setNextResponse(statusCode: number, body: string): void {
    requestMock.mockImplementation(() => new GenericResponse(
        statusCode,
        { 'content-type': 'application/json' },
        Buffer.from(body, 'utf8'),
        'https://api.devopness.test/unused',
    ) as unknown as Response);
}

const log = jest.fn();
const api = new DevopnessAPI('api.devopness.test', 'test-token', log);

describe('DevopnessAPI error handling', () => {
    beforeEach(() => {
        requestMock.mockReset();
        log.mockClear();
    });

    describe('listEnvironmentApplications', () => {
        it('returns [] and logs the response body on HTTP 404', () => {
            setNextResponse(404, '{"message":"Environment not found"}');

            expect(api.listEnvironmentApplications('123')).toEqual([]);
            expect(log).toHaveBeenCalledWith('[listEnvironmentApplications] {"message":"Environment not found"}');
        });

        it('returns [] and logs the response body on HTTP 500', () => {
            setNextResponse(500, '{"message":"Internal server error"}');

            expect(api.listEnvironmentApplications('123')).toEqual([]);
            expect(log).toHaveBeenCalledWith('[listEnvironmentApplications] {"message":"Internal server error"}');
        });

        it('returns application IDs on HTTP 200', () => {
            setNextResponse(200, JSON.stringify([{ id: '10' }, { id: '20' }]));

            expect(api.listEnvironmentApplications('123')).toEqual(['10', '20']);
        });
    });

    describe('deleteApplication', () => {
        it('returns false and logs the response body on HTTP 404', () => {
            setNextResponse(404, '{"message":"Application not found"}');

            expect(api.deleteApplication('456')).toBe(false);
            expect(log).toHaveBeenCalledWith('[deleteApplication] {"message":"Application not found"}');
        });

        it('returns true on HTTP 204', () => {
            setNextResponse(204, '');

            expect(api.deleteApplication('456')).toBe(true);
        });
    });

    describe('linkCredentialToEnvironment', () => {
        it('returns false and logs the response body on HTTP 403', () => {
            setNextResponse(403, '{"message":"Forbidden"}');

            expect(api.linkCredentialToEnvironment('123', '789')).toBe(false);
            expect(log).toHaveBeenCalledWith('[linkCredentialToEnvironment] {"message":"Forbidden"}');
        });

        it('returns true on HTTP 204', () => {
            setNextResponse(204, '');

            expect(api.linkCredentialToEnvironment('123', '789')).toBe(true);
        });
    });

    describe('response body handling', () => {
        it('does not throw when reading the body of HTTP error responses', () => {
            setNextResponse(404, '{"message":"Environment not found"}');

            expect(() => api.listEnvironmentApplications('123')).not.toThrow();
            expect(() => api.deleteApplication('456')).not.toThrow();
            expect(() => api.linkCredentialToEnvironment('123', '789')).not.toThrow();
        });

        it('reads error bodies without Response.getBody, which throws for status >= 300', () => {
            // why: documents the library behavior this fix works around, using the
            // same Response class production receives from sync-request.
            const res = new GenericResponse(
                404,
                { 'content-type': 'application/json' },
                Buffer.from('{"message":"Environment not found"}', 'utf8'),
                'https://api.devopness.test/unused',
            ) as unknown as Response;
            expect(() => res.getBody('utf8')).toThrow();
            expect(res.body.toString('utf8')).toBe('{"message":"Environment not found"}');
        });
    });

    describe('network exception propagation', () => {
        // why: pins that genuine network failures from the request function reach
        // the caller unchanged — the HTTP error fallbacks ([] / false) must not
        // swallow them.
        beforeEach(() => {
            requestMock.mockImplementation(() => {
                throw new Error('connect ECONNREFUSED');
            });
        });

        it('listEnvironmentApplications propagates the network error instead of returning []', () => {
            expect(() => api.listEnvironmentApplications('123')).toThrow('connect ECONNREFUSED');
        });

        it('deleteApplication propagates the network error instead of returning false', () => {
            expect(() => api.deleteApplication('456')).toThrow('connect ECONNREFUSED');
        });

        it('linkCredentialToEnvironment propagates the network error instead of returning false', () => {
            expect(() => api.linkCredentialToEnvironment('123', '789')).toThrow('connect ECONNREFUSED');
        });
    });
});
