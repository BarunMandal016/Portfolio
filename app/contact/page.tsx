import ContactForm from "@/components/ContactForm"

export default function ContactPage() {
  return (
    <section className="px-6 flex flex-col space-y-6 max-w-5xl w-full py-10">
      <div className="animate-fade-up motion-reduce:animate-none">
        <h1 className="section-title">Get In Touch</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl">
          Have a project idea, question, or just want to say hello? Fill out the
          form below and I&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <div className="animate-fade-up [animation-delay:150ms] motion-reduce:animate-none max-w-3xl">
        <ContactForm />
      </div>
    </section>
  )
}
