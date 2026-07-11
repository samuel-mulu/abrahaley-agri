import { ProductCard } from '../cards'
import { COLORS, PRODUCTS } from '@/lib/constants'

const PRODUCT_DETAILS = [
  {
    name: 'Sesame',
    image: '/products/sesame.png',
    description: 'Premium sesame from Gambela, Humera, and Wollega regions. High quality for food and cosmetic industries.',
    certifications: ['Export Quality', 'Certified'],
    varieties: ['Gambela', 'Humera', 'Wollega'],
  },
  {
    name: 'Cotton',
    image: '/products/cotton.png',
    description: 'Long staple cotton with superior fiber quality and strength for textile production.',
    certifications: ['Export Quality', 'Premium Grade'],
    varieties: ['Long Staple'],
  },
  {
    name: 'Maize',
    image: '/products/maize.png',
    description: 'High-quality maize varieties suitable for food production and animal feed.',
    certifications: ['Export Quality', 'Certified'],
    varieties: ['Yellow', 'White'],
  },
  {
    name: 'Soybeans',
    image: '/products/soybeans.png',
    description: 'Non-GMO soybeans for protein-rich food production and oil extraction.',
    certifications: ['Non-GMO', 'Export Quality'],
    varieties: ['Non-GMO'],
  },
  {
    name: 'Chickpeas',
    image: '/products/chickpeas.png',
    description: 'Premium chickpea varieties for global culinary and nutritional needs.',
    certifications: ['Export Quality', 'Certified'],
    varieties: ['Kabuli', 'Desi'],
  },
  {
    name: 'Sorghum',
    image: '/products/sorghum.png',
    description: 'Nutritious sorghum varieties for food and beverage production.',
    certifications: ['Export Quality', 'Certified'],
    varieties: ['White', 'Red'],
  },
]

export default function ProductsSection() {
  return (
    <section id="products" style={{ backgroundColor: COLORS.card }} className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: COLORS.primary }}
          >
            Our Premium Products
          </h2>
          <p className="text-lg" style={{ color: COLORS.muted }}>
            Sustainable, certified, and of the highest quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCT_DETAILS.map((product, index) => (
            <div key={index} style={{ animation: `fadeInUp 0.6s ease-out forwards`, animationDelay: `${index * 0.1}s` }}>
              <ProductCard
                name={product.name}
                image={product.image}
                description={product.description}
                certifications={product.certifications}
              />
              {product.varieties && (
                <div className="mt-3 px-4 py-2 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold mb-1" style={{ color: COLORS.primary }}>Varieties:</p>
                  <div className="flex flex-wrap gap-1">
                    {product.varieties.map((variety) => (
                      <span key={variety} className="inline-block px-2 py-1 text-xs rounded" style={{ backgroundColor: COLORS.background, color: COLORS.primary }}>
                        {variety}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* All Products Overview */}
        <div className="mt-16 pt-16 border-t" style={{ borderColor: COLORS.border }}>
          <h3
            className="text-2xl font-bold mb-8 text-center"
            style={{ color: COLORS.primary }}
          >
            Our Product Range
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PRODUCT_DETAILS.map((product) => (
              <div
                key={product.name}
                className="p-4 rounded-lg text-center transition-all hover-lift"
                style={{
                  backgroundColor: COLORS.background,
                  color: COLORS.foreground,
                }}
              >
                <p className="font-semibold">{product.name}</p>
                {product.varieties && (
                  <p className="text-sm mt-2" style={{ color: COLORS.foreground }}>
                    {product.varieties.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
