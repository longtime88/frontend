"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import {
  MailOutline,
  LockOutline,
  ArrowForward,
  CheckCircleOutline,
  ErrorOutline,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import {
  TextField,
  Button,
  Box,
  Typography,
  InputAdornment,
  FormControlLabel,
  Checkbox,
  IconButton,
} from "@mui/material";
import AccountEntry, { accountAction } from "@/app/components/AccountEntry";

export default function Anmelden() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const slowLoginTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (slowLoginTimer.current) {
        clearTimeout(slowLoginTimer.current);
      }
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setSuccess(false);
    setSubmitting(true);
    slowLoginTimer.current = setTimeout(() => {
      setMessage("Anmeldung dauert länger als erwartet...");
    }, 5000);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rememberMe }),
      });

      const data = await res.json().catch(() => ({}));
      setSuccess(res.ok);
      setMessage(res.ok ? "Anmeldung erfolgreich!" : data?.error || "Login fehlgeschlagen");
      if (res.ok) {
        router.push("/");
        router.refresh();
      }
    } catch {
      setMessage("Server nicht erreichbar");
    } finally {
      if (slowLoginTimer.current) {
        clearTimeout(slowLoginTimer.current);
        slowLoginTimer.current = null;
      }
      setSubmitting(false);
    }
  }

  const inputSx = {
    "& .MuiInputBase-root": {
      borderRadius: "12px",
      backgroundColor: "#ffffff",
      color: "#18212b",
      "& fieldset": { borderColor: "#e5e7eb" },
      "&:hover fieldset": { borderColor: "#8a5b30" },
      "&.Mui-focused fieldset": { borderColor: "#8a5b30", borderWidth: "2px" },
    },
    "& .MuiInputLabel-root": { color: "#485563", fontWeight: 500 },
    "& .MuiInputLabel-root.Mui-focused": { color: "#794b25" },
    "& .MuiOutlinedInput-input::placeholder": { color: "#9ca3af", opacity: 1 },
  };

  return (
    <AccountEntry mode="login" title="Willkommen zurück" description="Melde dich mit deiner E-Mail-Adresse und deinem Passwort an.">
      <form onSubmit={handleSubmit}>

        {message && (
          <Box
            role={success || submitting ? "status" : "alert"}
            className="mb-6 flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm font-medium"
            sx={{
              borderColor: submitting ? "#ded4c8" : success ? "#b8dac7" : "#e9b7b0",
              backgroundColor: submitting ? "#f3eee7" : success ? "#eef8f1" : "#fff1ef",
              color: submitting ? "#514337" : success ? "#127045" : "#912018",
            }}
          >
            {success ? <CheckCircleOutline fontSize="small" /> : !submitting && <ErrorOutline fontSize="small" />}
            {message}
          </Box>
        )}

        <div className="grid gap-4">
          <TextField
            fullWidth
            id="loginMail"
            label="E-Mail"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutline fontSize="small" className="text-gray-400" />
                </InputAdornment>
              ),
            }}
            sx={inputSx}
          />

          <TextField
            fullWidth
            id="loginPassword"
            label="Passwort"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutline fontSize="small" className="text-gray-400" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton type="button" edge="end" aria-label="Passwort anzeigen" aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} sx={{ width: 44, height: 44, color: "#655448", "&.Mui-focusVisible": { outline: "2px solid #8a5b30" } }}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={inputSx}
          />

          <Box className="flex flex-wrap items-center justify-between gap-x-4">
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  sx={{
                    color: "#74675b",
                    minWidth: 44,
                    minHeight: 44,
                    "&.Mui-checked": { color: "#794b25" },
                    "&.Mui-focusVisible": { outline: "2px solid #8a5b30" },
                  }}
                />
              }
              label={<span className="text-sm text-[#4b5563]">Angemeldet bleiben</span>}
            />

            <Link href="/kontakt" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#794b25] underline underline-offset-4">
              Hilfe beim Anmelden
            </Link>
          </Box>

          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            sx={accountAction}
            endIcon={!submitting && <ArrowForward fontSize="small" />}
          >
            {submitting ? "Wird angemeldet..." : "Anmelden"}
          </Button>
        </div>

        <Typography variant="body2" className="mt-6 text-center text-sm text-gray-600">
          Noch kein Konto?{" "}
          <Link href="/registrieren" className="inline-flex min-h-11 items-center font-semibold text-[#794b25] underline underline-offset-4">
            Jetzt registrieren
          </Link>
        </Typography>
      </form>
    </AccountEntry>
  );
}
