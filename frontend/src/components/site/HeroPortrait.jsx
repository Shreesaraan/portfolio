import { publicAsset } from "@/lib/publicAsset";

export const HeroPortrait = () => (
  <figure className="relative mx-auto w-full max-w-[430px]">
    <img
      src={publicAsset("Port_home_shree.png")}
      alt="Portrait of Shree"
      style={{
        WebkitMaskImage: "radial-gradient(ellipse 78% 86% at 50% 46%, #000 67%, transparent 100%)",
        maskImage: "radial-gradient(ellipse 78% 86% at 50% 46%, #000 67%, transparent 100%)",
      }}
      className="relative aspect-[4/5] w-full rounded-[2rem] object-cover"
    />
  </figure>
);
