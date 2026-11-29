import type { ReactNode } from 'react';

export interface ReferenceData {
  citation: ReactNode;
  url?: string;
  linkText?: string;
  consultedDate?: string;
  request: string;
  reason: string;
}

interface ReferenceCardProps {
  title?: string;
  reference: ReferenceData;
  imageSrc: string;
  imageLabel: string;
  imageAspect?: string;
}

export default function ReferenceCard({
  title,
  reference,
  imageSrc,
  imageLabel,
  imageAspect = 'aspect-[3/4]',
}: ReferenceCardProps) {
  return (
    <article className="flex flex-col gap-8 md:flex-row md:items-start">
      {/* L'image sur le côté (largeur fixe sur grand écran) */}
      <div className={`w-full shrink-0 md:w-64 ${imageAspect}`}>
        <img
          src={imageSrc}
          alt={imageLabel}
          className="h-full w-full object-contain object-left-top"
        />
      </div>

      {/* Le texte à droite */}
      <div className="flex-1 space-y-4 text-[17px] font-light leading-relaxed text-neutral-800">
        {title && (
          <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            {title}
          </h3>
        )}
        <p>
          <strong className="font-semibold">Référence bibliographique :</strong>
          <br />
          {reference.citation}
          {reference.url && (
            <>
              {' '}
              Disponible à l&apos;adresse :{' '}
              <a
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words text-blue-600 underline hover:text-blue-800"
              >
                {reference.linkText || reference.url}
              </a>
              {reference.consultedDate ? ` [consulté le ${reference.consultedDate}].` : '.'}
            </>
          )}
        </p>
        <p>
          <strong className="font-semibold">Requête :</strong> {reference.request}
        </p>
        <p>
          <strong className="font-semibold">Motif du choix :</strong> {reference.reason}
        </p>
      </div>
    </article>
  );
}