function ExperienceSection() {

  const experiences = [

    {
      company: "IFB Industries, Goa",
      role: "Assistant Manager - Paint Shop",
      duration: "October 2024 - Present",
      location: "Goa, India",
      points: [
        "Leading end-to-end Paint Shop operations ensuring achievement of production, quality, cost, delivery, safety and productivity targets.",
        "Driving production planning and execution in coordination with PPC and Supply Chain teams through effective resource allocation and capacity utilization.",
        "Managing manufacturing digitalization through SAP S/4 HANA systems for production monitoring, inventory management and process control.",
        "Spearheading cost optimization initiatives focused on rework reduction, consumable consumption control and process improvements.",
        "Developing and implementing Lean Manufacturing practices to enhance operational efficiency and process reliability.",
        "Responsible for annual operating plans including Capacity Enhancement, CAPEX Management and Productivity Improvement initiatives.",
        "Leading manpower productivity improvement through workforce optimization, skill development and performance management.",
        "Monitoring key business metrics through Daily, Weekly and Monthly MIS dashboards."
      ],
      projects: [
        "Improved Paint Shop productivity through hanger and jig optimization generating annual savings of ₹41 Lakhs.",
        "Led PCM to Powder Coating conversion project achieving annual manufacturing cost savings of ₹81 Lakhs.",
        "Implemented low-bake powder coating technology reducing curing temperature from 170°C to 150°C and achieving 20% gas cost savings."
      ]
    },

    {
      company: "CGCEL, Goa",
      role: "Paint Shop Engineer",
      duration: "December 2022 - October 2024",
      location: "Goa, India",
      points: [
        "Managed end-to-end Paint Shop operations for Consumer Durables and Home Appliance product lines.",
        "Ensured achievement of Safety, Quality, Delivery, Cost and Productivity targets.",
        "Led daily production review meetings with cross-functional teams to resolve bottlenecks and improve operational performance.",
        "Ensured achievement of production plans through effective manpower deployment and process control.",
        "Drove continuous improvement initiatives focused on OLE enhancement, productivity improvement and cost optimization.",
        "Implemented standardized operating procedures, visual management systems and mistake-proofing practices.",
        "Led TPM, Lean Manufacturing and Kaizen initiatives to reduce process losses and improve efficiency.",
        "Developed employee engagement, skill development and safety awareness programs."
      ],
      projects: [
        "Achieved approximately 20% productivity improvement through Powder Coating hanger modification.",
        "Delivered annual savings of approximately ₹12 Lakhs through J-Hook hanger implementation in Liquid Painting operations.",
        "Implemented common primer process for multiple paint vendors reducing rework by 5-7% and lowering paint cost."
      ]
    },

    {
      company: "Bajaj Auto Ltd., Aurangabad",
      role: "Paint Shop Engineer",
      duration: "June 2016 - December 2022",
      location: "Aurangabad, India",
      points: [
        "Managed Paint Shop operations for Bajaj Commercial Vehicle models including Maxima Cargo, Maxima Z, Maxima X-Wide and Qute.",
        "Led production activities aligned with PQCDSM objectives covering Productivity, Quality, Cost, Delivery, Safety and Morale.",
        "Analyzed and resolved production line issues through root cause analysis and corrective actions.",
        "Collaborated with Production, Quality, Maintenance, Design and Supply Chain teams to improve manufacturing efficiency.",
        "Conducted process validation, internal audits and field issue investigations to ensure product reliability.",
        "Implemented TPM systems to achieve and sustain Zero Defect manufacturing objectives.",
        "Led 5S and Workplace Management initiatives creating a safe and productive shop floor environment.",
        "Ensured compliance with ISO Quality Management Systems, TPM policies and manufacturing best practices."
      ],
      projects: [
        "Eliminated Y-Axis Shift defects in robotic painting operations through fixture engineering modifications.",
        "Eliminated unnecessary CED coating deposition on C-Hangers through process improvement initiatives.",
        "Implemented 22 Poka-Yoke systems integrated with SCADA controls across CED, Sealer and Topcoat processes.",
        "Achieved approximately 20% reduction in paint consumption cost through process optimization and paint chemistry upgrades.",
        "Successfully commissioned and validated PT-CED Line and Paint Kitchen systems across 15, 30 and 45 JPH capacities."
      ]
    }

  ];

  return (
    <div className="container py-5" id="experience">

      <h1 className="section-title">
        Professional Experience
      </h1>

      <div className="row">

        {experiences.map((exp, index) => (

          <div className="col-12 mb-4" key={index}>

            <div className="card project-card shadow-lg p-5">

              <h2 className="fw-bold">
                {exp.company}
              </h2>

              <h4 className="text-primary mt-2">
                {exp.role}
              </h4>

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

              <h5 className="text-primary mt-4">
                Key Projects
              </h5>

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