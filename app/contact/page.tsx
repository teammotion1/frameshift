import { ContactForm } from '@/components/contact-form';
import { FAQ } from '@/components/faq';
import { siteConfig } from '@/lib/site';

export default function ContactPage() {
  return (
    <main className="section-shell">
      <div className="content-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="font-heading text-5xl text-ink dark:text-white">Let’s build your next motion system.</h1>
          <p className="mt-4 text-ink/72 dark:text-white/72">
            Share your timeline, target platform, and whether you need a fresh template, conversion, or subtitle styling workflow.
          </p>
          <div className="mt-8 space-y-2 text-ink/72 dark:text-white/72">
            <p>Email: {siteConfig.email}</p>
            <p>Telegram: @softmotion</p>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="content-shell mt-12">
        <FAQ />
      </div>
    </main>
  );
}
