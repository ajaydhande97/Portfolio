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
              <img
                src={AjayImage}
                alt="Ajay Dhande"
                className="img-fluid"
                style={{
                  width: "420px",
                  height: "420px",
                  borderRadius: "50%",
                  objectFit: "contain",
                  objectPosition: "center",
                  background: "#fff",
                  padding: "12px",
                  border: "8px solid #dbeafe",
                  boxShadow: "0 0 25px rgba(59,130,246,0.2)",
                }}
              />

              <h1
                style={{
                  fontSize: "60px",
                  fontWeight: "bold",
                  color: "#111827",
                  marginTop: "30px",
                  marginBottom: "10px",
                }}
              >
                Ajay Dhande
              </h1>

              <h2
                style={{
                  fontSize: "30px",
                  fontWeight: "600",
                  color: "#2563eb",
                  marginBottom: "10px",
                }}
              >
                Assistant Manager – Paint Shop
              </h2>

              <p
                style={{
                  fontSize: "22px",
                  color: "#6b7280",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                IFB Industries, Goa
              </p>

              <p
                style={{
                  fontSize: "18px",
                  color: "#6b7280",
                  marginBottom: "0",
                }}
              >
                Manufacturing Excellence | Lean | TPM | SAP S/4 HANA
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-7">
            <div
              style={{
                background: "white",
                borderRadius: "28px",
                padding: "60px",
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
                Professional Summary
              </h2>

              <ul
                style={{
                  fontSize: "20px",
                  lineHeight: "42px",
                  color: "#111827",
                  paddingLeft: "28px",
                  marginBottom: "0",
                }}
              >
                <li>
                  Dedicated and Results-Oriented Mechanical Engineer with 9+ years of experience in Paint Shop Operations across Automotive and Consumer Durable industries.
                </li>

                <li>
                  Expertise in Liquid Painting, Powder Coating, PT (Phosphating), ECED, ACED Coating, PVC Sealer Applications, and Hanger Design.
                </li>

                <li>
                  Skilled in SAP S/4 HANA, SCADA Systems, Lean Manufacturing, TPM, Kaizen, and Continuous Improvement methodologies.
                </li>

                <li>
                  Strong experience in production planning, process optimization, team leadership, vendor management, and manufacturing productivity.
                </li>

                <li>
                  Proven track record of delivering cost reduction, quality improvement, operational excellence, and productivity enhancement initiatives.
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