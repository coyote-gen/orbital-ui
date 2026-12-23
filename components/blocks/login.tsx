"use client";

import * as React from "react";
import { GitHubIcon, GoogleIcon } from "@orbital-lab/icons";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Form,
  FormField,
  FormMessage,
  FormSubmit,
  Input,
} from "@orbital-lab/react";

export interface LoginBlockProps {
  /** Send the credentials to your API. Return an error message, or nothing on success. */
  onLogin?: (values: { email: string; password: string; remember: boolean }) => Promise<string | void> | string | void;
  /** Start the sign-in flow of another provider. */
  onProvider?: (provider: "google" | "github") => void;
}

export function LoginBlock({ onLogin, onProvider }: LoginBlockProps) {
  const [visible, setVisible] = React.useState(false);
  return (
    <main className="orbital-block-center">
      <Card className="orbital-block-auth">
        <CardHeader className="orbital-block-auth-header">
          <span className="orbital-block-mark" aria-hidden="true">
            N
          </span>
          <CardTitle as="h1">Log in to Northwind</CardTitle>
          <CardDescription>Your orders, stock, and customers in one place.</CardDescription>
        </CardHeader>
        <CardContent className="orbital-block-stack">
          <div className="orbital-block-providers">
            <Button variant="outline" startIcon={<GoogleIcon />} onClick={() => onProvider?.("google")}>
              Google
            </Button>
            <Button variant="outline" startIcon={<GitHubIcon />} onClick={() => onProvider?.("github")}>
              GitHub
            </Button>
          </div>
          <div className="orbital-block-divider">or use your email</div>
          <Form
            defaultValues={{ email: "", password: "", remember: true }}
            validate={(values) => ({
              email: /^\S+@\S+\.\S+$/.test(values.email) ? undefined : "Enter your work email.",
              password: values.password ? undefined : "Enter your password.",
            })}
            onSubmit={async (values, { setErrors }) => {
              const message = await onLogin?.(values);
              if (message) setErrors({ form: message });
            }}
          >
            <FormField name="email" label="Email">
              <Input type="email" autoComplete="email" placeholder="name@company.com" />
            </FormField>
            <div className="orbital-block-password">
              <FormField name="password" label="Password">
                <Input type={visible ? "text" : "password"} autoComplete="current-password" />
              </FormField>
              <button type="button" className="orbital-focusable" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible((value) => !value)}>
                {visible ? "Hide" : "Show"}
              </button>
            </div>
            <div className="orbital-block-form-between">
              <FormField name="remember" control="checked">
                <Checkbox label="Keep me logged in" />
              </FormField>
              <a className="orbital-block-link" href="#reset-password">
                Forgot password?
              </a>
            </div>
            <FormMessage />
            <FormSubmit fullWidth>Log in</FormSubmit>
          </Form>
        </CardContent>
        <p className="orbital-block-auth-footer">
          New to Northwind? <a href="/signup">Create an account</a>
        </p>
      </Card>
    </main>
  );
}
