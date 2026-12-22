import { z } from 'zod';

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value);


export const partialParse = (schema: z.ZodType, input: unknown): unknown => {
    const result = schema.safeParse(input);

    if (result.success) return result.data;

    if (
        schema instanceof z.ZodOptional ||
        schema instanceof z.ZodNullable ||
        schema instanceof z.ZodDefault
    ) {
        return partialParse(schema.unwrap() as z.ZodType, input);
    }

    if (schema instanceof z.ZodObject && isRecord(input)) {
        const output = { ...input };

        for (const [key, fieldSchema] of Object.entries(schema.shape)) {
            const parsed = partialParse(fieldSchema, input[key]);

            if (Object.hasOwn(input, key) || parsed !== undefined) {
                output[key] = parsed;
            }
        }

        return output;
    }

    if (schema instanceof z.ZodArray && Array.isArray(input)) {
        return input.map((item) =>
            partialParse(schema.element as z.ZodType, item)
        );
    }

    return input;
};
