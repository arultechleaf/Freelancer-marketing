import Image from "next/image";

interface Props {
  src: string;
  srcLight?: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}

/** Shows `src` in the dark theme and `srcLight` (if given) in the light theme. */
export default function ThemedImage({ src, srcLight, alt, sizes, priority }: Props) {
  if (!srcLight) return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />;
  return (
    <>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="theme-img--dark" />
      <Image src={srcLight} alt="" fill sizes={sizes} priority={priority} className="theme-img--light" />
    </>
  );
}
