function AchievementSection() {

  return (

    <div className="container py-5" id="achievement">

      <h1 className="section-title">
        Achievements
      </h1>

      <div className="card project-card shadow-lg p-5">

        <h2
          className="fw-bold"
          style={{
            fontSize: "36px"
          }}
        >
          Key Achievements
        </h2>

        <ul className="mt-4">

          <li
            style={{
              fontSize: "20px",
              lineHeight: "40px"
            }}
          >
            Awarded Bronze Medal for outstanding academic performance and technical excellence.
          </li>

          <li
            style={{
              fontSize: "20px",
              lineHeight: "40px"
            }}
          >
            Contributed significantly to Manufacturing Excellence through Lean Manufacturing, TPM, Automation and Continuous Improvement projects.
          </li>

          <li
            style={{
              fontSize: "20px",
              lineHeight: "40px"
            }}
          >
            Successfully led multiple cost reduction, productivity improvement and process optimization initiatives across Paint Shop operations.
          </li>

        </ul>

      </div>

    </div>

  );

}

export default AchievementSection;