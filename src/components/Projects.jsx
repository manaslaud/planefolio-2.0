// Project data sourced from Experience.jsx's `textSections` (titles/subtitles)
// and the `<Image>` components (image paths + live links).
export const projects = [
  {
    index: "01",
    type: "BLOCKCHAIN",
    title: "TypeScript Blockchain",
    description:
      "A Proof-of-Work blockchain written from scratch in TypeScript that also works as a DID-based authentication service. Each node runs in its own Docker container and nodes talk to each other over Redis Pub/Sub.",
    subtitle:
      "A Proof-of-Work blockchain built from scratch in TypeScript, powering DID-based auth across Dockerised nodes synced via Redis Pub/Sub.",
    image: "/images/ts-blockchain.jpg",
    badge: "github.com/manaslaud",
    tags: ["TypeScript", "Docker", "Redis Pub/Sub", "DID"],
    link: "https://github.com/manaslaud/typescript-blockchain",
  },
  {
    index: "02",
    type: "WEB APP",
    title: "GraVITas 2023",
    description:
      "One of the lead frontend developers behind VIT Vellore's flagship techfest site for 2023 — a high-traffic, animation-heavy experience built to handle thousands of visitors.",
    subtitle:
      "I was one of the lead frontend devs for building the frontend for VIT Vellore's infamous techfest for the year 2023",
    image: "/images/gravitas.jpg",
    badge: "gravitas.vit.ac.in",
    tags: ["React", "Frontend", "UI/UX"],
    link: "https://gravitas.vit.ac.in/",
  },
  {
    index: "03",
    type: "PWA",
    title: "MessIT",
    description:
      "A mobile-first PWA for checking changing hostel mess menus, built at VinnovateIT and now used daily by 10,000+ students at VIT, with real-time menu updates.",
    subtitle:
      "A Progressive Web App used daily by 10,000+ VIT students to check dynamic mess menus, built with Next.js at VinnovateIT.",
    image: "/images/messit.jpg",
    badge: "messit.vinnovateit.com",
    tags: ["Next.js", "PWA", "UI/UX"],
    link: "https://messit.vinnovateit.com/",
  },
  {
    index: "04",
    type: "FULL STACK",
    title: "Shared Space",
    description:
      "A private space for two people to keep notes, journals, reminders and a shared calendar. It has a rich editor, revision history, web push and offline drafts that sync once you reconnect.",
    subtitle:
      "A private space for two to share notes, journals, reminders and a calendar. Installable as a PWA with offline sync and web push.",
    image: "/images/sharedspace.jpg",
    badge: "sharing-ashy.vercel.app",
    tags: ["Next.js", "Prisma", "PostgreSQL", "PWA"],
    link: "https://sharing-ashy.vercel.app/",
  },
  {
    index: "05",
    type: "SYSTEMS",
    title: "IPFS in Rust",
    description:
      "An IPFS-like decentralized file-sharing system in Rust. It generates and resolves CIDs, stores blocks in a Merkle-DAG, finds peers over libp2p and a DHT, pins files and serves them through an HTTP gateway.",
    subtitle:
      "An IPFS-like system in Rust with CID handling, Merkle-DAG block storage, libp2p + DHT networking, pinning and an HTTP gateway.",
    image: "/images/ipfs-rust.jpg",
    badge: "github.com/manaslaud",
    tags: ["Rust", "libp2p", "DHT", "Tokio"],
    link: "https://github.com/manaslaud/ipfs-rust",
  },
  {
    index: "06",
    type: "FULL STACK",
    title: "LaserTag 23",
    description:
      "An online booking portal that streamlined slot reservations for event participants, paired with a dedicated admin panel for coordinators.",
    subtitle:
      "I built an online portal for streamlining slot booking for event participants and also included an admin panel for the event coordinators",
    image: "/images/lasertag.jpg",
    badge: "lasertag.csivit.com",
    tags: ["Full-Stack", "Booking System", "Admin Panel"],
    link: "https://lasertag.csivit.com/",
  },
  {
    index: "07",
    type: "WEB3",
    title: "Boltshift",
    description:
      "A decentralized peer-to-peer loaning system built on the Ethereum blockchain, letting users lend and borrow without a middleman.",
    subtitle:
      "A decentralized peer to peer loaning system built on the Ethereum blockchain using Solidty, Hardhat and Next.js",
    image: "/images/boltshift.png",
    badge: "srm-hack.vercel.app",
    tags: ["Solidity", "Hardhat", "Next.js"],
    link: "https://srm-hack.vercel.app/",
  },
  {
    index: "08",
    type: "BLOCKCHAIN",
    title: "Gdrive 3.0",
    description:
      "A blockchain-based file sharing system built on Ethereum, using IPFS for decentralized, tamper-proof storage.",
    subtitle:
      "A blockchain based IPFS file sharing system built on the Ethereum blockhain.",
    image: "/images/gdrive.jpg",
    badge: "file-share-peach.vercel.app",
    tags: ["Blockchain", "IPFS", "Ethereum"],
    link: "https://file-share-peach.vercel.app/",
  },
  {
    index: "09",
    type: "WEB APP",
    title: "FFCS Planner",
    description:
      "A timetable planner for VIT's Fully Flexible Credit System, so students can build their next semester without fighting a spreadsheet.",
    subtitle:
      "A timetable management system for the FFCS system, based on VIT University's academic architecture.",
    image: "/images/ffcs.jpg",
    badge: "ffcs.csivit.com",
    tags: ["Timetable", "Full-Stack", "VIT"],
    link: "https://ffcs.csivit.com/",
  },
];

export const Projects = () => (
  <>
    <div className="page__intro">
      <span className="page__eyebrow">
        Projects / 01—{String(projects.length).padStart(2, "0")}
      </span>
      <h2 className="page__heading">Selected Work</h2>
      <p className="page__tagline">Projects built with curiosity and code.</p>
    </div>

    <div className="projects__grid">
      {projects.map((project) => (
        <article className="project-card" key={project.title}>
          <div className="project-card__image-wrap">
            <img
              className="project-card__image"
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
            <span className="project-card__bookmark" aria-hidden="true">
              <svg
                width="16"
                height="20"
                viewBox="0 0 16 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 1.5C1 1.22386 1.22386 1 1.5 1H14.5C14.7761 1 15 1.22386 15 1.5V18.5L8 14.5L1 18.5V1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="project-card__badge">{project.badge}</span>
          </div>

          <div className="project-card__body">
            <div className="project-card__meta-row">
              <span className="project-card__meta-label">
                {project.index} / Featured Project
              </span>
              <span className="project-card__type">{project.type}</span>
            </div>

            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__description">
              {project.description}
            </p>

            <div className="project-card__tags">
              {project.tags.map((tag) => (
                <span className="project-card__tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <a
              className="project-card__cta"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="project-card__cta-main">
                Explore this project ↗
              </span>
              <span className="project-card__cta-sub">
                Live demo · Case study · Source code
              </span>
            </a>
          </div>
        </article>
      ))}
    </div>
  </>
);
