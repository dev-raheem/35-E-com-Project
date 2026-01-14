import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen .bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              Welcome to Our Store
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Discover amazing products at unbeatable prices. Your one-stop shop for everything you need.
            </p>
            <button 
              onClick={() => navigate('/products')}
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-400 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon="🚚"
            title="Free Shipping"
            description="On orders over $50"
          />
          <FeatureCard 
            icon="💳"
            title="Secure Payment"
            description="100% secure transactions"
          />
          <FeatureCard 
            icon="🔄"
            title="Easy Returns"
            description="30-day return policy"
          />
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <CategoryCard 
            title="Electronics"
            emoji="📱"
            bgColor="bg-blue-600"
          />
          <CategoryCard 
            title="Fashion"
            emoji="👔"
            bgColor="bg-pink-600"
          />
          <CategoryCard 
            title="Jewelry"
            emoji="💎"
            bgColor="bg-purple-600"
          />
          <CategoryCard 
            title="Accessories"
            emoji="👜"
            bgColor="bg-yellow-600"
          />
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-linear-to-r from-yellow-500 to-orange-500 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl text-gray-800 mb-8">
            Browse our collection of premium products
          </p>
          <button 
            onClick={() => navigate('/products')}
            className="bg-gray-900 hover:bg-gray-800 text-white font-bold text-lg px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            View All Products
          </button>
        </div>
      </div>
    </div>
  )
}

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="bg-gray-700 rounded-xl p-6 text-center hover:bg-gray-600 transition-all duration-300 transform hover:-translate-y-2">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  )
}

const CategoryCard = ({ title, emoji, bgColor }) => {
  return (
    <div className={`${bgColor} rounded-xl p-8 text-center cursor-pointer hover:scale-105 transition-all duration-300 shadow-lg`}>
      <div className="text-6xl mb-3">{emoji}</div>
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
  )
}

export default Home