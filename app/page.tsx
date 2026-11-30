'use client';

import { useEffect } from 'react';

import ClientHero from './components/ClientHero';
import styles from './page.module.css';

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

        return (
          <main className={styles.main}>
            <ClientHero />

          {/* ── ABOUT ── */}
          <section id="about" className={`${styles.aboutSection} ${styles.reveal} ${styles['reveal-delay-1']}`}>
        <div className={styles.aboutInner}>
          <span className={styles.sectionTag}>About Me</span>

          <h2 className={styles.sectionTitle}>
            <div className={styles.textScanner}>
              Data Analyst <br />
              <span className={styles.highlight}>Transforming Data into Meaningful Insights</span>
            </div>
          </h2>

          <p className={styles.sectionText}>
            I am a <strong>B.Tech graduate in Computer Science & Engineering (AI & ML)</strong>
            from the Institute of Aeronautical Engineering, Hyderabad, with a passion for
            transforming raw data into meaningful insights that support informed
            decision-making.
          </p>

          <p className={styles.sectionText}>
            My expertise includes <strong>Python, SQL, Microsoft Excel, Power BI,
            Pandas, NumPy, Tableau</strong>, and modern <strong>Generative AI</strong>
            concepts such as Prompt Engineering and AI-assisted workflows. I enjoy
            building interactive dashboards, performing exploratory data analysis,
            and solving business problems through data.
          </p>

          <p className={styles.sectionGoal}>
            <strong>Career Goal</strong><br />
            I aspire to build my career as a <strong>Data Analyst</strong>, leveraging
            analytics, visualization, and AI to transform complex datasets into
            actionable business insights while continuously learning and contributing
            to data-driven innovation.
          </p>

          <div className={styles.contactRow}>
            <a
              href="mailto:babjinrzj167@gmail.com"
              className={styles.contactBtn}
            >
              {/* SVG */}
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/babji-mathangi-232636305/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactBtn}
            >
              {/* SVG */}
              LinkedIn
            </a>

            <a
              href="https://github.com/Babji167"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactBtn}
            >
              {/* SVG */}
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className={`${styles.skillsSection} ${styles.reveal} ${styles['reveal-delay-2']}`}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionTag}>Technical Expertise</span>

          <h2 className={styles.sectionTitleLeft}>
            Tools & Technologies I Work With
          </h2>

          <div className={styles.skillsGrid}>
            {[
              {
                cat: "Programming",
                label: "Python"
              },
              {
                cat: "Data Analysis",
                label: "Pandas • NumPy • Seaborn • Matplotlib"
              },
              {
                cat: "Databases",
                label: "SQL • MySQL"
              },
              {
                cat: "Business Intelligence",
                label: "Power BI • Tableau"
              },
              {
                cat: "Spreadsheets",
                label: "Microsoft Excel"
              },
              {
                cat: "Analytics",
                label: "Exploratory Data Analysis (EDA)"
              },
              {
                cat: "Artificial Intelligence",
                label: "Generative AI"
              },
              {
                cat: "Prompt Engineering",
                label: "Prompt Chaining • Evaluation • Iteration • Design Patterns"
              },
              {
                cat: "Version Control",
                label: "Git • GitHub"
              },
              {
                cat: "Core Skills",
                label: "Data Cleaning • Visualization • Dashboard Development"
              },
              {
                cat: "Analytical Thinking",
                label: "Business Insights • Problem Solving"
              },
              {
                cat: "Continuous Learning",
                label: "Google Data Analytics • AI Essentials"
              }
            ].map(({ label, cat }) => (
              <div key={cat} className={styles.skillChip}>
                <span className={styles.skillCat}>{cat}</span>
                <span className={styles.skillLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className={`${styles.experienceSection} ${styles.reveal} ${styles['reveal-delay-3']}`}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionTag}>Experience</span>

          <h2 className={styles.sectionTitleLeft}>
            Industry Simulations & Professional Experience
          </h2>

          <div className={styles.timeline}>

            {/* Deloitte */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <div>
                  <span className={styles.timelineCompany}>
                    Deloitte Australia
                  </span>

                  <h3 className={styles.timelineRole}>
                    Data Analytics Job Simulation • Forage
                  </h3>
                </div>

                <span className={styles.timelineDate}>
                  March 2026
                </span>
              </div>

              <ul className={styles.timelineBullets}>
                <li>
                  Analyzed historical business data to identify trends and support forensic data investigations.
                </li>

                <li>
                  Developed an interactive Tableau dashboard to present key insights and business performance metrics.
                </li>

                <li>
                  Used Microsoft Excel for data cleaning, filtering, and analysis to generate actionable business insights.
                </li>
              </ul>
            </div>

            {/* Tata */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <div>
                  <span className={styles.timelineCompany}>
                    Tata Group
                  </span>

                  <h3 className={styles.timelineRole}>
                    GenAI Powered Data Analytics Simulation • Forage
                  </h3>
                </div>

                <span className={styles.timelineDate}>
                  May 2026
                </span>
              </div>

              <ul className={styles.timelineBullets}>
                <li>
                  Performed Exploratory Data Analysis (EDA) using AI-assisted techniques to identify patterns, trends, and potential business risks.
                </li>

                <li>
                  Designed a conceptual predictive analytics framework to support customer risk assessment and data-driven decision-making.
                </li>

                <li>
                  Explored the application of Generative AI for automating analytical workflows and improving business intelligence processes.
                </li>
              </ul>
            </div>

            {/* AWS */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <div>
                  <span className={styles.timelineCompany}>
                    NSIC • AWS Internship
                  </span>

                  <h3 className={styles.timelineRole}>
                    Cloud Computing Virtual Internship
                  </h3>
                </div>

                <span className={styles.timelineDate}>
                  June 2023
                </span>
              </div>

              <ul className={styles.timelineBullets}>
                <li>
                  Learned the fundamentals of AWS cloud services, including EC2, IAM, S3, and CloudWatch.
                </li>

                <li>
                  Assisted in monitoring cloud resources and understanding deployment workflows in a cloud environment.
                </li>

                <li>
                  Gained practical exposure to cloud infrastructure, security concepts, and basic application monitoring.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className={`${styles.projectsSection} ${styles.reveal} ${styles['reveal-delay-1']}`}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionTag}>Projects</span>

          <h2 className={styles.sectionTitleLeft}>
            <div className={styles.textScanner}>Featured Projects</div>
          </h2>

          <div className={styles.projectsGrid}>

            {/*  Ecommerce-Sales-Customer-Analytics */}
            <div className={`${styles.projectCard} ${styles.meshCard}`}>
              <div>
                <div className={styles.projectEmoji}>🛒</div>

                <h3 className={styles.projectTitle}>
                   Ecommerce-Sales-Customer-Analytics
                </h3>

                <p className={styles.projectDesc}>
                  Designed a comprehensive analytics solution for an e-commerce business by cleaning, analyzing, and visualizing transactional data. 
                  Explored customer segments, sales trends, product performance, and profitability using SQL, Python, Excel, and Power BI to generate actionable business recommendations.
                </p>
              </div>

              <span className={styles.projectLinkMuted}>
                Business Intelligence and <br/> Data Analytics Project
              </span>
              <a
                href="https://github.com/Babji167/Ecommerce-Sales-Customer-Analytics"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
              >
                View on GitHub →
              </a>
            </div>


            {/*  supply-chain-delay-analysis */}
            <div className={`${styles.projectCard} ${styles.meshCard}`}>
              <div>
                <div className={styles.projectEmoji}>📦</div>

                <h3 className={styles.projectTitle}>
                   supply-chain-delay-analysis
                </h3>

                <p className={styles.projectDesc}>
                  Analyzed supply chain operations data to identify shipping delays, delivery performance, carrier efficiency, and logistics trends. 
                  Applied Python-based data analysis and visualization techniques to discover operational bottlenecks and provide recommendations for improving supply chain performance.
                </p>
              </div>

              <span className={styles.projectLinkMuted}>
                Supply Chain Analytics and <br/> Exploratory Data Analysis Project
              </span>

              <a
                href="https://github.com/Babji167/supply-chain-delay-analysis"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
              >
                View on GitHub →
              </a>
            </div>

            {/* AI-Adoption-Analysis */}
            <div className={`${styles.projectCard} ${styles.meshCard}`}>
              <div>
                <div className={styles.projectEmoji}>🤖</div>

                <h3 className={styles.projectTitle}>
                  AI-Adoption-Analysis
                </h3>

                <p className={styles.projectDesc}>
                  Conducted exploratory data analysis on corporate AI adoption data to examine industry trends, investment patterns, AI maturity levels, productivity gains, and business impact. 
                  Created insightful visualizations and statistical analyses to understand how organizations are adopting artificial intelligence across different sectors.
                </p>
              </div>

              <span className={styles.projectLinkMuted}>
                Exploratory Data Analysis and <br/>Business Intelligence Project
              </span>

              <a
                href="https://github.com/Babji167/AI-Adoption-Analysis"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectLink}
              >
                View on GitHub →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" className={`${styles.certSection} ${styles.reveal} ${styles['reveal-delay-2']}`}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionTag}>Certifications</span>

          <h2 className={styles.sectionTitleLeft}>
            <div className={styles.textScanner}>Professional Certifications & Industry Credentials</div>
          </h2>

          <div className={styles.certGrid}>
            {[
              {
                name: "Google Data Analytics Professional Certificate",
                issuer: "Google • Coursera",
                url: "https://www.coursera.org/account/accomplishments/professional-cert/SUMWI0EU7JIW",
              },

              {
                name: "Google AI Essentials",
                issuer: "Google • Coursera",
                url: "https://www.coursera.org/account/accomplishments/specialization/8PA79R3ZEZD8",
              },

              {
                name: "Google Prompting Essentials",
                issuer: "Google • Coursera",
                url: "https://www.coursera.org/account/accomplishments/specialization/RPR05O81ZLMG",
              },

              {
                name: "Generative AI Career Essentials",
                issuer: "Microsoft & LinkedIn Learning",
                url: "https://www.linkedin.com/learning/certificates/2a0f3d7aef95d8f041c69948cce2b15c0e5d14d5c7f12b13004bcec599af386c",
              },

              {
                name: "Business Analytics with Excel",
                issuer: "Simplilearn SkillUp",
                url: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiI1Njc0IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTAxMjEzMTBfMTAyNjM0NjdfMTc3NjQ5NTA4MDYyNC5wbmciLCJ1c2VybmFtZSI6Ik1hdGhhbmdpIEJhYmppIn0%3D",
              },

              {
                name: "Deloitte Australia Data Analytics Job Simulation",
                issuer: "Forage",
                url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_695e435bc7c98e10445e134a_1773040801763_completion_certificate.pdf",
              },

              {
                name: "Tata GenAI Powered Data Analytics",
                issuer: "Forage",
                url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_695e435bc7c98e10445e134a_1779806305246_completion_certificate.pdf",
              },

              {
                name: "Introduction to Databases",
                issuer: "NxtWave",
                url: "https://s3-ap-south-1.amazonaws.com/nkb-backend-ccbp-media-static/certificates/share/OWTMBUHJVL.png",
              },

              {
                name: "Python Programming Foundations",
                issuer: "NxtWave",
                url: "https://s3-ap-south-1.amazonaws.com/nkb-backend-ccbp-media-static/certificates/share/PPSBMVEHFM.png",
              },

              {
                name: "Soft Skills & Development",
                issuer: "GeeksforGeeks",
                url: "https://www.geeksforgeeks.org/certificate/bfd28a8307887cdef1b5eaba579269a9",
              },
            ].map(({ name, issuer, url }) => (
              <div key={name} className={`${styles.certCard} ${styles.meshCard}`}>
                <div className={styles.certInfo}>
                  <h4 className={styles.certName}>{name}</h4>
                  <p className={styles.certIssuer}>{issuer}</p>
                </div>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.certBtn}
                >
                  Verify ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" className={`${styles.educationSection} ${styles.reveal} ${styles['reveal-delay-3']}`}>
        <div className={styles.sectionInner}>
          <span className={styles.sectionTag}>Education</span>

          <h2 className={styles.sectionTitleLeft}>
            Academic Background
          </h2>

          <div className={styles.eduCard}>
            <div className={styles.eduLeft}>

              <span className={styles.eduDegree}>
                Bachelor of Technology (B.Tech)
              </span>

              <span className={styles.eduSpec}>
                Computer Science & Engineering (Artificial Intelligence & Machine Learning)
              </span>

              <span className={styles.eduCollege}>
                Institute of Aeronautical Engineering, Hyderabad, Telangana
              </span>

              <span className={styles.eduInfo}>
                Graduated with a strong foundation in programming, data analytics,
                artificial intelligence, machine learning, database management,
                and software engineering.
              </span>

            </div>

            <div className={styles.eduBadge}>
              <span>Graduated</span>
              <strong>2025</strong>
            </div>
          </div>
        </div>
      </section>
      {/* ── FOOTER ── */}
      <footer className={`${styles.footer} ${styles.reveal} ${styles['reveal-delay-1']}`}>
        <div className={styles.footerContent}>

          <h3 className={styles.footerName}>
            Mathangi Babji
          </h3>

          <p className={styles.footerRole}>
            Data Analyst • AI Enthusiast • Lifelong Learner
          </p>

          <div className={styles.footerLinks}>
            <a
              href="mailto:babjinrzj167@gmail.com"
              className={styles.footerLink}
            >
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/babji-mathangi-232636305/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Babji167"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              GitHub
            </a>
          </div>

          <p className={styles.footerCopy}>
            © 2026 Mathangi Babji. Designed & Developed with ❤️ in Hyderabad, Telangana.
          </p>

        </div>
      </footer>

    </main>
  );
}
