import SectionHeading from './SectionHeading';
import ContactForm from './ContactForm';

const Contact = ({ email, phone }) => (
  <section id="contact" className="scroll-mt-16 bg-surface py-16 dark:bg-surface-dark">
    <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 md:grid-cols-2">
      <div>
        <SectionHeading eyebrow="Contact" title="Let's get in touch" />
        <p className="mb-6 max-w-prose text-lg">
          Have a question, an opportunity, or just want to say hi? Send me a message or reach me directly.
        </p>
        <dl className="grid gap-3">
          <div className="border-l-[6px] border-accent bg-white px-4 py-2 dark:border-accent-soft dark:bg-black">
            <dt className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">Email</dt>
            <dd className="break-all font-semibold"><a href={`mailto:${email}`} className="underline">{email}</a></dd>
          </div>
          <div className="border-l-[6px] border-accent bg-white px-4 py-2 dark:border-accent-soft dark:bg-black">
            <dt className="text-sm font-semibold text-neutral-600 dark:text-neutral-400">Contact number</dt>
            <dd className="font-semibold"><a href={`tel:${phone}`} className="underline">{phone}</a></dd>
          </div>
        </dl>
      </div>
      <div className="md:pt-24">
        <ContactForm recipient={email} />
      </div>
    </div>
  </section>
);

export default Contact;
