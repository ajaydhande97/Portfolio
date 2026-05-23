function EducationSection(){

  const education = [

  {
    college:"Institute for Advanced Computing and Software Development, Pune",
    degree:"PG-DAC",
    score:"70%",
    year:"2025 - 2026",
    certificate:"/Tejas_PGDAC_Certificates.pdf"
  },

  {
    college:"Indira College of Engineering and Management, Pune",
    degree:"B.E Computer Engineering",
    score:"CGPA : 8.43",
    year:"2022 - 2025",
    certificate:"/Tejas_Degree_Certificates.pdf"
  },

  {
    college:"Government Polytechnic Amravati",
    degree:"Diploma in Computer Science",
    score:"88.11%",
    year:"2019 - 2022",
    certificate:"/Tejas_Diploma_Certificates.pdf"
  },

  {
    college:"The New Era HighSchool Jalgaon Jamod",
    degree:"SSC",
    score:"80%",
    year:"2018 - 2019",
    certificate:"/Tejas_10th_BoardCertificate.pdf"
  }

]
  return(

    <div className="container py-5" id="education">

      <h1 className="section-title">
        Education
      </h1>

      <div className="row">

        {
          education.map((edu,index)=>(

            <div className="col-md-6 mb-4" key={index}>

              <div className="card project-card shadow-lg p-5 h-100">

                <h2
                  className="fw-bold"
                  style={{
                    fontSize:"32px"
                  }}
                >
                  {edu.college}
                </h2>

                <h4
                  className="text-primary mt-3"
                  style={{
                    fontSize:"24px"
                  }}
                >
                  {edu.degree}
                </h4>

                <ul className="mt-4">

                  <li
                    style={{
                      fontSize:"20px",
                      lineHeight:"40px"
                    }}
                  >
                    Score : {edu.score}
                  </li>

                  <li
                    style={{
                      fontSize:"20px",
                      lineHeight:"40px"
                    }}
                  >
                    Academic Year : {edu.year}
                  </li>

                </ul>

                <div className="mt-4">

                  <a
                    href={edu.certificate}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    View Certificate
                  </a>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>

  )
}

export default EducationSection