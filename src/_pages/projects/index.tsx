import { useState } from "react";
import AllProjectCard from "../../_components/ui/cards/AllProjectCard";
import {
  getProjectCategories,
  getProjectsByFilter,
  type ProjectFilter,
} from "../../data/project";
import { getProjectPath, ROUTES } from "../../routes";
import Button from "../../_components/ui/Button";
import EmptyState from "../../_components/ui/others/EmptyState";
import { Link } from "react-router-dom";
import { LiquidHoverButton } from "../../_components/ui/LiquidHover";
import FilterReveal from "../../_components/ui/for-animation/FilterReveal";
import { useLocale } from "../../lib/i18n";
import { getUi } from "../../locales/ui";

export default function ProjectsPage() {
  const locale = useLocale();
  const t = getUi(locale).projectsPage;
  const filters: ReadonlyArray<{ label: string; value: ProjectFilter }> = [
    { label: t.filterAll, value: "all" },
    ...getProjectCategories().map((category) => ({
      label: category,
      value: category,
    })),
  ];
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const filteredProjects = getProjectsByFilter(activeFilter, locale);

  return (
    <section className="w-full bg-background min-h-screen">
      <div className="max-w-350 mx-auto px-6 pt-12 pb-24 mb-0 lg:mb-24">
        <div className="mx-auto w-full max-w-6xl">
          {/* Title */}
          <h1 className="text-foreground text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-10">
            {t.title}
          </h1>

          {/* Filters */}
          <div className="flex items-center justify-center">
            <div className="flex flex-wrap gap-4 md:gap-3 mb-14">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.value;

                return (
                  <LiquidHoverButton
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    active={isActive}
                    aria-pressed={isActive}
                    className={`
                   px-4 lg:px-8 py-2 md:py-2.5 text-lg md:text-xl font-medium cursor-pointer rounded-full border-2 border-foreground
                  ${
                    isActive
                      ? "bg-primary text-foreground"
                      : "bg-transparent text-foreground"
                  }
                `}
                  >
                    {filter.label}
                  </LiquidHoverButton>
                );
              })}
            </div>
          </div>

          {/* Grille : lecture de gauche à droite, dans l'ordre du champ `order` */}
          <p role="status" aria-live="polite" className="sr-only">
            {filteredProjects.length > 0
              ? t.resultsCount.replace(
                  "{count}",
                  String(filteredProjects.length),
                )
              : ""}
          </p>
          {filteredProjects.length === 0 ? (
            <FilterReveal
              filterKey={activeFilter}
              className="mx-auto max-w-4xl"
            >
              <EmptyState
                title={t.emptyTitle}
                description={t.emptyDescription}
                actionLabel={t.emptyReset}
                onAction={() => setActiveFilter("all")}
              />
            </FilterReveal>
          ) : (
            <FilterReveal
              filterKey={activeFilter}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-6 mx-auto max-w-4xl"
            >
              {filteredProjects.map((project) => (
                <AllProjectCard
                  key={project.slug}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  imageSrc={project.imageSrc}
                  imageHeight={project.imageHeight}
                  href={getProjectPath(project.slug)}
                />
              ))}
            </FilterReveal>
          )}
          <div className="mt-24 text-center">
            <Link to={ROUTES.CONTACT} className="mt-8 inline-flex">
              <Button className="px-8 py-4 text-xl lg:text-2xl font-medium bg-primary border-2 border-foreground text-foreground">
                {t.cta}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
