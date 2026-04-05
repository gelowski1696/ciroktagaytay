"use client";

import { useActionState } from "react";
import { initialAdminAuthState } from "@/app/admin/action-state";
import { loginAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialAdminAuthState,
  );

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="email">Admin Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="admin@ciroktagaytay.com"
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your admin password"
          required
        />
      </div>
      {state.error ? (
        <p className="rounded-sm border border-earth/20 bg-earth/5 px-4 py-3 text-sm text-earth">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? (
          <span className="flex items-center gap-3">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-cream/50 border-t-cream" />
            Signing In...
          </span>
        ) : (
          "Access Admin Dashboard"
        )}
      </Button>
    </form>
  );
}
