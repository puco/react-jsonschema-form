import { gridTests } from '@rjsf/snapshot-tests';
import { render } from '@testing-library/react';
import { RJSFSchema, UiSchema } from '@rjsf/utils';
import validator from '@rjsf/validator-ajv8';

import Form from '../src';

gridTests(Form, {
  ColumnWidthAll: { className: 'col-span-12' },
  ColumnWidth4: { className: 'col-span-4' },
  ColumnWidth6: { className: 'col-span-6' },
  ColumnWidth8: { className: 'col-span-8' },
  Row2Columns: { className: 'grid grid-cols-12 gap-4 col-span-12' },
  Row3Columns: { className: 'grid grid-cols-12 gap-4 col-span-12' },
  ComplexUiSchema: {
    'ui:field': 'LayoutGridField',
    'ui:layoutGrid': {
      'ui:row': [
        {
          'ui:row': {
            className: 'grid grid-cols-1 gap-4 col-span-12',
            children: [
              {
                'ui:col': {
                  children: ['person'],
                },
              },
            ],
          },
        },
        {
          'ui:row': {
            className: 'grid grid-cols-12 gap-4 col-span-12',
            children: [
              {
                'ui:columns': {
                  className: 'col-span-4',
                  children: ['person.name.first', 'person.name.middle', 'person.name.last'],
                },
              },
            ],
          },
        },
        {
          'ui:row': {
            className: 'grid grid-cols-12 gap-4 col-span-12',
            children: [
              {
                'ui:col': {
                  className: 'col-span-3',
                  children: [
                    {
                      name: 'person.birth_date',
                      placeholder: '$lookup=PlaceholderText',
                    },
                  ],
                },
              },
              {
                'ui:col': {
                  className: 'col-span-6',
                  children: ['person.race'],
                },
              },
            ],
          },
        },
        {
          'ui:row': {
            className: 'grid grid-cols-12 gap-4 col-span-12 grid-rows-4',
            children: [
              {
                'ui:col': {
                  className: 'col-span-6 row-span-4',
                  children: ['person.address'],
                },
              },
              {
                'ui:col': {
                  className: 'col-span-6 row-span-1 flex items-center',
                  children: ['employment'],
                },
              },
              {
                'ui:condition': {
                  field: 'employment.job_type',
                  value: 'company',
                  operator: 'all',
                  children: [
                    {
                      'ui:columns': {
                        className: 'col-span-6 row-span-1',
                        children: ['employment.business', 'employment.title'],
                      },
                    },
                    {
                      'ui:col': {
                        className: 'col-span-4 row-span-1',
                        children: ['employment.location.city'],
                      },
                    },
                    {
                      'ui:col': {
                        className: 'col-span-2 row-span-1',
                        children: ['employment.location.state'],
                      },
                    },
                  ],
                },
              },
              {
                'ui:condition': {
                  field: 'employment.job_type',
                  value: 'education',
                  operator: 'all',
                  children: [
                    {
                      'ui:columns': {
                        className: 'col-span-6 row-span-1',
                        children: ['employment.district', 'employment.school', 'employment.title'],
                      },
                    },
                    {
                      'ui:col': {
                        className: 'col-span-4 row-span-1',
                        children: ['employment.location.city'],
                      },
                    },
                    {
                      'ui:col': {
                        className: 'col-span-2 row-span-1',
                        children: ['employment.location.state'],
                      },
                    },
                  ],
                },
              },
              {
                'ui:condition': {
                  field: 'employment.job_type',
                  value: 'other',
                  operator: 'all',
                  children: [
                    {
                      'ui:columns': {
                        className: 'col-span-6 row-span-3',
                        children: [
                          {
                            name: 'employment.description',
                            rows: 6,
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
    person: {
      'ui:field': 'LayoutHeaderField',
      race: {
        'ui:options': {
          widget: 'checkboxes',
        },
      },
      address: {
        'ui:field': 'LayoutGridField',
        'ui:layoutGrid': {
          'ui:row': {
            className: 'grid grid-cols-12 gap-4',
            children: [
              {
                'ui:columns': {
                  className: 'col-span-12',
                  children: ['line_1', 'line_2', 'city'],
                },
              },
              {
                'ui:row': {
                  className: 'grid-cols-12 col-span-12',
                  children: [
                    {
                      'ui:columns': {
                        className: 'col-span-6',
                        children: ['state', 'postal_code'],
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      },
    },
    employment: {
      'ui:options': {
        inline: true,
      },
      description: {
        'ui:widget': 'textarea',
      },
    },
  },
});

describe('LayoutGridField regressions', () => {
  test('oneOf with ui:condition does not render extra empty grid rows', () => {
    const schema: RJSFSchema = {
      $schema: 'https://json-schema.org/draft/2020-12/schema',
      oneOf: [
        {
          type: 'object',
          properties: {
            type: { type: 'string', const: 'A' },
            name: { type: 'string' },
            value: { type: 'string' },
            a_token: { type: 'string' },
            a_key: { type: 'string' },
          },
          required: ['type'],
          additionalProperties: false,
          title: 'A',
        },
        {
          type: 'object',
          properties: {
            type: { type: 'string', const: 'B' },
            name: { type: 'string' },
            value: { type: 'string' },
            b_token: { type: 'string' },
            b_key: { type: 'string' },
          },
          required: ['type'],
          additionalProperties: false,
          title: 'B',
        },
        {
          type: 'object',
          properties: {
            type: { type: 'string', const: 'C' },
            name: { type: 'string' },
            value: { type: 'string' },
            c_token: { type: 'string' },
          },
          required: ['type'],
          additionalProperties: false,
          title: 'C',
        },
      ],
    };

    const uiSchema: UiSchema = {
      'ui:field': 'LayoutGridField',
      'ui:layoutGrid': {
        'ui:row': {
          className: 'grid-cols-12 col-span-12',
          children: [
            {
              'ui:row': {
                className: 'grid-cols-12 col-span-12',
                children: [
                  {
                    'ui:columns': {
                      className: 'col-span-12',
                      children: ['name'],
                    },
                  },
                ],
              },
            },
            {
              'ui:row': {
                className: 'grid-cols-12 col-span-12',
                children: [
                  {
                    'ui:columns': {
                      className: 'col-span-12',
                      children: ['value'],
                    },
                  },
                ],
              },
            },
            {
              'ui:condition': {
                field: 'type',
                value: 'A',
                operator: 'all',
                children: [
                  {
                    'ui:row': {
                      className: 'grid-cols-12 col-span-12',
                      children: [
                        {
                          'ui:columns': {
                            className: 'col-span-12',
                            children: ['a_token'],
                          },
                        },
                        {
                          'ui:columns': {
                            className: 'col-span-12',
                            children: ['a_key'],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              'ui:condition': {
                field: 'type',
                value: 'B',
                operator: 'all',
                children: [
                  {
                    'ui:row': {
                      className: 'grid-cols-12 col-span-12',
                      children: [
                        {
                          'ui:columns': {
                            className: 'col-span-12',
                            children: ['b_token'],
                          },
                        },
                        {
                          'ui:columns': {
                            className: 'col-span-12',
                            children: ['b_key'],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
            {
              'ui:condition': {
                field: 'type',
                value: 'C',
                operator: 'all',
                children: [
                  {
                    'ui:row': {
                      className: 'grid-cols-12 col-span-12',
                      children: [
                        {
                          'ui:columns': {
                            className: 'col-span-12',
                            children: ['c_token'],
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
      type: {
        'ui:widget': 'hidden',
      },
      'ui:options': {
        label: false,
      },
      'ui:submitButtonOptions': {
        norender: true,
      },
    };

    const { container } = render(
      <Form schema={schema} uiSchema={uiSchema} formData={{ type: 'A' }} validator={validator} />,
    );

    const rows = container.querySelectorAll('.grid-cols-12.col-span-12');
    expect(rows).toHaveLength(4);
    expect(container.querySelector('[name="root_a_token"]')).toBeInTheDocument();
    expect(container.querySelector('[name="root_a_key"]')).toBeInTheDocument();
    expect(container.querySelector('[name="root_b_token"]')).not.toBeInTheDocument();
    expect(container.querySelector('[name="root_b_key"]')).not.toBeInTheDocument();
    expect(container.querySelector('[name="root_c_token"]')).not.toBeInTheDocument();
  });
});
