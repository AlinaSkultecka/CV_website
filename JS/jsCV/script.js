// ================================
// Smooth scroll for internal links
// ================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// ================================
// Quiz button (external page)
// ================================
const quizLinks = document.querySelectorAll('a[href*="quiz"]');

quizLinks.forEach(link => {
  link.addEventListener("click", () => {
    console.log("Opening quiz page...");
  });
});


// Modal elements
const modal = document.getElementById("modal");
const modalContent = modal.querySelector(".modal-content");

// Content for each professional background card
const modalData = {

    // ================================
    // EDUCATION
    // ================================

    education: `
        <h3>Education</h3>

        <div class="modal-entry">
            <h4>.NET Cloud Development</h4>
            <p><strong>IT-Högskolan</strong></p>
            <p class="muted">Aug 2025 – May 2027 </p>

            <p>
                Focused on software development, databases,
                cloud architecture, web development, DevOps,
                Kubernetes, CI/CD and agile methodologies.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Master's Degree in Global Health</h4>
            <p><strong>University of Gothenburg</strong></p>
            <p class="muted">Sep 2021 – Jun 2023</p>

            <p>
                Focused on epidemiology, biostatistics,
                quantitative and qualitative research methods,
                health economics and global health challenges.
            </p>

            <p>
                <strong>Master's thesis:</strong>
                The association between metabolic syndrome and
                alcohol consumption in Sweden: Effect modification
                by sex, smoking, physical activity, stress,
                and women's menopause status.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Bachelor's Degree in Public Health</h4>
            <p><strong>Rīga Stradiņš University</strong></p>
            <p class="muted">Sep 2016 – Jun 2020</p>

            <p>
                Focused on epidemiology, public health,
                health statistics, environmental and occupational
                health, healthcare organization and health promotion.
            </p>
        </div>


        <h3 class="modal-section-title">University Courses</h3>

        <div class="modal-entry">
            <h4>Introduction to Python</h4>
            <p><strong>Chalmers University of Technology</strong></p>
            <p class="muted">Jan 2026 – Jun 2026</p>

            <p>
                Fundamentals of programming using Python.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Introduction to Machine Learning</h4>
            <p><strong>Mälardalen University</strong></p>
            <p class="muted">Jan 2026 – Mar 2026</p>

            <p>
                Fundamentals of machine learning, data manipulation
                and processing, mathematics, statistics and probability
                applied to machine learning.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Introduction to Relational Databases</h4>
            <p><strong>Dalarna University</strong></p>
            <p class="muted">Jan 2025 – Jun 2025</p>

            <p>
                Fundamentals of relational databases and SQL.
            </p>
        </div>

        <div class="modal-entry">
            <h4>R Programming with Examples from Health Sciences</h4>
            <p><strong>University of Gothenburg</strong></p>
            <p class="muted">Aug 2023 – Nov 2023</p>

            <p>
                Data importing, cleaning, transformation,
                statistical analysis and data visualization using R.
            </p>
        </div>

        <div class="modal-entry">
            <h4>The Problem of Antibiotic Resistance</h4>
            <p><strong>University of Gothenburg</strong></p>
            <p class="muted">Jun 2023 – Aug 2023</p>

            <p>
                Theoretical foundations of antibiotic resistance
                and its implications for public health.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Pharmaceutical Bioinformatics</h4>
            <p><strong>Uppsala University</strong></p>
            <p class="muted">Jan 2023 – Mar 2023</p>

            <p>
                Introduction to bioinformatics tools and their
                applications in pharmacology, pharmacy and
                pharmaceutical chemistry.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Progressive R Software Applications for Public Global Health Science</h4>
            <p><strong>University of Freiburg</strong></p>
            <p class="muted">2023</p>

            <p>
                Fundamentals of R programming applied to
                public and global health research.
            </p>
        </div>

        <div class="modal-entry">
            <h4>Pandemics: Detection, Containment and Control</h4>
            <p><strong>University of Freiburg</strong></p>
            <p class="muted">Mar 2022 – May 2022</p>

            <p>
                Temporal and spatial outbreak prediction using
                the World Health Organization's Early Warning,
                Alert and Response System (EWARS).
            </p>
        </div>
    `,


    // ================================
    // PROFESSIONAL EXPERIENCE
    // ================================

    experience: `
        <h3>Professional Experience</h3>

        <div class="modal-entry">

            <h4>Data Scientist & Data Engineer Intern</h4>
            <p><strong>Göteborgs Spårvägar AB</strong></p>
            <p class="muted">Oct 2026 – Present</p>
            <p class="muted">Gothenburg, Sweden</p>

            <ul>
                <li>
                    Developing a predictive maintenance model
                    using Python and R to forecast tram door
                    failures based on industrial telemetry
                    and maintenance data.
                </li>

                <li>
                    Processing and transforming complex raw
                    datasets through data aggregation,
                    exploratory data analysis and feature engineering.
                </li>

                <li>
                    Containerized a web application using Podman
                    and deployed it to OpenShift using Helm.
                </li>
            </ul>

        </div>

        <div class="modal-entry">

            <h4>Epidemiologist</h4>
            <p>
                <strong>
                    Centre for Disease Prevention and Control of Latvia
                </strong>
            </p>

            <p class="muted">Sep 2020 – Jul 2021</p>
            <p class="muted">Riga, Latvia</p>

            <ul>
                <li>
                    Organized preventive and epidemiological
                    measures to control infectious disease transmission.
                </li>

                <li>
                    Contributed to national COVID-19 prevention
                    and containment efforts during the early
                    stages of the pandemic.
                </li>

                <li>
                    Conducted patient interviews and contact tracing,
                    and provided recommendations to government institutions.
                </li>

                <li>
                    Participated in emergency preparedness
                    and response to biological hazards.
                </li>
            </ul>

            <p>
                Working in a high-pressure environment strengthened
                my analytical thinking, decision-making and
                problem-solving abilities.
            </p>

        </div>
    `
};

// Open modal when clicking a card
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    const key = card.dataset.modal;
    modalContent.innerHTML = modalData[key] || "<p>No content found.</p>";
    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // prevent background scroll
  });
});

// Close when clicking outside the modal box
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Close with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.style.display === "flex") closeModal();
});

function closeModal() {
  modal.style.display = "none";
  document.body.style.overflow = "";
}

// Footer year update
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu toggle
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".mobile-menu-list");

  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("open");
     btn.classList.toggle("open"); 
  });
});

