function ContactSection(){

  return(

    <div className="container py-5" id="contact">

      <h1 className="section-title">
        Contact
      </h1>

      <div className="card project-card shadow-lg p-5">

        <h1
          className="fw-bold"
          style={{
            fontSize:"32px"
          }}
        >
          Get In Touch
        </h1>

        <h3
          className="text-primary mt-4"
          style={{
            fontSize:"22px"
          }}
        >
          Contact Information
        </h3>

        <ul className="mt-4">

          <li
            style={{
              fontSize:"19px",
              lineHeight:"40px",
              marginBottom:"18px"
            }}
          >
            <strong>Phone:</strong>
            {' '}
            +91 8007350155
          </li>

          <li
            style={{
              fontSize:"19px",
              lineHeight:"40px",
              marginBottom:"18px"
            }}
          >
            <strong>Email:</strong>
            {' '}
            tejasdhande1703@gmail.com
          </li>

          <li
            style={{
              fontSize:"19px",
              lineHeight:"40px",
              marginBottom:"18px"
            }}
          >
            <strong>LinkedIn:</strong>
            {' '}
            linkedin.com/in/tejas-dhande-193ab3268/
          </li>

          <li
            style={{
              fontSize:"19px",
              lineHeight:"40px",
              marginBottom:"18px"
            }}
          >
            <strong>GitHub:</strong>
            {' '}
            github.com/tejasdhande17
          </li>

          <li
            style={{
              fontSize:"19px",
              lineHeight:"40px",
              marginBottom:"18px"
            }}
          >
            <strong>LeetCode:</strong>
            {' '}
            leetcode.com/tejasdhande17
          </li>

        </ul>

        <div className="mt-4">

          <a
            href="mailto:tejasdhande1703@gmail.com"
            className="btn btn-primary me-3"
          >
            Send Email
          </a>

          <a
            href="https://github.com/tejasdhande17"
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark me-3"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/tejas-dhande-193ab3268/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-info"
          >
            LinkedIn
          </a>

        </div>

      </div>

    </div>

  )
}

export default ContactSection