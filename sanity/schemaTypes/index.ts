import { type SchemaTypeDefinition } from 'sanity';
import { programSchema } from './programSchema';
import { projectSchema } from './projectSchema';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectSchema, programSchema],
};
