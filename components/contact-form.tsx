'use client';

import { useForm } from 'react-hook-form';

type FormValues = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<FormValues>();

  const onSubmit = async (values: FormValues) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values)
    });
    if (response.ok) {
      reset();
      alert('Message sent successfully.');
    } else {
      alert('Something went wrong.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="soft-card space-y-4 p-6 md:p-8">
      <div>
        <label className="mb-2 block text-sm text-ink/70 dark:text-white/70">Name</label>
        <input {...register('name', { required: true })} className="field-input" />
      </div>
      <div>
        <label className="mb-2 block text-sm text-ink/70 dark:text-white/70">Email</label>
        <input type="email" {...register('email', { required: true })} className="field-input" />
      </div>
      <div>
        <label className="mb-2 block text-sm text-ink/70 dark:text-white/70">Project Type</label>
        <input {...register('projectType', { required: true })} className="field-input" />
      </div>
      <div>
        <label className="mb-2 block text-sm text-ink/70 dark:text-white/70">Message</label>
        <textarea rows={6} {...register('message', { required: true })} className="field-input resize-none" />
      </div>
      <button disabled={isSubmitting} className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 text-sm text-cream disabled:opacity-70 dark:bg-rose dark:text-ink">
        {isSubmitting ? 'Sending…' : 'Send Inquiry'}
      </button>
    </form>
  );
}
