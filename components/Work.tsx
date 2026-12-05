import Link from "next/link";
import Image, { type ImageProps } from "next/image";

export default function Work({
  href,
  image,
  name,
  tags
}: {
  href?: string;
  image: ImageProps["src"];
  name: string;
  tags: string[];
}) {
  return href ? (
    <Link href={href} title={name} target={"_blank"}>
      <div
        className={
          "bg-card relative max-w-full h-full aspect-square rounded-2xl"
        }
      >
        <Image
          src={image}
          alt={name}
          className={"h-full w-full object-contain p-8 sm:p-16"}
          sizes={"(max-width: 640px) 100vw, 626px"}
        />
        <div
          className={
            "absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background"
          }
        />
        <div
          className={
            "absolute bg-transparent top-0 flex flex-col justify-end h-full p-4"
          }
        >
          <p className={"text-accent-foreground font-semibold"}>{name}</p>
          <p className={"line-clamp-1"}>
            {tags.map((tag: string, index: number) => (
              <span key={index}>
                {tag}
                {index < tags.length - 1 && <span> &middot; </span>}
              </span>
            ))}
          </p>
        </div>
      </div>
    </Link>
  ) : (
    <div
      className={"bg-card relative max-w-full h-full aspect-square rounded-2xl"}
    >
      <Image
        src={image}
        alt={name}
        className={"h-full w-full object-contain p-8 sm:p-16"}
        sizes={"(max-width: 640px) 100vw, 626px"}
      />
      <div
        className={
          "absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background"
        }
      />
      <div
        className={
          "absolute bg-transparent top-0 flex flex-col justify-end h-full p-4"
        }
      >
        <p className={"text-accent-foreground font-semibold"}>{name}</p>
        <p className={"line-clamp-1"}>
          {tags.map((tag: string, index: number) => (
            <span key={index}>
              {tag}
              {index < tags.length - 1 && <span> &middot; </span>}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
