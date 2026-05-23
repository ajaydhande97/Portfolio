import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

function NavbarComponent(){

  const downloadPDF = () => {

    const input = document.getElementById('portfolio')

    html2canvas(input,{
      scale:2
    }).then((canvas)=>{

      const imgData = canvas.toDataURL('image/png')

      const pdf = new jsPDF('p','mm','a4')

      const pdfWidth = pdf.internal.pageSize.getWidth()

      const pdfHeight =
        (canvas.height * pdfWidth) / canvas.width

      pdf.addImage(
        imgData,
        'PNG',
        0,
        0,
        pdfWidth,
        pdfHeight
      )

      pdf.save('Tejas_Dhande_Portfolio.pdf')

    })

  }

  return(

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">

      <div className="container">

        <a
          className="navbar-brand fw-bold"
          href="#home"
          style={{
            fontSize:"32px",
            color:"white"
          }}
        >
          Tejas Dhande
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a className="nav-link text-white fs-5" href="#education">
                Education
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white fs-5" href="#skills">
                Skills
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white fs-5" href="#projects">
                Projects
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white fs-5" href="#publication">
                Publication
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-white fs-5" href="#contact">
                Contact
              </a>
            </li>

            {/* DOWNLOAD RESUME */}
            <li className="nav-item ms-3">

              <a
                href="/Tejas_Dhande_CV.pdf"
                download="Tejas_Dhande_CV.pdf"
                className="btn btn-primary px-4 py-2"
                style={{
                  borderRadius:"10px",
                  fontSize:"17px",
                  fontWeight:"600"
                }}
              >
                Download Resume
              </a>

            </li>

          </ul>

        </div>

      </div>

    </nav>

  )
}

export default NavbarComponent