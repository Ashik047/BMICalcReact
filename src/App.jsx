import './App.css'
import { useState } from 'react';
import { TextField, Stack, Button } from "@mui/material"

function App() {
  // defining the necessary hooks
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [result, setResult] = useState(0);
  const [invalidWeight, setInvalidWeight] = useState(false);
  const [invalidHeight, setInvalidHeight] = useState(false);
  const [category, setCategory] = useState(null);
  const [categoryColor, setCategoryColor] = useState(null);

  // function to validate the inputs
  function validateInput(inputData) {
    const { name, value } = inputData;
    if (name === "weight") {
      setWeight(value);
      if (!!value.match(/^[0-9]*.?[0-9]+$/)) {
        setInvalidWeight(false);
      } else {
        setInvalidWeight(true);
      }
    } else if (name === "height") {
      setHeight(value);
      if (!!value.match(/^[0-9]*.?[0-9]+$/)) {
        setInvalidHeight(false);
      } else {
        setInvalidHeight(true);
      }

    }
  }

  // function to calculate the BMI
  function calcBMI() {
    if (height && weight) {
      let bmiValue = ((Math.floor((weight * 10000 / (height ** 2)) * 100)) / 100);
      setResult(bmiValue);

      if (bmiValue < 18.5) {
        setCategory("UnderWeight");
        setCategoryColor("text-warning fw-bolder fs-1 mt-3");
      } else if (bmiValue < 25) {
        setCategory("Normal");
        setCategoryColor("text-success fw-bolder fs-1 mt-3");
      } else if (bmiValue < 30) {
        setCategory("Overweight");
        setCategoryColor("text-warning fw-bolder fs-1 mt-3");
      } else {
        setCategory("Obese");
        setCategoryColor("text-danger fw-bolder fs-1 mt-3");
      }
    } else {
      alert("Invalid Inputs");
    }
  }

  // function to reset the page
  function resetBMI() {
    setWeight(0);
    setHeight(0);
    setResult(0);
    setInvalidHeight(false);
    setInvalidWeight(false);
    setCategory(null);
    setCategoryColor(null);
  }

  return (
    <div className='outer__container container-fluid w-100 min-vh-100 d-flex justify-content-center align-items-center'>
      <div className='row w-100 h-100 d-flex justify-content-center align-items-center position-relative'>
        {/* the container */}
        <div className='inner__container col-xxl-4 bg-dark text-light text-center p-4 rounded-4 shadow col-lg-6 col-md-8 col-sm-10 col-12'>
          <h1 className='fw-bolder mt-4'>BMI Calculator</h1>
          <p className='fs-5'>Know your number. Know your body.</p>
          {/* condition that displays either the form or the output */}
          {!result ? (
            /* the form */
            <form>
              <TextField onChange={(e) => validateInput(e.target)} id="weight" label="Weight (Kg)" variant="outlined" className='border border-light bg-light form-control mt-4' name='weight' required value={weight || ""} />
              {/* invalid text */}
              {
                invalidWeight &&
                <div className="mt-1 text-danger text-start fw-bolder">Invalid Weight</div>
              }
              <TextField onChange={(e) => validateInput(e.target)} id="height" label="Height (cm)" variant="outlined" className='border border-light bg-light form-control mt-3' name='height' required value={height || ""} />
              {/* invalid text */}
              {
                invalidHeight &&
                <div className="mt-1 text-danger text-start fw-bolder">Invalid Height</div>
              }
              {/* submit button */}
              <Stack direction="row" spacing={2} className='mt-4 mx-auto d-flex justify-content-center'>
                <Button onClick={calcBMI} variant="contained" className='btn btn-lg btn-primary' disabled={invalidWeight || invalidHeight}>Calculate</Button>
              </Stack>
            </form>) :
            (
              /* output section */
              <div>
                <div className='bg-light text-dark p-3 rounded-3'>
                  <h3 className='fw-bolder fs-4'>Your BMI</h3>
                  <h2 className={categoryColor}>{result}</h2>
                  <h3 className={categoryColor}>{category}</h3>
                </div>
                {/* reset button */}
                <Stack direction="row" spacing={2} className='mt-4 mx-auto d-flex justify-content-center'>
                  <Button onClick={resetBMI} className='btn btn-lg btn-primary' variant="contained">Reset</Button>
                </Stack>
              </div>
            )
          }
        </div>
      </div>
      {/* footer text */}
      <p className='position-absolute bottom-0 text-center text-black fw-bolder'>Ashik Biju | 2025</p>
    </div>
  )
}

export default App
