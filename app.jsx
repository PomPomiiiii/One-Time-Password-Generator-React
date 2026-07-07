const { useState, useEffect, useRef } = React;

export const OTPGenerator = () => {
  
  const [code, setCode] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);

  const generateCode = () => {
    const randomOTP = Math.floor(100000 + Math.random() * 900000);
    setCode(randomOTP);
    setTimeLeft(5);
  }

  useEffect(() => {
    if(timeLeft === 0) return;
    
    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000)

    return () => clearTimeout(timer);
  }, [timeLeft]);

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display">
        {code ? code : "Click 'Generate OTP' to get a code"}
      </h2>
      <p id="otp-timer" aria-live="assertive">
        {timeLeft > 0
          ? `Expires in: ${timeLeft} seconds`
          : code
          ? "OTP expired. Click the button to generate a new OTP."
          : ""}
      </p>
      <button 
        onClick={generateCode} 
        id="generate-otp-button"
        disabled={timeLeft > 0}
        >
          Generate OTP
      </button>
    </div>
  )
};