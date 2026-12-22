import { useState } from 'react';
import { Formik, Form } from 'formik';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import { z } from 'zod';
import { toFormikValidate } from 'zod-formik-adapter';
import { FormikTextField } from './components/FormikTextField';
import { FormikNumberField } from './components/FormikNumberField';
import { partialParse } from '~/lib';

const Page = styled('main')({
    'maxWidth': 440,
    'margin': '5rem auto',
    'padding': '2rem',
    'background': 'white',
    'borderRadius': '12px',
    '@media (max-width: 520px)': { margin: '1rem', padding: '1.5rem' },
});

const Title = styled('h1')({ marginTop: 0 });

const StyledForm = styled(Form)({
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
});

const Result = styled('section')({
    marginTop: '2rem',
    overflowWrap: 'anywhere',
});

const schema = z.object({
    text: z.string().trim().min(1),
    number: z.number().min(0),
});

type Values = { text?: string; number?: number };
const values: Values = { number: -1 };

type FormValues = Record<string, unknown>;

const initialValues = partialParse(schema, values) as FormValues;

export default function App() {
    const [submitted, setSubmitted] = useState<FormValues | null>(null);
    return (
        <Page>
            <Title>Пример формы</Title>
            <p>Введите текст и число.</p>
            <Formik
                initialValues={initialValues}
                validate={toFormikValidate(schema)}
                onSubmit={(values) => setSubmitted(values)}
            >
                <StyledForm noValidate>
                    <FormikTextField name='text' label='Текст' fullWidth />
                    <FormikNumberField name='number' label='Число' fullWidth />
                    <Button type='submit' variant='contained'>
                        Отправить
                    </Button>
                </StyledForm>
            </Formik>
            {submitted && (
                <Result aria-label='Отправленные данные'>
                    <h2>Отправленные данные</h2>
                    <p>
                        Текст: <strong>{String(submitted.text ?? '')}</strong>
                    </p>
                    <p>
                        Число: <strong>{String(submitted.number ?? '')}</strong>
                    </p>
                </Result>
            )}
        </Page>
    );
}
