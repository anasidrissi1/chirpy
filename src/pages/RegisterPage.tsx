import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { Field } from "../components/Field";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { RegisterSchema } from "../schemas/auth";
import type { RegisterErrors, RegisterInput } from "../schemas/auth";
import "./AuthPage.css";

export function RegisterPage() {
  const { status, register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState<RegisterInput>({
    username: "",
    displayName: "",
    password: "",
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  // E3 : déjà connecté → pas de formulaire d'inscription.
  if (status === "authed") return <Navigate to="/feed" replace />;

  function update(field: keyof RegisterInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const parsed = RegisterSchema.safeParse(values);
    if (!parsed.success) {
      // Une erreur par champ : la première trouvée pour chacun.
      const next: RegisterErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof RegisterInput;
        next[field] ??= issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setPending(true);
    try {
      const { username, password, displayName } = parsed.data;
      await register(username, password, displayName);
      navigate("/feed", { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setPending(false);
    }
  }

  return (
    <Layout header={<Header />}>
      <section className="auth-card">
        <h2 className="auth-card__title">Créer un compte</h2>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <Field
            label="Identifiant"
            hint="3 à 20 caractères : lettres, chiffres, _"
            error={errors.username}
          >
            <input
              value={values.username}
              onChange={(e) => update("username", e.target.value)}
              autoComplete="username"
              aria-invalid={errors.username !== undefined}
            />
          </Field>
          <Field label="Nom affiché" error={errors.displayName}>
            <input
              value={values.displayName}
              onChange={(e) => update("displayName", e.target.value)}
              autoComplete="name"
              aria-invalid={errors.displayName !== undefined}
            />
          </Field>
          <Field label="Mot de passe" hint="6 caractères minimum" error={errors.password}>
            <input
              type="password"
              value={values.password}
              onChange={(e) => update("password", e.target.value)}
              autoComplete="new-password"
              aria-invalid={errors.password !== undefined}
            />
          </Field>
          {serverError && (
            <p className="auth-form__error" role="alert">
              {serverError}
            </p>
          )}
          <button type="submit" className="btn btn--primary" disabled={pending}>
            {pending ? "Création…" : "Créer mon compte"}
          </button>
        </form>
        <p className="auth-card__footer">
          Déjà un compte ? <Link to="/login">Se connecter</Link>
        </p>
      </section>
    </Layout>
  );
}
