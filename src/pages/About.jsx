import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function About() {
  return (
    <>
      <PageHeader
        title="À propos"
        subtitle="Découvrez l’histoire et les engagements de FoodExpress."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          Cette page est en cours de préparation.
        </p>
      </Container>
    </>
  )
}
