import Container from '../layout/Container'

export default function PageHeader({ title, subtitle }) {
  return (
    <section className="border-b border-slate-100 bg-slate-50/70">
      <Container className="py-12 lg:py-16">
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </Container>
    </section>
  )
}
