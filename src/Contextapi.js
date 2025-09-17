import { createContext, useContext, useState } from "react";
const [ counter, setCounter] = useState();
setCounter(1);



function Contextapi(){
  const array = [1,2,3,4];
  const sample = createContext(array);
  return (
    <Provider data= {sample}>
        <Component1>
      </Component1>
    </Provider>
    
  )
}

function Component1(
  const data = useContext(sample);
)
export default Contextapi;