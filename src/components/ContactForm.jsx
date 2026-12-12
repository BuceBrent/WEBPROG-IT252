import { useState } from 'react';

const emptyForm = { name: '', email: '', message: '' };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!email.trim()) errors.email = 'Please enter your email.';
  else if (!emailPattern.test(email)) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.';
  return errors;
};

const inputClass = (hasError) =>
  `min-h-11 w-full rounded border-2 bg-white p-2 font-normal dark:bg-black ${
    hasError ? 'border-red-700 dark:border-red-400' : 'border-black dark:border-white'
  }`;

// Controlled form: React state is the single source of truth for every field.
const ContactForm = ({ recipient }) => {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = validate(form);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSent(false);
  };
  const handleBlur = (e) => setTouched((prev) => ({ ...prev, [e.target.name]: true }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length > 0) return;

    // No backend: opens the visitor's email app with the message filled in.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(emptyForm);
    setTouched({});
  };

  const fields = [
    { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      {fields.map(({ name, label, type, autoComplete }) => (
        <label key={name} className="grid gap-1 font-semibold">
          {label}
          <input
            type={type}
            name={name}
            value={form[name]}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete={autoComplete}
            aria-invalid={touched[name] && !!errors[name]}
            aria-describedby={`${name}-error`}
            className={inputClass(touched[name] && errors[name])}
          />
          <span id={`${name}-error`} className="min-h-5 text-sm font-semibold text-red-700 dark:text-red-400">
            {touched[name] && errors[name]}
          </span>
        </label>
      ))}
      <label className="grid gap-1 font-semibold">
        Message
        <textarea
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.message && !!errors.message}
          aria-describedby="message-error"
          className={inputClass(touched.message && errors.message)}
        />
        <span id="message-error" className="min-h-5 text-sm font-semibold text-red-700 dark:text-red-400">
          {touched.message && errors.message}
        </span>
      </label>
      <button
        type="submit"
        className="min-h-11 cursor-pointer justify-self-start rounded border-2 border-accent bg-accent px-6 font-semibold text-white dark:border-accent-soft dark:bg-accent-soft dark:text-black"
      >
        Send message
      </button>
      {sent && <p role="status" className="font-semibold text-accent dark:text-accent-soft">Thanks! Your email app should open with the message ready to send.</p>}
    </form>
  );
};

export default ContactForm;
