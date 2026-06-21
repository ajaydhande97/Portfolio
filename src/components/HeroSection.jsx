import React from "react";
import AjayImage from "../assets/Ajay.jpeg";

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
                src={AjayImage}
                alt="Ajay Dhande"
                className="img-fluid"
                style={{
                  width: "350px",
                  height: "350px",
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
                Ajay Dhande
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
                Assistant Manager
              </h2>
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
              <h2
                style={{
                  fontSize: "40px",
                  color: "#2563eb",
                  fontWeight: "bold",
                  marginBottom: "35px",
                }}
              >
                Professional Synopsis
              </h2>

              <ul
                style={{
                  fontSize: "20px",
                  lineHeight: "45px",
                  color: "#111827",
                  paddingLeft: "28px",
                  marginBottom: "0",
                }}
              >
                <li>
                  Dedicated and results-oriented Mechanical Engineer with 9+ years of experience in Paint Shop Operations.
                </li>

                <li>
                  Specialized in Liquid Painting (Robotic, Reciprocator, Sames Aero-bell), Powder Coating (ITW Gema), PT (Phosphating), ECED and ACED Coating.
                </li>

                <li>
                  Experienced in PVC Sealer Applications, Hanger Design, and handling CRCA, BHS, and SAP substrates.
                </li>

                <li>
                  Skilled in SCADA, TPM, Team Management, Process Improvement, and Manufacturing Excellence.
                </li>

                <li>
                  Proven ability to improve productivity, reduce costs, and enhance quality through continuous improvement initiatives.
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