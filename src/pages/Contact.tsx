import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Mail, RotateCcw } from "lucide-react";
import { seo, site } from "../data";
import { easeSoft } from "../lib/motion";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import SectionLabel from "../components/SectionLabel";
import Magnetic from "../components/Magnetic";
import {
  EmailButton,
  GithubButton,
  LinkedinButton,
  SocialRows,
} from "../components/SocialLinks";

interface FormValues {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyForm: FormValues = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2)
    errors.name = "Please enter your name (at least 2 characters).";
  if (!emailPattern.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10)
    errors.message = "Please write at least 10 characters.";
  return errors;
}

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project enquiry from ${values.name || "your portfolio"}`,
  )}&body=${encodeURIComponent(`${values.message}\n\n— ${values.name}\n${values.email}`)}`;

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field])
      setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSent(true);
    window.location.href = mailtoHref;
  };

  const reset = () => {
    setSent(false);
    setValues(emptyForm);
    setErrors({});
  };

  return (
    <>
      <Seo {...seo["/contact"]} />
      <section className="px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionLabel>Get in touch</SectionLabel>
            <h1 className="display-title mt-6 text-[clamp(3rem,9.5vw,8rem)]">
              Let's create <br /> something{" "}
              <span className="font-script normal-case tracking-normal text-nude">
                Amazing
              </span>
            </h1>
          </Reveal>
          <Reveal
            delay={0.12}
            className="mt-8 flex flex-wrap items-center gap-3 rounded-full border border-wine-light/30 bg-wine-light/10 px-5 py-2.5 w-fit"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-nude" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-nude" />
            </span>
            <span className="text-sm text-nude">
              I'm currently open for new projects
            </span>
          </Reveal>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <Reveal className="relative rounded-[2rem] border border-white/[0.08] bg-card p-6 shadow-soft sm:p-9">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-wine-light/15 blur-3xl"
                aria-hidden="true"
              />
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    className="flex min-h-[27rem] flex-col items-center justify-center text-center"
                    initial={
                      reduceMotion
                        ? undefined
                        : { opacity: 0, scale: 0.94, y: 14 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.55, ease: easeSoft }}
                    role="status"
                  >
                    <motion.span
                      className="flex h-20 w-20 items-center justify-center rounded-full border border-nude/40 bg-wine-light/25 text-nude"
                      initial={
                        reduceMotion ? undefined : { scale: 0, rotate: -30 }
                      }
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 220,
                        damping: 14,
                        delay: 0.1,
                      }}
                    >
                      <Check className="h-9 w-9" aria-hidden="true" />
                    </motion.span>
                    <h2 className="mt-8 font-display text-3xl uppercase tracking-tight text-nude sm:text-4xl">
                      Ready to send
                    </h2>
                    <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                      Your email app should have opened with the message ready
                      to go. If it didn't, use the button below and I'll get
                      back to you as soon as I can.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <Magnetic strength={0.12}>
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-full bg-wine-light px-6 py-3 text-sm font-medium text-nude transition-colors hover:bg-wine-deep"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          Open email
                        </a>
                      </Magnetic>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-muted transition-colors hover:border-nude/40 hover:text-nude"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        Write another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={reduceMotion ? undefined : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative"
                  >
                    <p className="label-caps">Tell me about it</p>
                    <h2 className="mt-3 font-display text-2xl uppercase tracking-tight text-nude sm:text-3xl">
                      Start a conversation
                    </h2>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-muted"
                        >
                          Your name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          value={values.name}
                          onChange={(event) =>
                            update("name", event.target.value)
                          }
                          placeholder="Sara"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "name-error" : undefined
                          }
                          className={`field ${errors.name ? "border-red-400/60" : ""}`}
                        />
                        {errors.name && (
                          <p
                            id="name-error"
                            className="mt-2 text-xs text-red-300"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-muted"
                        >
                          Your email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={values.email}
                          onChange={(event) =>
                            update("email", event.target.value)
                          }
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          className={`field ${errors.email ? "border-red-400/60" : ""}`}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="mt-2 text-xs text-red-300"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-muted"
                      >
                        Your message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        value={values.message}
                        onChange={(event) =>
                          update("message", event.target.value)
                        }
                        placeholder="I'd love to work together on..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        className={`field resize-none ${errors.message ? "border-red-400/60" : ""}`}
                      />
                      {errors.message && (
                        <p
                          id="message-error"
                          className="mt-2 text-xs text-red-300"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-muted">
                        This form opens your email app — no data is stored.
                      </p>
                      <Magnetic strength={0.13}>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-wine-light to-wine-deep px-7 py-3.5 text-sm font-medium text-nude transition-all duration-300 hover:shadow-glow"
                        >
                          Send message
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </Magnetic>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </Reveal>

            <div className="space-y-10">
              <Reveal delay={0.1}>
                <SectionLabel>Find me here</SectionLabel>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                  Prefer a direct note? I'm always happy to hear about ideas,
                  collaborations and good design conversations.
                </p>
                <div className="mt-5 flex gap-2">
                  <EmailButton className="h-11 w-11" />
                  <GithubButton className="h-11 w-11" />
                  <LinkedinButton className="h-11 w-11" />
                </div>
              </Reveal>
              <Reveal delay={0.18}>
                <SocialRows />
              </Reveal>
              <Reveal delay={0.26}>
                <p className="font-script text-4xl text-nude/70">Talk soon.</p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
