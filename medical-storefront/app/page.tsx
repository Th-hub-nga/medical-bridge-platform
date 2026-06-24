import Navbar from "./components/navbar"
import AddToCartButton from "./components/AddToCartButton" // IMPORT THE BUTTON HERE

async function getProducts() {
  try {
    const res = await fetch("http://localhost:9000/store/products", {
      headers: {
        "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
      },
      next: { revalidate: 60 },
    })
    if (!res.ok) return []
    const data = await res.json()
    return data.products || []
  } catch (error) {
    console.error("Failed to fetch medical products:", error)
    return []
  }
}

export default async function Home() {
  const products = await getProducts()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="border-b border-slate-200 pb-5 mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Clinical Products</h1>
          <p className="mt-2 text-sm text-slate-500">
            Browse verified, high-specification equipment and supplies for hospital distribution.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
            <h3 className="mt-2 text-sm font-semibold text-slate-900">No medical products found</h3>
            <p className="mt-1 text-sm text-slate-500">Make sure your products are published to your Default Sales Channel in Medusa Admin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
            {products.map((product: any) => (
              <div key={product.id} className="group relative bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
                <div className="aspect-h-1 aspect-w-1 w-full bg-slate-100 group-hover:opacity-75 lg:h-64 flex items-center justify-center p-4">
                  {product.thumbnail ? (
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain object-center"
                    />
                  ) : (
                    <div className="text-slate-400 font-medium text-xs bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-md">
                      No Image Available
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center rounded-md bg-teal-50 px-2 py-1 text-xs font-medium text-teal-700 ring-1 ring-inset ring-teal-600/20 mb-2">
                      {product.subtitle || "Medical Supply"}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500 line-clamp-2">
                      {product.description || "No full technical specifications provided."}
                    </p>
                  </div>
                  
                  <div>
                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-sm font-medium text-slate-400">Status</span>
                      <span className="inline-flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        In Stock
                      </span>
                    </div>

                    {/* DROP THE INTERACTIVE BUTTON RIGHT HERE */}
                    <AddToCartButton variants={product.variants} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}