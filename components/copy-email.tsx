"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [feedback, setFeedback] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("E-mail copiado.");
    } catch {
      setFeedback("Selecione o endereço acima e copie manualmente.");
    }
  }

  return (
    <div>
      <button type="button" className="portfolio-action portfolio-action-primary" onClick={copy}>
        <Copy aria-hidden="true" size={18} /> Copiar e-mail
      </button>
      <p role="status" className="portfolio-copy-feedback">{feedback}</p>
    </div>
  );
}
