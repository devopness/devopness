// eslint-disable-next-line @typescript-eslint/no-var-requires
const { normalizeDocsOpenApiSpec } = require('../utils/normalize-docs-openapi-spec') as {
  normalizeDocsOpenApiSpec: (document: any) => any;
};

describe('normalizeDocsOpenApiSpec', () => {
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

    const result = normalizeDocsOpenApiSpec(spec);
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

    const result = normalizeDocsOpenApiSpec(spec);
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

    const result = normalizeDocsOpenApiSpec(spec).components.schemas.Item;
    expect(result.title).toBe('Item');
    expect(result.properties.label).toEqual({ type: 'string', nullable: true });
  });
});
