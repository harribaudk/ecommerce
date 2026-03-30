import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

interface Product {
    id: number
    title: string
    price: number
    image: string
}

function Products() {
    const [products, setProducts] = useState<Product[]>([])
    const { addToCart } = useCart()

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error('Erreur API:', err))
    }, [])

    return (
        <div>
            <div className="mb-8 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Catalogue Produits</h1>
                <p className="text-slate-600 mt-2">Choisissez un article et ajoutez-le rapidement au panier.</p>
                <p className="text-sm text-indigo-600 mt-3 font-medium">
                    {products.length} article{products.length > 1 ? 's' : ''} disponible{products.length > 1 ? 's' : ''}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(product => (
                    <div
                        key={product.id}
                        className="bg-white border border-indigo-100 rounded-2xl overflow-hidden hover:shadow-md transition-all"
                    >
                        <Link to={`/products/${product.id}`}>
                            <div className="aspect-square bg-slate-50 flex items-center justify-center p-6">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-contain scale-95 hover:scale-100 transition-transform"
                                />
                            </div>
                        </Link>
                        <div className="p-5">
                            <Link to={`/products/${product.id}`}>
                                <h3 className="text-base font-semibold text-slate-900 hover:text-indigo-700 mb-3 line-clamp-2 h-12">
                                    {product.title}
                                </h3>
                            </Link>
                            <div className="flex items-center justify-between">
                                <p className="text-2xl font-bold text-indigo-700">
                                    ${product.price.toFixed(2)}
                                </p>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        addToCart({
                                            id: product.id,
                                            title: product.title,
                                            price: product.price,
                                            image: product.image
                                        })
                                    }}
                                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-xl transition-colors"
                                >
                                    + Panier
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Products
