"use client";

import Image from "next/image";
import { useState } from "react";
import {
  certifications,
  internships,
  languageSkills,
  legacyProjects,
  skills,
} from "@/lib/profile";

type Tab = "proyek" | "sertifikat" | "pengalaman" | "keahlian";

const tabs: Array<{ id: Tab; label: string; icon: string }> = [
  { id: "proyek", label: "Proyek lama", icon: "‹›" },
  { id: "sertifikat", label: "Sertifikat", icon: "♙" },
  { id: "pengalaman", label: "Magang", icon: "♜" },
  { id: "keahlian", label: "Keahlian", icon: "♧" },
];

export function RecordTabs() {
  const [active, setActive] = useState<Tab>("proyek");

  return (
    <div className="record-wrap">
      <div className="record-tabs" role="tablist" aria-label="Arsip profil">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            className={active === tab.id ? "record-tab is-active" : "record-tab"}
            onClick={() => setActive(tab.id)}
          >
            <span aria-hidden="true">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {active === "proyek" ? (
        <div className="record-panel legacy-grid" id="panel-proyek" role="tabpanel" aria-labelledby="tab-proyek">
          {legacyProjects.map((project) => (
            <article className="legacy-card" key={project.name}>
              <div className="legacy-visual">
                <Image
                  src={project.image}
                  alt={`Ilustrasi konsep ${project.name}`}
                  fill
                  sizes="(max-width: 800px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                  unoptimized
                />
              </div>
              <div className="legacy-body">
                <p className="mono-label">{project.type}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <small>{project.note}</small>
                <a href={project.href} target="_blank" rel="noreferrer">
                  {project.label} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {active === "sertifikat" ? (
        <div className="record-panel certificate-grid" id="panel-sertifikat" role="tabpanel" aria-labelledby="tab-sertifikat">
          {certifications.map((certificate) => (
            <a
              className={`certificate-card tone-${certificate.tone}`}
              key={certificate.title}
              href={certificate.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`Buka gambar ${certificate.title}`}
            >
              <div className="certificate-image">
                <Image
                  src={certificate.image}
                  alt={certificate.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
                <span className="certificate-zoom" aria-hidden="true">Perbesar ↗</span>
              </div>
              <div className="certificate-copy">
                <p className="mono-label">{certificate.issuer}</p>
                <strong>{certificate.title}</strong>
                <small>{certificate.date}</small>
              </div>
            </a>
          ))}
        </div>
      ) : null}

      {active === "pengalaman" ? (
        <div className="record-panel experience-grid" id="panel-pengalaman" role="tabpanel" aria-labelledby="tab-pengalaman">
          {internships.map((item, index) => (
            <article className="experience-card" key={item.place}>
              <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="institution-mark">
                {item.logo ? (
                  <Image src={item.logo} alt="" fill sizes="48px" style={{ objectFit: "contain" }} unoptimized />
                ) : (
                  <span>{item.mark}</span>
                )}
              </div>
              <div className="experience-copy">
                <p className="mono-label">Magang · Praktik kerja</p>
                <h3>{item.place}</h3>
                <p>{item.detail}</p>
                <small>{item.period}</small>
              </div>
              {item.certificate ? (
                <a href={item.certificate} target="_blank" rel="noreferrer">
                  Sertifikat ↗
                </a>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}

      {active === "keahlian" ? (
        <div className="record-panel skills-panel" id="panel-keahlian" role="tabpanel" aria-labelledby="tab-keahlian">
          <div className="skill-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.name}>
                <span>{skill.mark}</span>
                <strong>{skill.name}</strong>
                <small>{skill.note}</small>
              </div>
            ))}
          </div>
          <div className="language-grid">
            {languageSkills.map((language) => (
              <div key={language.name}>
                <h3>{language.name}</h3>
                <p>{language.level}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
