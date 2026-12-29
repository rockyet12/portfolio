import Image from "next/image";
import { withBasePath } from "@/lib/site";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

/** Captura real de un producto dentro de un marco de celular. */
export function Phone({ src, alt, width, height, className = "", priority }: Props) {
  return (
    <div className={`phone ${className}`}>
      <Image
        src={withBasePath(src)}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="block h-full w-full object-cover object-top"
      />
    </div>
  );
}
