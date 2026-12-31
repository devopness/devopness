import * as fs from 'fs';
import * as path from 'path';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { preprocessDocsSpec } = require('../utils/preprocess-docs-spec') as {
  preprocessDocsSpec: (document: any, inputFilePath?: string) => any;
};

describe('preprocessDocsSpec', () => {
  test('adds component titles and moves component nullability to its references', () => {
    const spec = {
      openapi: '3.0.0',
      components: {
        schemas: {
          NullableModel: { type: 'object', nullable: true, properties: { id: { type: 'integer' } } },
          PlainModel: { type: 'object', properties: { name: { type: 'string' } } },
          Container: {
            type: 'object',
            properties: {
              child: { $ref: '#/components/schemas/NullableModel' },
              other: { $ref: '#/components/schemas/PlainModel' },
              list: {
                type: 'array',
                items: { $ref: '#/components/schemas/NullableModel' },
              },
            },
          },
        },
      },
    };

    const result = preprocessDocsSpec(spec);
    const schemas = result.components.schemas;

    expect(schemas.NullableModel).toEqual({
      type: 'object',
      title: 'NullableModel',
      properties: { id: { type: 'integer' } },
    });
    expect(schemas.PlainModel.title).toBe('PlainModel');
    expect(schemas.Container.properties.child).toEqual({
      $ref: '#/components/schemas/NullableModel',
      nullable: true,
    });
    expect(schemas.Container.properties.other).toEqual({ $ref: '#/components/schemas/PlainModel' });
    expect(schemas.Container.properties.list.items).toEqual({
      $ref: '#/components/schemas/NullableModel',
      nullable: true,
    });
  });

  test('does not duplicate nullability on references inside a nullable union', () => {
    const spec = {
      components: {
        schemas: {
          NullableModel: { type: 'object', nullable: true },
          Wrapper: {
            type: 'object',
            properties: {
              latest: {
                description: 'The latest item',
                anyOf: [{ $ref: '#/components/schemas/NullableModel' }, { type: 'null' }],
              },
              legacy: {
                description: 'Legacy nullable reference',
                $ref: '#/components/schemas/NullableModel',
                nullable: true,
              },
            },
          },
        },
      },
    };

    const result = preprocessDocsSpec(spec);
    const props = result.components.schemas.Wrapper.properties;

    expect(props.latest).toEqual({
      description: 'The latest item',
      anyOf: [{ $ref: '#/components/schemas/NullableModel' }, { type: 'null' }],
    });
    expect(props.legacy).toEqual({
      description: 'Legacy nullable reference',
      $ref: '#/components/schemas/NullableModel',
      nullable: true,
    });
  });

  test('keeps non-component nullable properties in OpenAPI 3.0 form', () => {
    const spec = {
      components: {
        schemas: {
          Item: {
            type: 'object',
            properties: {
              label: { type: 'string', nullable: true },
            },
          },
        },
      },
    };

    const result = preprocessDocsSpec(spec).components.schemas.Item;
    expect(result.title).toBe('Item');
    expect(result.properties.label).toEqual({ type: 'string', nullable: true });
  });

  test('copies parameter examples onto inline schemas for the docs Schema UI', () => {
    const spec = {
      paths: {
        '/variables/{resource_type}/{resource_id}': {
          post: {
            parameters: [
              { $ref: '#/components/parameters/authHeader' },
              {
                in: 'path',
                name: 'resource_id',
                example: 123,
                schema: { type: 'integer', minimum: 1 },
              },
              {
                in: 'path',
                name: 'resource_type',
                example: 'server',
                schema: { type: 'string', examples: ['application'] },
              },
              { in: 'query', name: 'page', schema: { type: 'integer' } },
            ],
          },
        },
      },
    };

    const result = preprocessDocsSpec(spec);
    const params = result.paths['/variables/{resource_type}/{resource_id}'].post.parameters;

    expect(params[0]).toEqual({ $ref: '#/components/parameters/authHeader' });
    expect(params[1].schema.examples).toEqual([123]);
    expect(params[2].schema.examples).toEqual(['application']);
    expect(params[3].schema.examples).toBeUndefined();
  });

  test('resolves shared component parameter references when copying examples', () => {
    const spec = {
      paths: {
        '/actions': {
          get: {
            parameters: [
              { $ref: '#/components/parameters/pageNumber' },
              { $ref: '#/components/parameters/pageSize' },
            ],
          },
        },
      },
      components: {
        parameters: {
          pageNumber: { in: 'query', name: 'page', example: 1, schema: { type: 'integer', minimum: 1 } },
          pageSize: { in: 'query', name: 'per_page', example: 25, schema: { type: 'integer', maximum: 100 } },
        },
      },
    };

    const result = preprocessDocsSpec(spec);
    expect(result.components.parameters.pageNumber.schema.examples).toEqual([1]);
    expect(result.components.parameters.pageSize.schema.examples).toEqual([25]);
  });

  test('inlines exact description references from the descriptions folder', () => {
    const spec = {
      openapi: '3.0.0',
      info: {
        title: 'Devopness API',
        description: { $ref: '../spec/descriptions/delete-server.md' },
      },
      paths: {
        '/example': {
          get: {
            description: { $ref: '../spec/descriptions/accept-team-invitation.md' },
          },
        },
      },
    };

    const result = preprocessDocsSpec(spec, '/repo/docs/build/spec.json');
    expect(result.info.description).toBe(
      fs.readFileSync(path.join(__dirname, '../../docs/spec/descriptions/delete-server.md'), 'utf8'),
    );
    expect(result.paths['/example'].get.description).toBe('');
  });
});
