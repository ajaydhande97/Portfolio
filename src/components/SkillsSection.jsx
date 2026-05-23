function SkillsSection(){

  const skills = [

    {
      title:"Languages",
      value:"Java, C++"
    },

    {
      title:"Core Concepts",
      value:"DSA, OOP"
    },

    {
      title:"Backend",
      value:"Spring Boot, REST API"
    },

    {
      title:"Frontend",
      value:"HTML5, CSS3, JavaScript, ReactJS, Bootstrap"
    },

    {
      title:"Database",
      value:"MySQL, MongoDB"
    },

    {
      title:"Tools",
      value:"Git, GitHub, Postman, API Testing"
    }

  ]

  return(

    <div className="container py-5" id="skills">

      <h1 className="section-title">
        Technical Skills
      </h1>

      <div className="row">

        {
          skills.map((skill,index)=>(

            <div className="col-md-6 mb-4" key={index}>

              <div className="card project-card shadow-lg p-4 h-100">

                <h2
                  className="text-primary fw-bold"
                  style={{
                    fontSize:"30px"
                  }}
                >
                  {skill.title}
                </h2>

                <p
                  className="mt-4"
                  style={{
                    fontSize:"22px",
                    lineHeight:"40px"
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

  )
}

export default SkillsSection