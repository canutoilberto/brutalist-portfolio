interface Recaptcha {
  ready(callback: () => void): void;
  execute(siteKey: string, options: { action: string }): Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: Recaptcha;
  }
}

const SITE_KEY = "6LesbTgrAAAAAA2ztJBP7Xn8_MCB-7mpiyKN5oF5";
const RECAPTCHA_TIMEOUT_MS = 10_000;

export const RECAPTCHA_SCRIPT_ID = "portfolio-recaptcha";

let loading: Promise<Recaptcha> | undefined;

function loadRecaptcha() {
  if (loading) return loading;

  loading = new Promise<Recaptcha>((resolve, reject) => {
    const script = document.createElement("script");
    const timer = window.setTimeout(fail, RECAPTCHA_TIMEOUT_MS);

    function fail() {
      window.clearTimeout(timer);
      script.remove();
      reject(new Error("Não foi possível carregar a verificação antispam."));
    }

    script.id = RECAPTCHA_SCRIPT_ID;
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    script.async = true;
    script.addEventListener("error", fail, { once: true });
    script.addEventListener("load", () => {
      const api = window.grecaptcha;

      if (!api) {
        fail();
        return;
      }

      api.ready(() => {
        window.clearTimeout(timer);
        resolve(api);
      });
    }, { once: true });

    document.body.appendChild(script);
  }).catch((error: unknown) => {
    loading = undefined;
    throw error;
  });

  return loading;
}

export async function getRecaptchaToken() {
  const api = await loadRecaptcha();
  let timer: number | undefined;

  try {
    return await Promise.race([
      api.execute(SITE_KEY, { action: "submit" }),
      new Promise<never>((_, reject) => {
        timer = window.setTimeout(
          () => reject(new Error("A verificação antispam excedeu o tempo limite.")),
          RECAPTCHA_TIMEOUT_MS
        );
      }),
    ]);
  } finally {
    window.clearTimeout(timer);
  }
}
