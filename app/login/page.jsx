"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

const LoginInner = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await fetch("/api/Users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const payload = await res.json().catch(() => ({}));
        if (!res.ok) {
          setMessage(payload?.message || "Failed to create user");
          return;
        }

        // Let the user acknowledge creation, then sign them in.
        alert(payload?.message || "User created successfully");
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setMessage("Invalid email or password");
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-card/70 p-6 shadow-xl backdrop-blur-md">
        <div className="mb-5 flex gap-2">
          <button
            type="button"
            className={`btn ${mode === "signin" ? "" : "opacity-60"}`}
            onClick={() => setMode("signin")}
            disabled={loading}
          >
            Sign in
          </button>
          <button
            type="button"
            className={`btn ${mode === "signup" ? "" : "opacity-60"}`}
            onClick={() => setMode("signup")}
            disabled={loading}
          >
            Sign up (Admin)
          </button>
        </div>

        <h1 className="mb-4 text-xl font-semibold">
          {mode === "signup" ? "Create Admin Credentials" : "Sign in"}
        </h1>

        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          {mode === "signup" ? (
            <>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded p-2"
                required
              />
            </>
          ) : null}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded p-2"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded p-2"
            required
          />

          <button type="submit" className="btn" disabled={loading}>
            {loading
              ? "Working…"
              : mode === "signup"
                ? "Create admin + sign in"
                : "Sign in"}
          </button>
        </form>

        {message ? <p className="mt-3 text-red-400">{message}</p> : null}
      </div>
    </div>
  );
};

const LoginPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-card/70 p-6 shadow-xl backdrop-blur-md">
            <p>Loading…</p>
          </div>
        </div>
      }
    >
      <LoginInner />
    </Suspense>
  );
};

export default LoginPage;

