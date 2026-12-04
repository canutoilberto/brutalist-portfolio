"use client";

import type React from "react";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { getRecaptchaToken } from "@/lib/recaptcha";
import { useCookiePreferences } from "./cookie-preferences";

const CONTACT_EMAIL = "canutoilberto@gmail.com";

export default function Contact() {
  const { canUseRecaptcha, openPreferences } = useCookiePreferences();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const submitButton = useRef<HTMLButtonElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!canUseRecaptcha()) {
      setFeedback("Para usar o formulário, permita a verificação e tente enviar novamente.");
      openPreferences(submitButton.current);
      return;
    }

    setFeedback("");
    setIsSubmitting(true);

    try {
      const token = await getRecaptchaToken();
      if (!canUseRecaptcha()) return;

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken: token }),
      });

      if (!response.ok) {
        throw new Error("Erro ao enviar mensagem.");
      }

      setFeedback("Mensagem enviada! Obrigado pelo contato.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      setFeedback("Não foi possível enviar a mensagem. Tente novamente ou entre em contato por e-mail.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail aria-hidden="true" size={20} />,
      title: "Email",
      value: CONTACT_EMAIL,
      link: `mailto:${CONTACT_EMAIL}`,
    },
    {
      icon: <Phone aria-hidden="true" size={20} />,
      title: "Telefone",
      value: "+55 (83) 99663-2602",
      link: "tel:+5583996632602",
    },
    {
      icon: <MapPin aria-hidden="true" size={20} />,
      title: "Localização",
      value: "João Pessoa, Brasil",
      link: "https://maps.google.com/?q=João+Pessoa,+Brasil",
    },
  ];

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="portfolio-section portfolio-contact">
      <div className="portfolio-shell portfolio-contact-grid">
        <div>
          <p className="portfolio-section-label">Contato</p>
          <h2 id="contact-title" className="portfolio-section-title">Vamos conversar.</h2>
          <p className="portfolio-section-intro">Tem um projeto em mente ou quer discutir uma oportunidade?</p>

          <ul className="portfolio-contact-links">
            {contactInfo.map((info) => (
              <li key={info.title}>
                <a href={info.link}>
                  {info.icon}
                  <span><span className="portfolio-mono">{info.title}</span>{info.value}</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="portfolio-contact-hours">Segunda a sexta, das 9h às 18h</p>
        </div>

        <form onSubmit={handleSubmit} className="portfolio-form" aria-labelledby="contact-form-heading">
          <h3 id="contact-form-heading">Envie uma mensagem</h3>
          <div className="portfolio-form-pair">
            <div>
              <Label htmlFor="name">Nome</Label>
              <Input id="name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
            </div>
          </div>
          <div>
            <Label htmlFor="subject">Assunto</Label>
            <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
          </div>
          <div>
            <Label htmlFor="message">Mensagem</Label>
            <Textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required />
          </div>
          <p className="portfolio-contact-privacy">
            O formulário usa o reCAPTCHA do Google. Você também pode{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>enviar por e-mail</a>.
          </p>
          <Button ref={submitButton} type="submit" className="portfolio-action portfolio-action-primary" disabled={isSubmitting}>
            <Send aria-hidden="true" size={18} />
            {isSubmitting ? "Enviando..." : "Enviar mensagem"}
          </Button>
          <p role="status" className="portfolio-contact-feedback">{feedback}</p>
        </form>
      </div>
    </section>
  );
}
