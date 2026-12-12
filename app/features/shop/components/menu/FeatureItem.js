"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { formatPrice, getPriceRange } from "../../../../lib/format";

/**
 * Producto estrella (hamburguesas): foto grande, nombre enorme y una sola acción.
 * `index` alterna el formato de la foto para romper la monotonía de la lista.
 */
export default function FeatureItem({ item, index = 0, quantityInCart = 0, onAdd, onOpen, priority = false }) {
  const { min } = getPriceRange(item);
  const hasOptions = (item.options?.length || 0) > 1;
  const isUnavailable = item.available === false;
  // "Hamburguesa a lo Pobre" → "Hamburguesa" pequeño + "a lo Pobre" en grande.
  const [prefix, highlight] = item.name.startsWith("Hamburguesa ")
    ? ["Hamburguesa", item.name.slice("Hamburguesa ".length)]
    : [null, item.name];

  return (
    <article aria-labelledby={`item-${item.slug}`} className="reveal">
      <button
        type="button"
        onClick={() => onOpen(item)}
        disabled={isUnavailable}
        className={`group relative block w-full overflow-hidden rounded-[2rem] bg-black ${
          index % 2 === 0 ? "aspect-square sm:aspect-[5/4]" : "aspect-square sm:aspect-[4/3]"
        }`}
        aria-label={`Ver ${item.name}`}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {quantityInCart > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-black/80 px-3 py-1 text-xs font-bold text-bj-yellow backdrop-blur">
            {quantityInCart} en tu pedido
          </span>
        )}
        <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-medium tracking-wider text-neutral-300 backdrop-blur-sm">
          * Imagen referencial
        </span>
      </button>

      {item.popular && (
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-bj-yellow">La más pedida</p>
      )}
      <h3
        id={`item-${item.slug}`}
        className={`font-anton text-5xl uppercase leading-[0.9] text-white sm:text-6xl ${item.popular ? "mt-2" : "mt-6"}`}
      >
        <Link href={`/product/${item.slug}`} className="group/name hover:text-bj-yellow">
          {prefix && (
            <span className="mb-1 block font-sans text-sm font-semibold normal-case tracking-[0.2em] text-neutral-400 group-hover/name:text-bj-yellow">
              {prefix}
            </span>
          )}
          {highlight}
        </Link>
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-400">{item.description}</p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div>
          <p className="font-anton text-3xl text-white">
            {hasOptions && <span className="mr-2 align-middle font-sans text-sm font-semibold text-neutral-400">desde</span>}
            {formatPrice(min)}
          </p>
          {hasOptions && <p className="mt-0.5 text-xs text-neutral-400">Simple o doble</p>}
        </div>
        <button
          type="button"
          onClick={() => onAdd(item)}
          disabled={isUnavailable}
          className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-bj-yellow px-5 text-sm font-black uppercase tracking-wider text-black transition-all hover:scale-[1.03] hover:bg-bj-yellow-hover active:scale-95 disabled:bg-neutral-800 disabled:text-neutral-500"
          aria-label={
            isUnavailable
              ? `${item.name} agotada`
              : hasOptions
                ? `Elegir versión de ${item.name}`
                : `Agregar ${item.name}`
          }
        >
          <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
          {isUnavailable ? "Agotada" : hasOptions ? "Elegir" : "Agregar"}
        </button>
      </div>
    </article>
  );
}
