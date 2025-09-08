import Link from "next/link";
import { IconBrandWhatsapp, IconArrowRight } from "@tabler/icons-react";

interface ProductSectionProps {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  primaryCTA: {
    text: string;
    href: string;
    onClick?: () => void;
  };
  secondaryCTA?: {
    text: string;
    href: string;
    icon?: React.ReactNode;
    external?: boolean;
    onClick?: () => void;
  };
  image: {
    src: string;
    alt: string;
  };
  backgroundColor?: string;
  imagePosition?: "left" | "right";
  className?: string;
}

export function ProductSection({
  title,
  subtitle,
  description,
  tags,
  primaryCTA,
  secondaryCTA,
  image,
  backgroundColor = "bg-white",
  imagePosition = "right",
  className = "",
}: ProductSectionProps) {
  const contentSection = (
    <div className="flex flex-col justify-center text-left h-full">
      {/* Title */}
      <h2 className="text-3xl font-bold text-[var(--color-primary-purple)] sm:text-4xl mb-4">
        {title}
      </h2>

      {/* Subtitle */}
      <h3 className="text-xl font-medium text-[var(--color-primary-gray)] mb-4">
        {subtitle}
      </h3>

      {/* Description */}
      <div className="mb-8">
        <p className="text-lg text-[var(--color-primary-purple)]/80 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Tags/Bubbles */}
      <div className="flex flex-wrap gap-3 mb-8">
        {tags.map((tag, index) => (
          <div
            key={index}
            className="inline-flex items-center rounded-full border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-salmon)] px-4 py-2 text-sm font-semibold text-[var(--color-primary-purple)]"
          >
            {tag}
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <Link
          href={primaryCTA.href}
          onClick={primaryCTA.onClick}
          className="flex cursor-pointer items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-[var(--color-primary-red)] text-white font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
        >
          <IconArrowRight size={24} />
          {primaryCTA.text}
        </Link>
        
        {secondaryCTA && (
          <Link
            href={secondaryCTA.href}
            target={secondaryCTA.external ? "_blank" : undefined}
            rel={secondaryCTA.external ? "noopener noreferrer" : undefined}
            onClick={secondaryCTA.onClick}
            className="flex cursor-pointer items-center justify-center gap-3 border-2 border-[var(--color-primary-purple)] bg-white text-[var(--color-primary-purple)] font-bold text-lg py-4 px-6 shadow-[4px_4px_0_0_var(--color-primary-purple)] transition-all duration-200 ease-out hover:-translate-x-[3px] hover:-translate-y-[3px] hover:scale-[1.02] hover:shadow-[7px_7px_0_0_var(--color-primary-purple)] active:translate-x-[1px] active:translate-y-[1px] active:scale-[0.98] active:shadow-[3px_3px_0_0_var(--color-primary-purple)]"
          >
            {secondaryCTA.icon && secondaryCTA.icon}
            {secondaryCTA.text}
          </Link>
        )}
      </div>
    </div>
  );

  const imageSection = (
    <div>
      <div className="mb-8">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-auto rounded-2xl"
        />
      </div>
    </div>
  );

  return (
    <section className={`px-4 py-28 sm:py-36 sm:px-6 lg:px-8 ${backgroundColor} ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {imagePosition === "left" ? (
            <>
              {imageSection}
              {contentSection}
            </>
          ) : (
            <>
              {contentSection}
              {imageSection}
            </>
          )}
        </div>
      </div>
    </section>
  );
}