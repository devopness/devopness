import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const indexPath = join(__dirname, '..', 'SDK_CALLS.txt');
const lines = readFileSync(indexPath, 'utf8').trimEnd().split('\n');
const entries = lines.filter((line) => !line.startsWith('#'));

describe('SDK_CALLS.txt', () => {
  test('documents its purpose as a public map of the SDK', () => {
    const header = lines.filter((line) => line.startsWith('#')).join('\n');
    expect(header).toContain('llms.txt');
    expect(header).toContain('LLMs');
    expect(header).toContain('operationId;METHOD;path;call;args');
  });

  test('uses the five-field semicolon format for every operation', () => {
    expect(entries.length).toBe(234);

    const seen = new Set<string>();
    for (const line of entries) {
      const fields = line.split(';');
      expect(fields).toHaveLength(5);

      const [operationId, method, path, call, args] = fields;
      expect(operationId).toMatch(/^\w+$/);
      expect(method).toMatch(/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS|TRACE)$/);
      expect(path.startsWith('/')).toBe(true);
      expect(call.startsWith('devopnessApi.')).toBe(true);
      expect(seen.has(operationId)).toBe(false);
      seen.add(operationId);

      if (args.length > 0) {
        for (const arg of args.split(', ')) {
          expect(arg).toMatch(/^\w+:(path|query|body):[01]:.+$/);
        }
      }
    }
  });

  test('indexes top-level, nested and query-argument calls', () => {
    const byOperation = new Map(
      entries.map((line) => {
        const [operationId] = line.split(';');
        return [operationId, line];
      }),
    );

    expect(byOperation.get('addEnvironmentApplication')).toBe(
      'addEnvironmentApplication;POST;/environments/{environment_id}/applications;devopnessApi.applications.addEnvironmentApplication;environmentId:path:1:number, applicationEnvironmentCreate:body:1:ApplicationEnvironmentCreate',
    );
    expect(byOperation.get('acceptTeamInvitation')).toContain(
      'devopnessApi.teamInvitations.acceptTeamInvitation;teamInvitationId:path:1:string, token:query:0:string',
    );
    expect(byOperation.get('deleteCloudProviderCredential')).toContain(
      'devopnessApi.credentials.repositories.',
    );
  });
});
