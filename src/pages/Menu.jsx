import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Container from '../components/layout/Container'
import ProductCard from '../components/product/ProductCard'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import PageHeader from '../components/ui/PageHeader'
import { categories } from '../data/categories'
import { products } from '../data/products'
import { normalizeText } from '../utils/text'

const PAGE_SIZE = 6
const DEFAULT_SORT = 'popularite'

const sortOptions = [
  { value: 'popularite', label: 'Popularité' },
  { value: 'prix-asc', label: 'Prix croissant' },
  { value: 'prix-desc', label: 'Prix décroissant' },
  { value: 'nom-asc', label: 'Nom (A → Z)' },
]

const sorters = {
  popularite: null,
  'prix-asc': (a, b) => a.price - b.price,
  'prix-desc': (a, b) => b.price - a.price,
  'nom-asc': (a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }),
}

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawCategory = searchParams.get('categorie') ?? 'all'
  const category = categories.some((item) => item.id === rawCategory) ? rawCategory : 'all'

  const rawSort = searchParams.get('tri') ?? DEFAULT_SORT
  const sort = sortOptions.some((option) => option.value === rawSort) ? rawSort : DEFAULT_SORT

  const query = searchParams.get('q') ?? ''

  const rawVisible = Number(searchParams.get('visible'))
  const visibleCount =
    Number.isFinite(rawVisible) && rawVisible >= PAGE_SIZE ? rawVisible : PAGE_SIZE

  const updateParams = (updates) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        Object.entries(updates).forEach(([key, value]) => {
          if (value === undefined || value === '') {
            next.delete(key)
          } else {
            next.set(key, String(value))
          }
        })
        return next
      },
      { replace: true },
    )
  }

  const resetFilters = () => setSearchParams({}, { replace: true })

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeText(query)
    const sorter = sorters[sort]

    const result = products.filter((product) => {
      const matchesCategory = category === 'all' || product.category === category
      if (!matchesCategory) return false
      if (!normalizedQuery) return true
      const haystack = `${normalizeText(product.name)} ${normalizeText(product.description)}`
      return haystack.includes(normalizedQuery)
    })

    return sorter ? [...result].sort(sorter) : result
  }, [category, query, sort])

  const visibleProducts = filteredProducts.slice(0, visibleCount)
  const remaining = filteredProducts.length - visibleProducts.length
  const hasActiveFilters = query !== '' || category !== 'all' || sort !== DEFAULT_SORT

  const handleSearchChange = (event) => {
    updateParams({ q: event.target.value, visible: undefined })
  }

  const handleCategoryChange = (categoryId) => {
    updateParams({
      categorie: categoryId === 'all' ? undefined : categoryId,
      visible: undefined,
    })
  }

  const handleSortChange = (event) => {
    updateParams({
      tri: event.target.value === DEFAULT_SORT ? undefined : event.target.value,
      visible: undefined,
    })
  }

  const handleShowMore = () => {
    updateParams({ visible: visibleCount + PAGE_SIZE })
  }

  return (
    <>
      <PageHeader
        title="Notre Menu"
        subtitle="Découvrez toutes nos créations, des burgers généreux aux pizzas artisanales."
      />

      <Container className="py-12 lg:py-16">
        <div className="rounded-card border border-slate-100 bg-white p-4 shadow-card sm:p-6">
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label
                htmlFor="menu-search"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Rechercher
              </label>
              <div className="relative">
                <Icon
                  name="search"
                  size={18}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={query}
                  onChange={handleSearchChange}
                  placeholder="Rechercher un plat, un ingrédient..."
                  className="w-full rounded-pill border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => updateParams({ q: undefined, visible: undefined })}
                    aria-label="Effacer la recherche"
                    className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                  >
                    <Icon name="close" size={14} />
                  </button>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="menu-sort"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                Trier par
              </label>
              <select
                id="menu-sort"
                value={sort}
                onChange={handleSortChange}
                className="w-full cursor-pointer rounded-pill border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-48"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5"
            role="group"
            aria-label="Filtrer les plats par catégorie"
          >
            {categories.map((item) => {
              const isActive = category === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(item.id)}
                  className={[
                    'cursor-pointer rounded-pill border px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-brand-500 bg-brand-500 text-white shadow-pill'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-500" aria-live="polite">
            {filteredProducts.length === 0
              ? 'Aucun plat trouvé'
              : `${visibleProducts.length} sur ${filteredProducts.length} ${
                  filteredProducts.length > 1 ? 'plats affichés' : 'plat affiché'
                }`}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer text-sm font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
            >
              Réinitialiser les filtres
            </button>
          ) : null}
        </div>

        {visibleProducts.length > 0 ? (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {remaining > 0 ? (
              <div className="mt-10 flex flex-col items-center gap-2">
                <Button variant="outline" icon="chevronDown" onClick={handleShowMore}>
                  Afficher plus de plats
                </Button>
                <p className="text-xs text-slate-400">
                  Encore {remaining} {remaining > 1 ? 'plats à découvrir' : 'plat à découvrir'}
                </p>
              </div>
            ) : null}
          </>
        ) : (
          <div className="mt-6 flex flex-col items-center rounded-card border border-dashed border-slate-200 bg-slate-50/70 px-6 py-14 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-500">
              <Icon name="search" size={22} />
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold text-slate-900">
              Aucun plat ne correspond à votre recherche
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              {query
                ? `Aucun résultat pour « ${query} ». Essayez un autre mot-clé ou modifiez les filtres.`
                : 'Essayez de modifier la catégorie sélectionnée ou réinitialisez les filtres.'}
            </p>
            <Button variant="outline" className="mt-6" onClick={resetFilters}>
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </Container>
    </>
  )
}
