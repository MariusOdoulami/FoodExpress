import Container from '../components/layout/Container'
import PageHeader from '../components/ui/PageHeader'

export default function Checkout() {
  return (
    <>
      <PageHeader
        title="Paiement Sécurisé"
        subtitle="Veuillez vérifier votre commande et saisir vos informations."
      />
      <Container className="py-12 lg:py-16">
        <p className="text-sm leading-relaxed text-slate-500">
          Le formulaire de livraison (frais selon la zone) et le paiement Mobile Money via Kkiapay
          (Moov Money, MTN MoMo, Celtiis) seront intégrés dans une prochaine étape.
        </p>
      </Container>
    </>
  )
}
