"use client";

import { useRef, useState, type FormEvent } from "react";
import { contact, site } from "../content/site";


type Field = keyof typeof contact.fields;
type Errors = Partial<Record<Field, string>>;

const checks: Partial<Record<Field, (value: string) => boolean>> = {
  name: (v) => v.length > 1,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  phone: (v) => /^[\d\s()+-]+$/.test(v) && v.replace(/\D/g, "").length >= 6,
  company: (v) => v.length > 1,
  interest: (v) => v !== "",
};

/** Compose link for the mail app the visitor picked. */
function composeUrl(app: string, subject: string, body: string) {
  const to = encodeURIComponent(site.email);
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);
  if (app === "office") return `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${s}&body=${b}`;
  if (app === "outlook") return `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${s}&body=${b}`;
  if (app === "gmail") return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${s}&body=${b}`;
  if (app === "yahoo") return `https://compose.mail.yahoo.com/?to=${to}&subject=${s}&body=${b}`;
  return `mailto:${site.email}?subject=${s}&body=${b}`;
}

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const test = (name: Field, value: string) => (checks[name]?.(value.trim()) === false ? contact.fields[name][1] : undefined);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const found: Errors = {};
    for (const name of Object.keys(checks) as Field[]) {
      const error = test(name, get(name));
      if (error) found[name] = error;
    }
    setErrors(found);
    const first = (Object.keys(contact.fields) as Field[]).find((name) => found[name]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const lines = (Object.keys(contact.fields) as Field[])
      .map((name) => [contact.fields[name][0], name === "phone" ? `${get("code")} ${get("phone")}` : get(name)])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    const url = composeUrl(get("app"), `${get("interest")} — ${get("company")}`, lines.join("\n"));
    if (url.startsWith("mailto:")) window.location.href = url;
    else window.open(url, "_blank", "noopener");
    setOpened(true);
  };

  /** Clears an error as soon as the field is right again. */
  const recheck = (name: Field, value: string) => {
    if (errors[name] && !test(name, value)) setErrors((old) => ({ ...old, [name]: undefined }));
  };

  const props = (name: Field) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => recheck(name, e.target.value),
    /* Autofill extensions stamp attributes on fields before React hydrates. */
    suppressHydrationWarning: true,
  });
  const label = (name: Field) => <label htmlFor={name} className="caps">{contact.fields[name][0]}</label>;
  const error = (name: Field) =>
    errors[name] && (
      <p className="field__error" id={`${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} className="form" noValidate onSubmit={onSubmit}>
      <div className={"field" + (errors.name ? " field--bad" : "")}>
        {label("name")}
        <input {...props("name")} autoComplete="name" />
        {error("name")}
      </div>
      <div className={"field" + (errors.email ? " field--bad" : "")}>
        {label("email")}
        <input {...props("email")} type="email" autoComplete="email" />
        {error("email")}
      </div>
      <div className={"field" + (errors.phone ? " field--bad" : "")}>
        {label("phone")}
        <div className="field__phone">
          <select name="code" aria-label="Country code" defaultValue="+91" suppressHydrationWarning>
            {contact.codes.map(([country, code]) => (
              <option key={country} value={code}>
                {country} {code}
              </option>
            ))}
          </select>
          <input {...props("phone")} type="tel" autoComplete="tel-national" />
        </div>
        {error("phone")}
      </div>
      <div className={"field" + (errors.company ? " field--bad" : "")}>
        {label("company")}
        <input {...props("company")} autoComplete="organization" />
        {error("company")}
      </div>
      <div className={"field field--wide" + (errors.interest ? " field--bad" : "")}>
        {label("interest")}
        <select {...props("interest")} defaultValue="">
          <option value="" disabled>
            {contact.selectOne}
          </option>
          {contact.interests.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        {error("interest")}
      </div>
      <div className={"field field--wide" + (errors.message ? " field--bad" : "")}>
        {label("message")}
        <textarea {...props("message")} rows={4} placeholder={contact.messageHint} />
      </div>
      <div className="field field--wide">
        <label htmlFor="app" className="caps">{contact.openIn}</label>
        <select id="app" name="app" suppressHydrationWarning>
          {contact.apps.map(([id, name]) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <p className="form__consent">{contact.consent}</p>
      <div className="form__end">
        <button type="submit" className="btn btn--ink" suppressHydrationWarning>
          {contact.submit}
        </button>
        <p className="form__status" role="status">
          {opened && contact.after}
        </p>
      </div>
    </form>
  );
}
