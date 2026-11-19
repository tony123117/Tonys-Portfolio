"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiCheck, FiExternalLink, FiGithub } from "react-icons/fi";
import {
  EXPERIMENTS,
  PROFILE,
  PROJECTS,
  SCHOOL_COLLECTION,
  SCHOOL_WEBSITES,
  type Experiment,
  type Project,
  type ProjectLink,
  type SchoolWebsite,
} from "@/lib/data";
import { DeviceMockup } from "@/components/device-mockup";
import { SectionHeading, Reveal, Stagger, StaggerItem, Chip } from "@/components/primitives";
import { cn } from "@/lib/utils";

const LINK_ICON = {
  live: FiExternalLink,
  demo: FiArrowUpRight,
  code: FiGithub,
} as const;

function ProjectLinks({
  links,
  className,
  compact = false,
}: {
  links: readonly ProjectLink[];
  className?: string;
  compact?: boolean;
}) {
  if (links.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map((link, i) => {
        const Icon = LINK_ICON[link.type];
        const primary = i === 0;

        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className={cn(
              "group/link inline-flex items-center gap-2 rounded-full border font-medium transition-colors duration-300",
              compact ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs",
              primary
                ? "border-ink bg-ink text-white hover:border-night-soft hover:bg-night-soft"
                : "border-smoke bg-paper text-ink-soft hover:border-ink hover:text-ink"
            )}
          >
            <Icon size={compact ? 12 : 13} />
            {link.label}
            <FiArrowUpRight
              size={11}
              className="opacity-60 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        );
      })}
    </div>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  const items = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Status", value: project.status },
  ];

  return (
    <div className="mt-8 grid gap-3 border-y border-smoke py-5 sm:grid-cols-3 sm:gap-6 sm:py-6">
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline justify-between gap-4 sm:block">
          <span className="label block">{item.label}</span>
          <span className="text-right text-[13px] font-medium leading-snug text-ink sm:mt-1.5 sm:block sm:text-left">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectNotes({ notes }: { notes: readonly string[] }) {
  return (
    <div className="mt-6">
      <span className="label mb-3 block">Project notes</span>
      <ul className="flex flex-col gap-2.5">
        {notes.map((note) => (
          <li key={note} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink text-white">
              <FiCheck size={9} strokeWidth={3} />
            </span>
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;

  return (
    <article
      id={project.id}
      className="rounded-3xl border border-smoke bg-surface px-5 py-10 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:px-10 sm:py-14 lg:px-14"
    >
      <Stagger
        gap={0.08}
        className={cn(
          "grid items-center gap-12 lg:grid-cols-12 lg:gap-14",
          flip && "lg:[&>*:first-child]:order-2"
        )}
      >
        <StaggerItem className="lg:col-span-6">
          <Reveal>
            <div className="group relative flex items-center justify-center py-6 sm:py-8">
              <div className="relative transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <DeviceMockup device={project.device} variant={project.mockup} />
              </div>
            </div>
          </Reveal>
        </StaggerItem>

        <div className="lg:col-span-6">
          <StaggerItem>
            <div className="flex flex-wrap items-center gap-3">
              <Chip>{project.category}</Chip>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Project {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <h3 className="mt-5 text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {project.name}
            </h3>
            <p className="serif-accent mt-1 text-xl text-graphite">{project.tagline}</p>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-graphite">
              {project.description}
            </p>
          </StaggerItem>

          <StaggerItem>
            <ProjectMeta project={project} />
          </StaggerItem>

          {project.notes && project.notes.length > 0 && (
            <StaggerItem>
              <ProjectNotes notes={project.notes} />
            </StaggerItem>
          )}

          <StaggerItem>
            <div className="mt-7 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-smoke bg-paper px-3 py-1 text-[11px] font-medium text-ink-soft"
                >
                  {tech}
                </span>
              ))}
            </div>
          </StaggerItem>

          {project.links && project.links.length > 0 && (
            <StaggerItem>
              <ProjectLinks links={project.links} className="mt-7" />
            </StaggerItem>
          )}

          {project.linkNote && (
            <StaggerItem>
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {project.linkNote}
              </p>
            </StaggerItem>
          )}
        </div>
      </Stagger>
    </article>
  );
}

function SchoolCard({ school, index }: { school: SchoolWebsite; index: number }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-smoke bg-surface p-5 shadow-soft transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lift sm:p-6">
      <div className="flex items-center justify-between">
        <span className="label">{String(index + 1).padStart(2, "0")}</span>
        <FiArrowUpRight
          size={14}
          className="text-mist transition-colors duration-300 group-hover:text-ink"
        />
      </div>
      <h4 className="mt-4 text-base font-medium tracking-tight text-ink sm:text-lg">
        {school.name}
      </h4>
      <p className="mt-2 flex-1 text-[13px] leading-relaxed text-graphite">{school.description}</p>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
        {school.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="group/link inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            <span className="link-underline">{link.label}</span>
            <FiArrowUpRight
              size={11}
              className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

function SchoolCollection() {
  return (
    <section
      aria-labelledby="school-websites"
      className="mt-24 border-t border-smoke pt-12 sm:mt-32 sm:pt-16"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-3">
            <Chip>{SCHOOL_COLLECTION.category}</Chip>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {SCHOOL_COLLECTION.year}
            </span>
          </div>

          <h3
            id="school-websites"
            className="mt-5 text-4xl font-medium tracking-tight text-ink sm:text-5xl"
          >
            School <span className="serif-accent text-ink">websites</span>
          </h3>
          <p className="serif-accent mt-1 text-xl text-graphite">{SCHOOL_COLLECTION.tagline}</p>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-graphite">
            {SCHOOL_COLLECTION.description}
          </p>

          <ProjectMeta project={SCHOOL_COLLECTION} />

          <div className="mt-5 flex flex-wrap gap-2">
            {SCHOOL_COLLECTION.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-smoke bg-paper px-3 py-1 text-[11px] font-medium text-ink-soft"
              >
                {tech}
              </span>
            ))}
          </div>

          <ProjectNotes notes={SCHOOL_COLLECTION.notes ?? []} />
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            {SCHOOL_WEBSITES.map((school, i) => (
              <SchoolCard key={school.name} school={school} index={i} />
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Skyview Montessori School&apos;s public website URL is still being confirmed. Its source
            repository is linked above.
          </p>
        </div>
      </div>
    </section>
  );
}

function ExperimentCard({ experiment }: { experiment: Experiment }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-smoke bg-surface p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <Chip>{experiment.category}</Chip>
      </div>
      <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        {experiment.status}
      </span>
      <h4 className="mt-5 text-2xl font-medium tracking-tight text-ink">{experiment.name}</h4>
      <p className="serif-accent mt-1 text-lg text-graphite">{experiment.tagline}</p>
      <p className="mt-4 flex-1 text-[14px] leading-relaxed text-graphite">
        {experiment.description}
      </p>
      <ProjectLinks links={experiment.links} className="mt-6" compact />
    </article>
  );
}

function Experiments() {
  return (
    <section
      aria-labelledby="experiments"
      className="mt-24 border-t border-smoke pt-12 sm:mt-32 sm:pt-16"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <span className="label">Also exploring</span>
          <h3
            id="experiments"
            className="mt-4 text-4xl font-medium tracking-tight text-ink sm:text-5xl"
          >
            Experiments & <span className="serif-accent text-ink">Concepts</span>
          </h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-graphite">
            An evolving collection of concepts, prototypes and independent explorations. These
            projects give me room to experiment with different ideas, interfaces and approaches to
            software development.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {EXPERIMENTS.map((experiment) => (
            <ExperimentCard key={experiment.id} experiment={experiment} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.7", "end 0.4"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="projects" className="relative py-28 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Progress rail */}
        <div ref={railRef} className="mb-4 h-px w-full bg-smoke">
          <motion.div className="h-px w-full origin-left bg-ink" style={{ scaleX: railScale }} />
        </div>

        <div className="mb-20 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="03"
            label="Work"
            title={
              <>
                Selected <span className="serif-accent text-ink">works</span>
              </>
            }
          />
          <Reveal delay={0.2}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="group flex items-center gap-2 text-sm font-medium text-graphite transition-colors hover:text-ink"
            >
              <span className="link-underline">More on GitHub</span>
              <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="flex flex-col gap-20 sm:gap-28">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <SchoolCollection />
        <Experiments />
      </div>
    </section>
  );
}
