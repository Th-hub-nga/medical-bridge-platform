import { notFound } from "next/navigation"

async function getProduct(id: string) {
  try {
    const res = await fetch(`http://localhost:9000/store/products/${id}`, {
      next: { revalidate: 60 }
    })
    if (!res.ok) return null
    const data = await res.json()
    return data.product
  } catch (error) {
    console.error("Failed to fetch product:", error)
    return null
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12 lg:max-w-7xl lg:px-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {product.title}
        </h1>
        <p className="mt-4 text-sm text-slate-600">{product.description || "No description provided."}</p>
        <div className="mt-6">
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">
            In Stock
          </span>
        </div>
      </div>
    </div>
  )
}