import { PortfolioItem } from "../../types/types";
import { PortfolioMobile } from "./portfolio/./PortfolioMobile";
import { PortfolioDesktop } from "./portfolio/PortfolioDesktop";
// import { infos } from "@data/data";

export default function Portfolio() {
  // Futuramente você pode mapear 'infos' para gerar esse array
  const portfolioItems: PortfolioItem[] = [
    { id: 1, label: "1 (5 cols)", desktopSpan: "md:col-span-5", title: "Project 1", image: "/images/factory.png" },
    { id: 2, label: "2 (4 cols)", desktopSpan: "md:col-span-4", title: "Project 2", image: "/images/factory.png" },
    { id: 3, label: "3 (3 cols)", desktopSpan: "md:col-span-3", title: "Project 3", image: "/images/factory.png" },
    { id: 4, label: "4 (4 cols)", desktopSpan: "md:col-span-4", title: "Project 4" , image: "/images/factory.png"},
    { id: 5, label: "5 (8 cols)", desktopSpan: "md:col-span-8", title: "Project 5" , image: "/images/factory.png"},
  ];

  return (
    <section className="py-16 bg-brand-orange text-black">
      <article className="container mx-auto px-4 max-w-7xl">
        <div className="space-y-6 pb-8">
          <h2 className="text-4xl md:text-6xl font-bold">Lorem Ispulumi</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti
            delectus blanditiis ex obcaecati officiis placeat dolorum nulla t
          </p>
        </div>

        <PortfolioMobile items={portfolioItems} />
        <PortfolioDesktop items={portfolioItems} />
      </article>
    </section>
  );
}
