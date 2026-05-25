"use client";

import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, User, UserPlus } from "lucide-react";
import { useMemo, useState } from "react";
import { FacebookIcon, GoogleIcon } from "@/components/ui/BrandIcons";
import { TurnstileWidget } from "@/components/security/TurnstileWidget";
import { useTurnstileVerification } from "@/components/security/useTurnstileVerification";

type AuthMode = "login" | "register" | "recover";

const modeCopy = {
  login: {
    title: "Entrar na conta",
    description: "Acompanhe pedidos, wishlist, endereÃ§os e benefÃ­cios BERN OKULEKA."
  },
  register: {
    title: "Criar conta",
    description: "Crie uma conta para comprar mais rÃ¡pido e guardar as suas preferÃªncias."
  },
  recover: {
    title: "Recuperar acesso",
    description: "Informe o email da conta para receber instruÃ§Ãµes de recuperaÃ§Ã£o."
  }
};

export function AuthExperience({ initialMode = "login" }: { initialMode?: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const { setTurnstileToken, turnstileStatus, verifyTurnstile } = useTurnstileVerification();

  const passwordScore = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  async function submitAuth(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.includes("@")) {
      setStatus("Insira um email vÃ¡lido.");
      return;
    }

    if (mode !== "recover" && password.length < 6) {
      setStatus("A palavra-passe deve ter pelo menos 6 caracteres.");
      return;
    }

    if (mode === "register" && name.trim().length < 2) {
      setStatus("Insira o nome completo.");
      return;
    }

    const turnstileOk = await verifyTurnstile();
    if (!turnstileOk) {
      setStatus("NÃ£o foi possÃ­vel validar a proteÃ§Ã£o anti-abuso. Tente novamente.");
      return;
    }

    if (mode === "recover") {
      setStatus("Pedido de recuperaÃ§Ã£o simulado. A integraÃ§Ã£o real ficarÃ¡ ligada ao Medusa/Auth provider.");
      return;
    }

    setStatus(`${mode === "login" ? "Login" : "Registo"} simulado com sucesso. Pronto para ligar Google, Facebook e MedusaJS.`);
  }

  function socialLogin(provider: "Google" | "Facebook") {
    setStatus(`Login com ${provider} preparado. Falta configurar OAuth/client IDs no backend.`);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,1fr)] lg:items-start">
      <section className="rounded-2xl bg-brand-ink p-7 text-white shadow-modal lg:sticky lg:top-6">
        <p className="text-sm font-semibold uppercase text-brand-pink">Ãrea do cliente</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight">A sua beleza, pedidos e benefÃ­cios num sÃ³ lugar.</h1>
        <p className="mt-4 text-sm leading-7 text-[#d4d4d4]">
          Esta tela jÃ¡ estÃ¡ preparada para autenticaÃ§Ã£o real, pedidos, moradas, wishlist e histÃ³rico quando o MedusaJS e os providers sociais forem conectados.
        </p>
        <div className="mt-7 grid gap-3">
          {[
            "Checkout mais rÃ¡pido com dados guardados",
            "Acompanhamento de pedidos e entregas",
            "Wishlist sincronizada com a conta",
            "Campanhas e recomendaÃ§Ãµes personalizadas"
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm text-[#ededed]">
              <ShieldCheck className="text-brand-pink" size={18} />
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="surface p-5 sm:p-7">
        <div className="mb-6 grid grid-cols-3 rounded-[10px] bg-brand-soft p-1">
          {[
            ["login", "Entrar"],
            ["register", "Criar"],
            ["recover", "Recuperar"]
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setMode(value as AuthMode);
                setStatus(null);
              }}
              className={`rounded-[8px] px-3 py-2 text-sm font-semibold transition ${
                mode === value ? "bg-white text-brand-pink shadow-sm" : "text-brand-muted hover:text-brand-hover"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-brand-ink">{modeCopy[mode].title}</h2>
          <p className="mt-2 text-sm leading-6 text-brand-muted">{modeCopy[mode].description}</p>
        </div>

        {mode !== "recover" ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => socialLogin("Google")}
                className="btn-secondary h-12"
              >
                <GoogleIcon className="size-5" />
                Continuar com Google
              </button>
              <button
                type="button"
                onClick={() => socialLogin("Facebook")}
                className="btn-secondary h-12"
              >
                <FacebookIcon className="size-5 text-[#1877f2]" />
                Continuar com Facebook
              </button>
            </div>
            <div className="my-6 flex items-center gap-3 text-xs uppercase text-brand-muted">
              <span className="h-px flex-1 bg-brand-line" />
              ou
              <span className="h-px flex-1 bg-brand-line" />
            </div>
          </>
        ) : null}

        <form onSubmit={submitAuth} className="space-y-4">
          {mode === "register" ? (
            <label className="block text-sm font-medium text-brand-ink">
              Nome completo
              <div className="relative mt-2">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="h-12 rounded-[10px] border border-brand-line pl-10 pr-3 text-sm outline-none focus:border-brand-pink"
                  autoComplete="name"
                />
              </div>
            </label>
          ) : null}

          <label className="block text-sm font-medium text-brand-ink">
            Email
            <div className="relative mt-2">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="h-12 rounded-[10px] border border-brand-line pl-10 pr-3 text-sm outline-none focus:border-brand-pink"
                autoComplete="email"
              />
            </div>
          </label>

          {mode !== "recover" ? (
            <label className="block text-sm font-medium text-brand-ink">
              Palavra-passe
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-12 rounded-[10px] border border-brand-line pl-10 pr-12 text-sm outline-none focus:border-brand-pink"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center text-brand-muted hover:text-brand-hover"
                  aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
          ) : null}

          {mode === "register" ? (
            <div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <span key={index} className={`h-1.5 rounded-full ${index < passwordScore ? "bg-brand-pink" : "bg-brand-line"}`} />
                ))}
              </div>
              <p className="mt-2 text-xs text-brand-muted">Use 8+ caracteres, nÃºmero, maiÃºscula e sÃ­mbolo para uma senha forte.</p>
            </div>
          ) : null}

          {mode === "login" ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm text-brand-muted">
                <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="size-4 accent-brand-pink" />
                Lembrar-me
              </label>
              <button type="button" onClick={() => setMode("recover")} className="text-sm font-semibold text-brand-pink">
                Esqueci a palavra-passe
              </button>
            </div>
          ) : null}

          {status ? (
            <div className="surface-soft p-3 text-sm text-brand-muted">
              {status}
            </div>
          ) : null}

          <TurnstileWidget action={`account_${mode}`} onToken={setTurnstileToken} />
          {turnstileStatus ? <p className="text-xs text-brand-muted">{turnstileStatus}</p> : null}

          <button type="submit" className="btn-primary h-12 w-full">
            {mode === "register" ? <UserPlus size={18} /> : <Lock size={18} />}
            {mode === "login" ? "Entrar" : mode === "register" ? "Criar conta" : "Enviar recuperaÃ§Ã£o"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-brand-muted">
          Ao continuar, aceita os{" "}
          <Link href="#" className="font-semibold text-brand-pink">Termos & CondiÃ§Ãµes</Link>
          {" "}e a{" "}
          <Link href="#" className="font-semibold text-brand-pink">PolÃ­tica de Privacidade</Link>.
        </p>
      </section>
    </div>
  );
}
