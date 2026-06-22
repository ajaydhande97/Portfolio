function SkillsSection() {

  const skills = [

    {
      title: "ERP & Manufacturing Systems",
      value: "SAP S/4 HANA, Production Planning, Shop Floor Management, Manufacturing Execution Systems (MES), SCADA Systems"
    },

    {
      title: "Paint Shop Technologies",
      value: "Liquid Painting (Robotic, Reciprocator, Sames Aero-bell), Powder Coating (ITW Gema), PT (Phosphating), ECED, ACED, PVC Sealer Applications, Hanger Design"
    },

    {
      title: "Operational Excellence",
      value: "OEE Monitoring, OLE Monitoring, Lean Manufacturing, TPM, Kaizen, Continuous Improvement, Process Optimization, Cost Reduction Initiatives"
    },

    {
      title: "Engineering & Digital Tools",
      value: "AutoCAD, CAD/CAM, Pro-E, Advanced MS Excel, Power BI, Power Apps, Power Automate"
    },

    {
      title: "Management Skills",
      value: "Vendor Development & Management, Inventory Control, Team Leadership, Manpower Management, Cross-Functional Coordination, Manufacturing Productivity"
    },

    {
      title: "Manufacturing & Process Management",
      value: "Quality Management Systems, Production Monitoring, Process Control, Capacity Enhancement, CAPEX Management, Resource Optimization, Productivity Improvement"
    }

  ];

  return (

    <div className="container py-5" id="skills">

      <h1 className="section-title">
        Skills & Qualities
      </h1>

      <div className="row">

        {
          skills.map((skill, index) => (

            <div className="col-md-6 mb-4" key={index}>

              <div className="card project-card shadow-lg p-4 h-100">

                <h2
                  className="text-primary fw-bold"
                  style={{
                    fontSize: "30px"
                  }}
                >
                  {skill.title}
                </h2>

                <p
                  className="mt-4"
                  style={{
                    fontSize: "20px",
                    lineHeight: "36px"
                  }}
                >
                  {skill.value}
                </p>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default SkillsSection;