import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "7+ years of full-stack development experience. Senior SDE at Autodesk. Previously at PwC and Wipro. Expert in React, Node.js, Next.js, TypeScript, AWS, and Azure.",
  alternates: {
    canonical: "/experience",
  },
  keywords: [
    "tahirahmedt",
    "Tahir Ahmed",
    "full stack developer",
    "software engineer",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "AWS",
    "Azure",
  ],
  openGraph: {
    title: "Experience — Tahir Ahmed T (tahirahmedt)",
    description:
      "7+ years of full-stack development experience building scalable web applications.",
    url: "https://tahirahmedt.com/experience",
    type: "profile",
  },
};

export default function AboutPage() {
  const experiences = [
    {
      company: "Autodesk",
      role: "Senior SDE",
      duration: "December 2025 - Present",
      workItems: [
        "Developed features for Autodesk Design & Make Marketplace — seat, entitlement, and license management.",
        "Modernized the platform by migrating the monolith to Next.js frontend and NestJS microservices.",
        "Implemented end-to-end observability using Dynatrace, CloudWatch, and Splunk, improving monitoring coverage and system insights.",
      ],
      technologies: [
        "Next.js",
        "Nest.js",
        "AWS",
        "PostgreSQL",
        "Docker",
        "EKS",
        "Dynatrace",
        "Zustand",
        "Microservices",
      ],
    },
    {
      company: "PricewaterhouseCoopers (PwC)",
      role: "Senior Associate",
      duration: "August 2021 - December 2025",
      workItems: [
        "Developed and deployed 6+ scalable projects built with Typescript, ReactJS and NodeJS with 80% test coverage. The projects span across domains such as software, healthcare, finance, regulations and value chain optimization.",
        "Led the UI team in developing a Revenue Growth Optimization tool used by industry-leading giants such as Nestle and Hershey's to plan their trade promotions.",
        "Created scalable solutions for complex problems, developed reusable customized components and integrated 100+ BFF layer APIs across the app, with more than 80% code coverage and AA accessibility compliance.",
        "Crafted and launched 4 AI tools. One of the tools uses compliance documents from previous years and meeting notes to generate compliance documents for the current year. The platform makes use of LLM models and GenAI capabilities to index these documents and return responses, saving 2-3 weeks of manual effort.",
        "Created a white label product that enables companies to perform pre-market entry surveys, resulting in a 25% increase in decision-making speed by providing real-time data insights, which led to a 15% improvement in market entry success rates for clients",
        "Built a comprehensive full-stack application to plan and provide elderly care services for an insurance provider, supporting over 10,000 elderly clients and their caregivers with in-app notifications using ReactJS, NodeJS, MSSQL and Websockets.",
        "Created flex configuration tool that helps in creating and validating plans for Flex Cards. Reducing the processing time by 30 days. Integrated with Azure AD and set-up Azure DevOps Pipelines.",
      ],
      technologies: [
        "ReactJS",
        "Node.JS",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind",
        "MaterialUI",
        "Redux",
        "HTML5",
        "CSS3",
        "Azure",
        "PostgreSQL",
      ],
    },
    {
      company: "Wipro Technologies",
      role: "Project Engineer",
      duration: "July 2018 - August 2021",
      workItems: [
        "Started as Devops support engineer, migrating applications from on-premise to Azure Cloud, managing CI/CD pipelines using Azure DevOps and automating infrastructure provisioning with ARM templates and Terraform.",
        "Re-architected a business critical Dotnet app to make it cloud compatible by integrated blob storage, AD Authentication, Azure Key Vault and converted SSIS jobs into Azure Data Factory jobs. The app was used by 3 Lines of Business to track the migration progress of 200+ apps.",
        "Learnt React and contributed to rewriting frontend codebase of 3 applications using react, and redux-thunk, converting figma mockups into pixel-perfect responsive web apps.",
      ],
      technologies: [
        "Azure DevOps",
        "TeamCity",
        "Jenkins",
        "ReactJS",
        "JavaScript",
        "MaterialUI",
        "Redux-thunk",
        "HTML5",
        "CSS3",
        "Azure",
        "PostgreSQL",
      ],
    },
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Tahir Ahmed T",
            alternateName: ["tahirahmedt", "Tahir Ahmed"],
            url: "https://tahirahmedt.com",
            jobTitle: "Senior Software Development Engineer",
            worksFor: {
              "@type": "Organization",
              name: "Autodesk",
            },
            sameAs: [
              "https://github.com/ttahm3d",
              "https://linkedin.com/in/tahirahmedt",
              "https://blog.tahirahmedt.com",
            ],
            workLocation: {
              "@type": "Place",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
            },
            knowsAbout: [
              "Full-stack development",
              "React",
              "Next.js",
              "Node.js",
              "TypeScript",
              "AWS",
              "Azure",
              "PostgreSQL",
              "Microservices",
            ],
          }),
        }}
      />
      <section className="max-w-4xl mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-12">
            Experience
          </h1>
          <p className="text-gray-11">
            7+ years building full-stack web applications and cloud platforms.
          </p>
        </div>

        <div className="relative border-l border-gray-6 pl-6 sm:pl-8 space-y-12">
          {experiences.map((exp) => (
            <div key={exp.company} className="relative">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 bg-accent-9 rounded-full absolute -left-[29px] sm:-left-[37px] top-2 ring-4 ring-gray-1"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                <div>
                  <h2 className="text-xl font-semibold text-gray-12">
                    {exp.company}
                  </h2>
                  <p className="text-sm font-medium text-accent-11">
                    {exp.role}
                  </p>
                </div>
                <span className="font-mono text-xs text-gray-10 shrink-0">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2 mb-4 list-disc list-outside ml-4 text-sm sm:text-base text-gray-11 leading-relaxed">
                {exp.workItems.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-md border border-gray-5 bg-gray-2/70 text-gray-11"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
