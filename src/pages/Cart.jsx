import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function Cart() {
  return (
    <>
      <PageHeader
        title="Votre Panier"
        subtitle="Retrouvez ici le récapitulatif de votre commande."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          Le panier persistant et le calcul des totaux arrivent dans une prochaine étape.
        </p>
      </Container>
    </>
  )
}
