function EducationSection() {

const education = [


{
  college: "Cheminformatic Institute of Science Studies, Lucknow",
  degree: "PG Diploma in Paint and Coating Technology",
  score: "75.37%",
  year: "2025"
},

{
  college: "B.A.M.U University, Aurangabad",
  degree: "B.E. Mechanical Engineering",
  score: "71.50%",
  year: "2021"
},

{
  college: "Government Polytechnic, Washim",
  degree: "Diploma Engineering",
  score: "80.06%",
  year: "2016"
},

{
  college: "Dr. Ambedkar Vidyalaya, Jalgaon Jamod",
  degree: "SSC (Secondary School Certificate)",
  score: "77.09%",
  year: "2013"
}

];

return (


<div className="container py-5" id="education">

  <h1 className="section-title">
    Educational Qualifications
  </h1>

  <div className="row">

    {
      education.map((edu, index) => (

        <div className="col-md-6 mb-4" key={index}>

          <div className="card project-card shadow-lg p-5 h-100">

            <h2
              className="fw-bold"
              style={{
                fontSize: "30px"
              }}
            >
              {edu.college}
            </h2>

            <h4
              className="text-primary mt-3"
              style={{
                fontSize: "24px"
              }}
            >
              {edu.degree}
            </h4>

            <ul className="mt-4">

              <li
                style={{
                  fontSize: "20px",
                  lineHeight: "40px"
                }}
              >
                Percentage : {edu.score}
              </li>

              <li
                style={{
                  fontSize: "20px",
                  lineHeight: "40px"
                }}
              >
                Passing Year : {edu.year}
              </li>

            </ul>

          </div>

        </div>

      ))
    }

  </div>

</div>


);
}

export default EducationSection;