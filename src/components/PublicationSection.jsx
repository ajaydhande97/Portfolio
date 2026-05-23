function PublicationSection(){

  return(

    <div className="container py-5" id="publication">

      <h1 className="section-title">
        Publication
      </h1>

      <div className="card project-card shadow-lg p-5">

        <h1
          className="fw-bold"
          style={{
            fontSize:"36px"
          }}
        >
          Cervical Spine Fracture Detection Using Deep Learning
        </h1>

        <h3
          className="text-primary mt-4"
          style={{
            fontSize:"24px"
          }}
        >
          International Conference, Indira College of Engineering and Management, Pune
        </h3>

        <ul className="mt-4">

          <li
            style={{
              fontSize:"19px",
              lineHeight:"40px"
            }}
          >
            Published research paper on cervical spine fracture detection using deep learning techniques.
          </li>

          <li
            style={{
              fontSize:"20px",
              lineHeight:"40px"
            }}
          >
            Worked as Co-Author in international conference publication.
          </li>

          <li
            style={{
              fontSize:"20px",
              lineHeight:"40px"
            }}
          >
            Presented innovative AI-based medical image analysis approach.
          </li>

        </ul>

        <h4 className="mt-4">
          Co-Author | April 2025
        </h4>

        <div className="mt-4">

          <a
            href="/Tejas_Publication_Certificate.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            View Publication Certificate
          </a>

        </div>

      </div>

    </div>

  )
}

export default PublicationSection