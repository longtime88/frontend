"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState, useCallback } from "react";
import {
  MailOutline,
  LockOutline,
  Visibility,
  VisibilityOff,
  HomeOutlined,
  PlaceOutlined,
  InfoOutlined,
  ArrowForward,
  ErrorOutline,
} from "@mui/icons-material";
import {
  TextField,
  Button,
  Box,
  Typography,
  InputAdornment,
  IconButton,
  LinearProgress,
  Divider,
  Grid,
} from "@mui/material";
import AccountEntry, { accountAction } from "@/app/components/AccountEntry";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  street: "",
  zipcode: "",
  city: "",
};

type PasswordStrength = { score: number; label: string; color: string };

function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return { score: 0, label: "", color: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 1) return { score, label: "Schwach", color: "#ef4444" };
  if (score === 2) return { score, label: "Okay", color: "#f97316" };
  if (score === 3) return { score, label: "Gut", color: "#eab308" };
  if (score === 4) return { score, label: "Stark", color: "#22c55e" };
  return { score, label: "Sehr stark", color: "#16a34a" };
}

export default function Registrieren() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const strength = getPasswordStrength(form.password);
  const strengthPercent = Math.min((strength.score / 5) * 100, 100);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setMessage(data?.error || "Registrierung fehlgeschlagen.");
        return;
      }

      router.push("/konto");
      router.refresh();
    } catch {
      setMessage("Der Server ist nicht erreichbar.");
    } finally {
      setSubmitting(false);
    }
  }, [form, router]);

  const textFieldSx = {
    "& .MuiInputBase-root": {
      borderRadius: "12px",
      backgroundColor: "#fff",
      color: "#18212b",
      "& fieldset": { borderColor: "#e5e7eb" },
      "&:hover fieldset": { borderColor: "#8a5b30" },
      "&.Mui-focused fieldset": { borderColor: "#8a5b30", borderWidth: "2px" },
    },
    "& .MuiInputLabel-root": { color: "#374151", fontWeight: 500 },
    "& .MuiInputLabel-root.Mui-focused": { color: "#794b25" },
    "& .MuiFormHelperText-root": { fontSize: 14, color: "#655448" },
    "& .MuiOutlinedInput-input::placeholder": { color: "#9ca3af", opacity: 1 },
  };

  return (
    <AccountEntry mode="register" title="Neues Konto erstellen" description="Lege dein Kundenkonto mit deinen persönlichen Angaben und deiner Rechnungsadresse an.">
      {message && (
        <Box role="alert" className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          <ErrorOutline fontSize="small" />
          {message}
        </Box>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <Box className="mb-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#25201b]">
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[#eee2d5] text-sm font-bold text-[#794b25]">1</span>
            Persönliche Angaben
          </h2>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                id="firstName"
                label="Vorname"
                type="text"
                required
                autoComplete="given-name"
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                sx={textFieldSx}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                id="lastName"
                label="Nachname"
                type="text"
                required
                autoComplete="family-name"
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                sx={textFieldSx}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                id="email"
                label="E-Mail"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MailOutline fontSize="small" className="text-gray-400" />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldSx}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                id="password"
                label="Passwort"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => updateField("password", e.target.value)}
                inputProps={{ minLength: 8 }}
                helperText="Mindestens 8 Zeichen."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutline fontSize="small" className="text-gray-400" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton type="button" aria-label="Passwort anzeigen" aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} edge="end" sx={{ width: 44, height: 44, color: "#655448", "&.Mui-focusVisible": { outline: "2px solid #8a5b30" } }}>
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={textFieldSx}
              />

              {form.password && (
                <Box className="mt-3">
                  <Box className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                    <LinearProgress
                      aria-label="Passwortstärke"
                      variant="determinate"
                      value={strengthPercent}
                      sx={{
                        height: "6px",
                        borderRadius: "9999px",
                        backgroundColor: "#f3f4f6",
                        "& .MuiLinearProgress-bar": {
                          borderRadius: "9999px",
                          backgroundColor: strength.color,
                        },
                      }}
                    />
                  </Box>
                  <Typography variant="body2" role="status" className="mt-1.5 text-[#655448]">
                    Passwortstärke: <span className="font-medium text-gray-700">{strength.label}</span>
                  </Typography>
                </Box>
              )}
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ borderColor: "#f3f4f6", my: 4 }} />

        <Box className="mb-6">
          <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#25201b]">
            <span aria-hidden="true" className="grid size-7 place-items-center rounded-full bg-[#eee2d5] text-sm font-bold text-[#794b25]">2</span>
            Rechnungsadresse
          </h2>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                id="street"
                label="Straße und Hausnummer"
                type="text"
                required
                autoComplete="street-address"
                value={form.street}
                onChange={(e) => updateField("street", e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <HomeOutlined fontSize="small" className="text-gray-400" />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldSx}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 5 }}>
              <TextField
                fullWidth
                id="zipcode"
                label="PLZ"
                type="text"
                required
                autoComplete="postal-code"
                value={form.zipcode}
                onChange={(e) => updateField("zipcode", e.target.value)}
                sx={textFieldSx}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 7 }}>
              <TextField
                fullWidth
                id="city"
                label="Ort"
                type="text"
                required
                autoComplete="address-level2"
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PlaceOutlined fontSize="small" className="text-gray-400" />
                    </InputAdornment>
                  ),
                }}
                sx={textFieldSx}
              />
            </Grid>
          </Grid>
        </Box>

        <Box className="mb-6 flex items-start gap-3 rounded-2xl border border-[#f0e2d1] bg-[#fffaf4] p-4">
          <InfoOutlined fontSize="small" className="mt-0.5 flex-shrink-0 text-[#b65d00]" />
          <Typography variant="body2" className="leading-relaxed text-[#655448]">
            Mit der Registrierung akzeptierst du unsere{" "}
            <Link href="/datenschutz" className="font-semibold text-[#794b25] underline underline-offset-2">
              Datenschutzerklärung
            </Link>
            .
          </Typography>
        </Box>

        <Button
          type="submit"
          variant="contained"
          disabled={submitting}
          fullWidth
          sx={accountAction}
          endIcon={!submitting && <ArrowForward fontSize="small" />}
        >
          {submitting ? "Konto wird erstellt..." : "Konto erstellen"}
        </Button>

        <Typography variant="body2" className="mt-5 text-center text-sm text-gray-600">
          Du hast bereits ein Konto?{" "}
          <Link href="/anmelden" className="inline-flex min-h-11 items-center font-semibold text-[#794b25] underline underline-offset-4">
            Jetzt anmelden
          </Link>
        </Typography>
      </Box>
    </AccountEntry>
  );
}
