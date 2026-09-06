import Image from 'next/image'

export type Product = {
  id: string
  name: string
  image: string
  category: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-kool-accent/40 hover:bg-white/[0.07] hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6),0_0_40px_-12px_rgba(51,177,255,0.25)]">
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-white/[0.10] to-white/[0.02]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="border-t border-white/10 p-4">
        <div className="font-medium text-white">{product.name}</div>
        <div className="mt-1 text-xs uppercase tracking-wide text-kool-mut">{product.category}</div>
      </div>
    </div>
  )
}
