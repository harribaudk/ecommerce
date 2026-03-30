function Home() {
  return (
    <div className="min-h-[70vh] flex items-center">
      <div className="w-full rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-600 to-violet-600 text-white p-8 sm:p-12 shadow-xl">
        <p className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-sm mb-5">
          Boutique en ligne
        </p>
        <h1 className="text-4xl sm:text-6xl font-bold mb-4">
          Trouvez les produits qu'il vous faut
        </h1>
        <p className="text-base sm:text-xl text-indigo-100 max-w-2xl">
          Parcourez notre catalogue, consultez les détails de chaque article et ajoutez vos favoris au panier en quelques clics.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/products"
            className="px-6 py-3 bg-white text-indigo-700 rounded-xl hover:bg-indigo-50 transition-colors font-semibold"
          >
            Explorer le catalogue
          </a>
          <a
            href="/form"
            className="px-6 py-3 border border-white/40 text-white rounded-xl hover:bg-white/10 transition-colors font-semibold"
          >
            Accéder à mon compte
          </a>
        </div>
      </div>
    </div>
  )
}

export default Home
