import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function Menu() {
  return (
    <>
      <PageHeader
        title="Notre Menu"
        subtitle="Découvrez toutes nos créations, des burgers généreux aux pizzas artisanales."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          Le catalogue complet avec recherche et filtres arrive dans la prochaine étape.
        </p>
      </Container>
    </>
  )
}
