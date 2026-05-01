import { useRef, useState } from 'react'
import html2canvas from 'html2canvas';
import jsPDF from "jspdf";


import Metrobank from './assets/metrobank-cheque.png'
import BPI from './assets/bpi-cheque.png'


function App() {
  const dialogRef = useRef(null);
  const chequeRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    amountWords: '',
    month: '',
    date: '',
    year: '',
    amountPesos: '',
    template: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    dialogRef.current.showModal()

  }

  const onChange = (e) => {
    const {name, value} = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:value
    }))

  }

  const downloadPDF = async () => {
    const element = chequeRef.current;

    const canvas = await html2canvas(element, {
      scale: 1,
      backgroundColor: "#ffffff",
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4", // 👈 A4 paper
    });

    const pageWidth = 210;
    const pageHeight = 297;

    const chequeWidth = 210;
    const chequeHeight = 76;

    // TOP LEFT POSITION
    const x = 0;
    const y = -2;

    pdf.addImage(imgData, "PNG", x, y, chequeWidth, chequeHeight);

    pdf.save("cheque.pdf");
  };


  return (
    <div className='app'>
      <form onSubmit={handleSubmit}>
        <h1 style={{fontSize:'28px', textAlign:'center', marginBottom:'1rem'}}>PRINT CHEQUE GENERATOR</h1>
        <div>
          <input type="text" placeholder='Enter Name' name='name' className='input-field' value={formData.name} onChange={onChange} />
        </div>

        <div>
          <input type="text" placeholder='Enter Amount in Words' name='amountWords' className='input-field' value={formData.amountWords} onChange={onChange} />
        </div>

        <div className='input-field-date-wrapper'>
          <input type="text" placeholder='Enter Month ' name='month' className='input-field' value={formData.month} onChange={onChange} />
          <span>-</span>
          <input type="text" placeholder='Enter Date ' name='date' className='input-field' value={formData.date} onChange={onChange} />
          <span>-</span>
          <input type="text" placeholder='Enter Year ' name='year' className='input-field' value={formData.year} onChange={onChange} />
        </div>

        <div>
          <input type="text" placeholder='Enter Amount' name='amountPesos' className='input-field' value={formData.amountPesos} onChange={onChange} />
        </div>

        <div>
          <select className='input-field select' name='template' value={formData.template} onChange={onChange}>
            <option value="">Select Cheque</option>
            <option value="metrobank">Metrobank</option>
            <option value="bpi">BPI</option>
          </select>
        </div>

        <button className='btn'>Generate</button>
      </form>

      <dialog ref={dialogRef}>
        <div className='preview-wrapper'>
          <div className='cheque-container' ref={chequeRef}>
            {/* <div className='cheque-preview' >
            </div> */}

            <p className={`cheque-name ${formData.template === 'metrobank'? 'metrobank': 'bpi'}`}>{formData.name}</p>
            <p className={`cheque-amount-words ${formData.template === 'metrobank'? 'metrobank':'bpi'}`}>{formData.amountWords}</p>

            <p className={`cheque-date ${formData.template === 'metrobank'? 'metrobank':'bpi'}`}>{formData.date}</p>
            <p className={`cheque-month ${formData.template === 'metrobank'? 'metrobank':'bpi'}`}>{formData.month}</p>
            <p className={`cheque-year ${formData.template === 'metrobank'? 'metrobank':'bpi'}`}>{formData.year}</p>

            <p className={`cheque-amount-pesos ${formData.template === 'metrobank'? 'metrobank':'bpi'}`}>{formData.amountPesos}</p>
          </div>
          <div className='button-container'> 
            <button className='btn' onClick={() => dialogRef.current.close()}>Cancel</button>
            <button className='btn' onClick={downloadPDF}>Download</button>
          </div>
        </div>
      </dialog>
    </div>
  )
}

export default App
