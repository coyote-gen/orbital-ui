"use client";

import { CheckIcon } from "@orbital-lab/icons";
import {
  Checkbox,
  Form,
  FormField,
  FormMessage,
  FormSubmit,
  Input,
  Progress,
  useFormState,
} from "@orbital-lab/react";

export interface SignupValues {
  name: string;
  email: string;
  password: string;
  terms: boolean;
}

export interface SignupBlockProps {
  /** Create the account. Return an error message, or nothing on success. */
  onSignup?: (values: SignupValues) => Promise<string | void> | string | void;
}

const included = ["Sell online and in person", "Track stock across locations", "Print shipping labels at a discount"];

const rules: Array<[string, (password: string) => boolean]> = [
  ["10 characters or more", (password) => password.length >= 10],
  ["A number", (password) => /\d/.test(password)],
  ["Upper and lower case", (password) => /[a-z]/.test(password) && /[A-Z]/.test(password)],
];

function PasswordStrength() {
  const { values } = useFormState();
  const password = String(values.password ?? "");
  const passed = rules.filter(([, test]) => test(password)).length;
  return (
    <div className="orbital-block-strength">
      <Progress aria-label="Password strength" value={passed} max={rules.length} tone={passed === rules.length ? "success" : "default"} />
      <ul>
        {rules.map(([label, test]) => (
          <li key={label} data-met={test(password) ? "" : undefined}>
            <CheckIcon size={14} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SignupBlock({ onSignup }: SignupBlockProps) {
  return (
    <main className="orbital-block-split">
      <section className="orbital-block-panel" aria-label="What is included">
        <strong>Northwind</strong>
        <div>
          <h2>Open your store this afternoon.</h2>
          <ul>
            {included.map((item) => (
              <li key={item}>
                <CheckIcon size={18} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="orbital-block-split-form" aria-labelledby="signup-title">
        <div className="orbital-block-stack">
          <header className="orbital-block-heading">
            <div>
              <h1 id="signup-title">Create your account</h1>
              <p>Free for 14 days. No card needed.</p>
            </div>
          </header>
          <Form
            defaultValues={{ name: "", email: "", password: "", terms: false }}
            validate={(values) => ({
              name: values.name.trim() ? undefined : "Enter your name.",
              email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "Enter your work email.",
              password: rules.every(([, test]) => test(values.password)) ? undefined : "Meet all three password rules.",
              terms: values.terms ? undefined : "Agree to the terms to continue.",
            })}
            onSubmit={async (values, { setErrors }) => {
              const message = await onSignup?.(values);
              if (message) setErrors({ form: message });
            }}
          >
            <FormField name="name" label="Full name">
              <Input autoComplete="name" />
            </FormField>
            <FormField name="email" label="Work email">
              <Input type="email" autoComplete="email" placeholder="name@company.com" />
            </FormField>
            <FormField name="password" label="Password">
              <Input type="password" autoComplete="new-password" />
            </FormField>
            <PasswordStrength />
            <FormField name="terms" control="checked">
              <Checkbox label="I agree to the terms of service" />
            </FormField>
            <FormMessage />
            <FormSubmit fullWidth>Create account</FormSubmit>
          </Form>
          <p className="orbital-block-note">
            Already have an account? <a href="/login">Log in</a>
          </p>
        </div>
      </section>
    </main>
  );
}
