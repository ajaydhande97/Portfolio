function ExperienceSection() {
  const experiences = [
    {
      company: "IFB Industries, Goa",
      role: "Assistant Manager - Paint Shop",
      duration: "October 2024 - Present",
      location: "Goa, India",
      points: [
        "Leading end-to-end Paint Shop operations ensuring production, quality, cost, delivery, safety and productivity targets.",
        "Driving production planning and execution through effective resource allocation and capacity utilization.",
        "Managing SAP S/4 HANA systems for production monitoring, inventory management and process control.",
        "Leading cost reduction, productivity improvement and resource optimization initiatives."
      ],
      projects: [
        "Generated annual savings of ₹41 Lakhs through hanger and jig optimization.",
        "Led PCM to Powder Coating conversion project achieving annual savings of ₹81 Lakhs.",
        "Implemented low-bake powder coating technology resulting in 20% gas cost savings."
      ]
    },
    {
      company: "CGCEL, Goa",
      role: "Paint Shop Engineer",
      duration: "December 2022 - October 2024",
      location: "Goa, India",
      points: [
        "Managed Paint Shop operations for Consumer Durables and Home Appliance product lines.",
        "Led production review meetings and cross-functional coordination activities.",
        "Implemented TPM, Lean Manufacturing and Kaizen initiatives.",
        "Improved productivity, throughput and manufacturing efficiency."
      ],
      projects: [
        "Achieved 20% productivity improvement through Powder Coating hanger modification.",
        "Delivered annual savings of approximately ₹12 Lakhs through Liquid Painting hanger redesign.",
        "Implemented common primer process reducing rework and paint cost."
      ]
    },
    {
      company: "Bajaj Auto Ltd., Aurangabad",
      role: "Paint Shop Engineer",
      duration: "June 2016 - December 2022",
      location: "Aurangabad, India",
      points: [
        "Managed Paint Shop operations for Bajaj Commercial Vehicle models.",
        "Led PQCDSM based production activities and continuous improvement projects.",
        "Implemented TPM systems and Zero Defect manufacturing practices.",
        "Ensured compliance with quality, safety and manufacturing standards."
      ],
      projects: [
        "Eliminated Y-Axis Shift defects in robotic painting operations.",
        "Implemented 22 Poka-Yoke systems integrated with SCADA controls.",
        "Achieved approximately 20% reduction in paint consumption cost.",
        "Successfully commissioned PT-CED Line and Paint Kitchen systems."
      ]
    }
  ];

  return (
    <div className="container py-5" id="experience">
      <h1 className="section-title">Professional Experience</h1>

      <div className="row">
        {experiences.map((exp, index) => (
          <div className="col-12 mb-4" key={index}>
            <div className="card project-card shadow-lg p-5">
              <h2 className="fw-bold">{exp.company}</h2>

              <h4 className="text-primary mt-2">{exp.role}</h4>

              <p style={{ fontSize: "18px" }}>
                {exp.duration} | {exp.location}
              </p>

              <ul className="mt-3">
                {exp.points.map((point, i) => (
                  <li
                    key={i}
                    style={{
                      fontSize: "18px",
                      lineHeight: "35px"
                    }}
                  >
                    {point}
                  </li>
                ))}
              </ul>

              <h5 className="text-primary mt-4">Key Projects</h5>

              <ul>
                {exp.projects.map((project, i) => (
                  <li
                    key={i}
                    style={{
                      fontSize: "18px",
                      lineHeight: "35px"
                    }}
                  >
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExperienceSection;