function ProjectsSection(){

  const projects = [

    {
      title:"HireFlow : Interview Scheduling Platform",

      tech:"ReactJS, Spring Boot, MySQL",

      link:"https://hire-flow-interview-scheduling-plat.vercel.app/",

      desc:[
        "Developed a web-based system to manage students, interviewers, and interview schedules.",

        "Maintains organized records of candidates and interviewer details.",

        "Enables easy scheduling and tracking of interviews in one platform.",

        "Reduced manual work by automating the interview management process.",

        "Provides a clear overview of the complete hiring workflow."
      ]
    },

    {
      title:"SmartKhata : Billing and Credit Tracking System",

      tech:"ReactJS, Spring Boot, MySQL",

      link:"https://smart-khata-ochre.vercel.app/",

      desc:[
        "Developed a lightweight billing system for seamless invoice generation.",

        "Implemented product-wise billing to ensure high accuracy and minimize errors.",

        "Designed automated real-time tracking of customer dues and credit balances.",

        "Integrated support for partial and full payments to speed up transaction processing."
      ]
    }

  ]

  return(

    <div className="container py-5" id="projects">

      <h1 className="section-title">
        Projects
      </h1>

      <div className="row">

        {
          projects.map((project,index)=>(

            <div className="col-md-6 mb-4" key={index}>

              <div className="card project-card shadow-lg p-4 h-100">

                <h2
                  className="fw-bold"
                  style={{
                    fontSize:"30px"
                  }}
                >
                  {project.title}
                </h2>

                <h4
                  className="text-primary mt-3"
                  style={{
                    fontSize:"22px"
                  }}
                >
                  {project.tech}
                </h4>

                <ul className="mt-4">

                  {
                    project.desc.map((point,i)=>(

                      <li
                        key={i}
                        style={{
                          fontSize:"19px",
                          lineHeight:"35px",
                          marginBottom:"10px"
                        }}
                      >
                        {point}
                      </li>

                    ))
                  }

                </ul>

                <div className="mt-4">

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Live Project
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

export default ProjectsSection