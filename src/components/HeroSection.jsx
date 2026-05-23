import React from "react";

function HeroSection() {
  return (
    <div
      id="home"
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        overflow: "hidden",
      }}
    >

      {/* HERO SECTION */}
      <div
        className="container-fluid"
        style={{
          padding: "70px 60px",
        }}
      >

        <div className="row align-items-center justify-content-center g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-5">

            <div
              style={{
                textAlign: "center",
              }}
            >

              {/* IMAGE */}
              <img
                src="/profile.jpg"
                alt="profile"
                className="img-fluid"
                style={{
                  width: "300px",
                  height: "300px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "6px solid #dbeafe",
                  boxShadow: "0 0 20px rgba(59,130,246,0.15)",
                }}
              />

              {/* NAME */}
              <h1
                style={{
                  fontSize: "72px",
                  fontWeight: "bold",
                  color: "#111827",
                  marginTop: "30px",
                }}
              >
                Tejas Dhande
              </h1>

              {/* ROLE */}
              <h2
                style={{
                  fontSize: "38px",
                  fontWeight: "600",
                  color: "#2563eb",
                  marginTop: "15px",
                }}
              >
                Java Full Stack Developer
              </h2>

              {/* STACK */}
              <p
                style={{
                  fontSize: "22px",
                  color: "#374151",
                  marginTop: "20px",
                  lineHeight: "38px",
                }}
              >
                Java | Spring Boot | ReactJS | REST APIs |
                MySQL | DSA | GitHub
              </p>

              {/* BUTTONS */}
              <div className="d-flex justify-content-center gap-3 mt-4">

                {/* GITHUB */}
                <a
                  href="https://github.com/tejasdhande17"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-light px-4 py-3"
                  style={{
                    border: "2px solid #dbeafe",
                    borderRadius: "12px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  GitHub
                </a>

                {/* LINKEDIN */}
                <a
                  href="https://www.linkedin.com/in/tejas-dhande-193ab3268/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-light px-4 py-3"
                  style={{
                    border: "2px solid #dbeafe",
                    borderRadius: "12px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  LinkedIn
                </a>

                {/* LEETCODE */}
                <a
                  href="https://leetcode.com/u/tejasdhande17/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-light px-4 py-3"
                  style={{
                    border: "2px solid #dbeafe",
                    borderRadius: "12px",
                    fontSize: "18px",
                    fontWeight: "600",
                  }}
                >
                  LeetCode
                </a>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-7">

            <div
              style={{
                background: "white",
                borderRadius: "28px",
                padding: "50px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
              }}
            >

              {/* TITLE */}
              <h2
                style={{
                  fontSize: "40px",
                  color: "#2563eb",
                  fontWeight: "bold",
                  marginBottom: "35px",
                }}
              >
                Career Objective
              </h2>

              {/* CONTENT */}
              <ul
                style={{
                  fontSize: "20px",
                  lineHeight: "60px",
                  color: "#111827",
                  paddingLeft: "28px",
                  marginBottom: "0",
                }}
              >

                <li>
                  Passionate Java Full Stack Developer with knowledge
                  of Java, Spring Boot, ReactJS, REST APIs and database technologies.
                </li>

                <li>
                  Skilled in building user-friendly web applications using modern frontend and backend technologies.
                </li>

                <li>
                  Good understanding of Object-Oriented Programming, Data
                  Structures & Algorithms, RESTful API development, and database
                  management systems.
                </li>
                
                <li>
                  Enthusiastic about solving real-world problems, writing clean
                  and efficient code, and continuously learning emerging
                  technologies.
                </li>
              </ul>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default HeroSection;