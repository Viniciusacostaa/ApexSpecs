import Image from "next/image";
import type { Vehicle, VehicleSlide } from "@/data/types";
import { brandName } from "@/data/catalog";
import CarRender from "./CarRender";

/** Aerofólio fixo nas versões focadas em pista. */
export const hasWing = (v: Vehicle) => /GT3|GT4|\bRS\b|STO|Black Series|\bCS\b/.test(v.model);

/**
 * Props do next/image para fotos locais (com blur) ou links externos.
 * Links externos são carregados direto da origem (`unoptimized`): já apontam para uma versão de 1920 px.
 */
export const photoProps = (src: NonNullable<VehicleSlide["src"]>) =>
  typeof src === "string" ? { src, unoptimized: true } : { src, placeholder: "blur" as const };

/**
 * Exibe a fotografia principal do veículo ou, na falta dela,
 * o render de estúdio vetorial na cor de pintura cadastrada.
 */
export default function VehicleVisual({
  vehicle,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
  className = "",
  paint,
  showTag = true,
}: {
  vehicle: Vehicle;
  sizes?: string;
  priority?: boolean;
  className?: string;
  paint?: string;
  showTag?: boolean;
}) {
  const slide = vehicle.slides.find((s) => s.src);
  const photo = slide?.src;
  const name = `${brandName(vehicle.brand)} ${vehicle.model}`;
  const color = paint ?? vehicle.paint;

  return (
    <div className={`stage ${className}`} style={{ "--paint": color } as React.CSSProperties}>
      {photo ? (
        <div className="stage-photo">
          <Image {...photoProps(photo)} alt={slide?.alt ?? name} fill sizes={sizes} priority={priority} />
          {slide?.credit && <span className="stage-credit">Foto: {slide.credit}</span>}
        </div>
      ) : (
        <>
          <div className="stage-car">
            <CarRender body={vehicle.body} paint={color} wing={hasWing(vehicle)} label={`Render de estúdio ilustrativo do ${name}`} />
          </div>
          {showTag && <span className="stage-tag">Render ilustrativo</span>}
        </>
      )}
    </div>
  );
}
