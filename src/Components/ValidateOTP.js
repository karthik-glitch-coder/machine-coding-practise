import { useEffect, useRef, useState } from "react";

//Video details - OTP input (NamasteDev Crack FE interview - Ep-05 | OTP Input)
const ValidateOTP = () => {
  const OTP_INPUTBOX_COUNT = 5;

  const refArr = useRef([]);

  const [inputArr, setInputArr] = useState(
    new Array(OTP_INPUTBOX_COUNT).fill("")
  );

  useEffect(() => {
    refArr.current[0]?.focus();
  }, []);

  const handleOnChange = (value, index, e) => {
    //debugger;
    if (isNaN(value)) return;
    const newValue = value.trim();
    const newArr = [...inputArr];
    newArr[index] = newValue.slice(-1);
    setInputArr(newArr);

    if (e.nativeEvent.inputType !== "deleteContentBackward") {
      refArr.current[index + 1]?.focus();
    }
  };

  const handleOnKeyDown = (e, index) => {
    if (!e.target.value && e.key === "Backspace") {
      refArr.current[index - 1]?.focus();
    }
  };

  return (
    <div>
      <h1>Validate OTP</h1>

      {inputArr.map((input, index) => (
        <input
          className="otp-input"
          key={index}
          type="text"
          value={inputArr[index]}
          onChange={(e) => handleOnChange(e.target.value, index, e)}
          ref={(input) => (refArr.current[index] = input)}
          onKeyUp={(e) => handleOnKeyDown(e, index)}
        />
      ))}
    </div>
  );
};

export default ValidateOTP;
