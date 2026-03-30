import { useState } from 'react'

function FormPage() {
  const [isSignup, setIsSignup] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        throw new Error('Email invalide')
      }

      if (formData.password.length < 6) {
        throw new Error('Le mot de passe doit contenir au moins 6 caractères')
      }

      if (isSignup) {
        if (!formData.username || formData.username.length < 3) {
          throw new Error('Le nom d\'utilisateur doit contenir au moins 3 caractères')
        }
        if (formData.password !== formData.confirmPassword) {
          throw new Error('Les mots de passe ne correspondent pas')
        }
      }

    
      const sanitizedData = {
        email: formData.email.trim().toLowerCase(),
        username: isSignup ? formData.username.trim() : undefined,
        password: formData.password
      }

      
      const endpoint = isSignup ? '/api/signup' : '/api/login'

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(sanitizedData)
      })

      if (!response.ok) {
        throw new Error('Erreur lors de la requête')
      }

      const data = await response.json()
      console.log('Réponse API:', data)

      

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue')
      console.error('Erreur:', err)
    } finally {
      setLoading(false)
    }
  }

  const toggleMode = () => {
    setIsSignup(!isSignup)
    setFormData({ email: '', username: '', password: '', confirmPassword: '' })
    setError('')
  }

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-slate-900 to-indigo-700 text-white p-8 shadow-lg">
          <p className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
            E-Commerce
          </p>
          <h1 className="text-3xl font-bold mt-4 mb-3">
            {isSignup ? 'Créez votre compte' : 'Bon retour parmi nous'}
          </h1>
          <p className="text-indigo-100 text-sm leading-relaxed">
            {isSignup
              ? 'Inscrivez-vous pour suivre vos commandes, enregistrer vos produits preferes et finaliser vos achats plus rapidement.'
              : 'Connectez-vous pour retrouver votre panier, gerer vos commandes et continuer vos achats en toute simplicite.'}
          </p>
          <div className="mt-8 space-y-2 text-sm text-indigo-100">
            <p>• Interface simple et rapide</p>
            <p>• Parcours commande fluide</p>
            <p>• Accès à votre espace personnel</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-indigo-100 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-2 text-slate-900">
            {isSignup ? 'Inscription' : 'Connexion'}
          </h2>
          <p className="text-sm text-slate-500 mb-8">
            {isSignup ? 'Remplissez les informations ci-dessous.' : 'Entrez vos identifiants pour continuer.'}
          </p>

          <div className="mb-6">
            <label className="block text-slate-700 text-sm font-medium mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              placeholder="votre@email.com"
              required
            />
          </div>

          {isSignup && (
            <div className="mb-6">
              <label className="block text-slate-700 text-sm font-medium mb-2" htmlFor="username">
                Nom d'utilisateur
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                placeholder="Votre nom d'utilisateur"
                required
              />
            </div>
          )}

          <div className="mb-6">
            <label className="block text-slate-700 text-sm font-medium mb-2" htmlFor="password">
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              placeholder="********"
              required
            />
          </div>

          {isSignup && (
            <div className="mb-6">
              <label className="block text-slate-700 text-sm font-medium mb-2" htmlFor="confirmPassword">
                Confirmer le mot de passe
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
                placeholder="********"
                required
              />
            </div>
          )}

          {!isSignup && (
            <div className="flex items-center justify-between mb-8">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2 rounded border-slate-300 accent-slate-900" />
                <span className="text-sm text-slate-600">Se souvenir de moi</span>
              </label>
              <a href="#" className="text-sm text-slate-700 hover:text-slate-900">
                Mot de passe oublié?
              </a>
            </div>
          )}

          {error && (
            <div className={`bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm ${isSignup ? 'mt-8' : 'mt-6'}`}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors ${isSignup && !error ? 'mt-8' : error ? 'mt-4' : ''}`}
          >
            {loading ? "Chargement..." : (isSignup ? "S'inscrire" : "Se connecter")}
          </button>

          <p className="text-center text-slate-600 text-sm mt-6">
            {isSignup ? "Déjà un compte?" : "Pas encore de compte?"}{' '}
            <button
              type="button"
              onClick={toggleMode}
              className="text-slate-900 hover:text-slate-700 font-medium"
            >
              {isSignup ? "Se connecter" : "S'inscrire"}
            </button>
          </p>
        </form>
      </div>
    </div>
  )
}

export default FormPage
