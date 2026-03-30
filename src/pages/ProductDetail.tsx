import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Erreur API:', err)
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="text-xl text-slate-600">Chargement...</div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Produit introuvable</h1>
        <Link to="/products" className="text-slate-700 hover:underline">
          Retour aux produits
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link to="/products" className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-6 font-medium">
        ← Retour aux produits
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-indigo-100 rounded-2xl p-8 flex items-center justify-center shadow-sm min-h-[420px]">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain scale-95 hover:scale-100 transition-transform"
          />
        </div>

        <div className="flex flex-col gap-5">
          <div className="bg-white border border-indigo-100 rounded-2xl p-6 shadow-sm">
            <div className="text-sm text-indigo-600 uppercase tracking-wide mb-2">
              {product.category}
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-5">
              {product.title}
            </h1>

            <div className="flex items-center gap-3 flex-wrap">
              <div className="text-4xl font-bold text-indigo-700">
                ${product.price.toFixed(2)}
              </div>
              <div className="px-3 py-1 rounded-full bg-slate-100 text-sm text-slate-700">
                ⭐ {product.rating.rate} ({product.rating.count} avis)
              </div>
            </div>
          </div>

          <div className="bg-white border border-indigo-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Description</h2>
            <p className="text-slate-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          <button
            onClick={() => {
              addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image
              })
              setAdded(true)
              setTimeout(() => setAdded(false), 2000)
            }}
            className="w-full px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors"
          >
            {added ? "✓ Ajouté au panier" : "Ajouter au panier"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
