"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { RECAPTCHA_SCRIPT_ID } from "@/lib/recaptcha";

type CookiePreference = "permitido" | "recusado";

const PREFERENCE_KEY = "portfolio:recaptcha-consent:v1";
const COOKIE_NOTICE_ID = "aviso-de-cookies";
const COOKIE_TITLE_ID = "titulo-aviso-de-cookies";

const CookiePreferencesContext = createContext<{
  canUseRecaptcha: () => boolean;
  isOpen: boolean;
  openPreferences: (trigger?: HTMLElement | null) => void;
} | null>(null);

function parsePreference(value: string | null): CookiePreference | null {
  return value === "permitido" || value === "recusado" ? value : null;
}

function readPreference() {
  try {
    return parsePreference(window.localStorage.getItem(PREFERENCE_KEY));
  } catch {
    return null;
  }
}

function stopRecaptcha() {
  if (document.getElementById(RECAPTCHA_SCRIPT_ID) || window.grecaptcha) {
    window.location.reload();
  }
}

export function useCookiePreferences() {
  const preferences = useContext(CookiePreferencesContext);

  if (!preferences) throw new Error("Preferências de cookies indisponíveis.");

  return preferences;
}

export function CookiePreferencesButton() {
  const { isOpen, openPreferences } = useCookiePreferences();

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      aria-controls={isOpen ? COOKIE_NOTICE_ID : undefined}
      onClick={(event) => openPreferences(event.currentTarget)}
    >
      Configurar cookies
    </button>
  );
}

export function CookiePreferencesProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<CookiePreference | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const currentPreference = useRef<CookiePreference | null>(null);
  const notice = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const initial = readPreference();
    currentPreference.current = initial;
    setPreference(initial);
    setIsOpen(initial === null);

    function syncPreference(event: StorageEvent) {
      if (event.storageArea !== window.localStorage || (event.key !== null && event.key !== PREFERENCE_KEY)) {
        return;
      }

      const stored = parsePreference(event.newValue);
      currentPreference.current = stored;
      setPreference(stored);
      setIsOpen(stored === null);

      if (stored !== "permitido") stopRecaptcha();
    }

    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  useEffect(() => {
    const panel = notice.current;
    if (!isOpen || !panel) return;

    if (opener.current) title.current?.focus();

    const page = document.documentElement;
    const observer = new ResizeObserver(() => {
      page.style.setProperty("--portfolio-cookie-inset", `${panel.offsetHeight}px`);
    });
    observer.observe(panel);
    return () => {
      observer.disconnect();
      page.style.removeProperty("--portfolio-cookie-inset");
    };
  }, [isOpen]);

  function openPreferences(trigger?: HTMLElement | null) {
    opener.current = trigger ?? null;
    setIsOpen(true);
    if (opener.current) title.current?.focus();
  }

  function closePreferences() {
    setIsOpen(false);
    opener.current?.focus();
    opener.current = null;
  }

  function choosePreference(next: CookiePreference) {
    currentPreference.current = next;
    setPreference(next);
    closePreferences();

    try {
      window.localStorage.setItem(PREFERENCE_KEY, next);
    } catch {
      // A escolha continua disponível em memória se o navegador bloquear o armazenamento.
      return;
    } finally {
      if (next === "recusado") stopRecaptcha();
    }
  }

  return (
    <CookiePreferencesContext.Provider value={{
      canUseRecaptcha: () => currentPreference.current === "permitido",
      isOpen,
      openPreferences,
    }}>
      {isOpen && (
        <aside
          ref={notice}
          id={COOKIE_NOTICE_ID}
          className="portfolio-cookie-notice"
          aria-labelledby={COOKIE_TITLE_ID}
          onKeyDown={(event) => {
            if (event.key === "Escape") closePreferences();
          }}
        >
          <h2 ref={title} id={COOKIE_TITLE_ID} tabIndex={-1}>Aviso de cookies</h2>
          <p>
            O tema e sua escolha ficam salvos neste navegador. Se você permitir, o formulário usa
            o reCAPTCHA do Google ao enviar, e o serviço pode usar cookies.
          </p>
          <p>
            Você também pode entrar em contato por e-mail.{" "}
            <a href="/politica-de-privacidade#cookies">Saiba mais sobre cookies</a>.
          </p>
          {preference && (
            <p className="portfolio-cookie-current">
              O reCAPTCHA está {preference}.
            </p>
          )}
          <div className="portfolio-cookie-actions">
            <button type="button" className="portfolio-action" onClick={() => choosePreference("recusado")}>
              Recusar reCAPTCHA
            </button>
            <button type="button" className="portfolio-action" onClick={() => choosePreference("permitido")}>
              Permitir reCAPTCHA
            </button>
            {preference && (
              <button type="button" className="portfolio-cookie-close" onClick={closePreferences}>
                Fechar
              </button>
            )}
          </div>
        </aside>
      )}
      {children}
    </CookiePreferencesContext.Provider>
  );
}
