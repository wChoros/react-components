import React, {useState} from 'react'
import MyFunctionComponent from "./components/MyFunctionComponent/MyFunctionComponent";
import MyClassComponent from "./components/MyClassComponent/MyClassComponent";
import FunctionWithEffect from "./components/FunctionWithEffect/FunctionWithEffect";
import ClassWithEffect from "./components/ClassWithEffect/ClassWithEffect";


function App() {
  const [a, setA] = useState(false)

  const changeState = () => {
    setA(prev => !prev)
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: '100%',
          justifyContent: 'space-between',
          gap: '20px'
        }}
      >
        <div
          style={{
            width: '100%'
          }}
        >
          {/*<MyFunctionComponent />*/}
          <FunctionWithEffect a={a} />
        </div>
        <div
          style={{
            width: '100%'
          }}
        >
          {/*<MyClassComponent />*/}
          {a && (
            <ClassWithEffect a={a} />
          )}
        </div>
      </div>
      <div>
        <button onClick={changeState}>Zmiana statu</button>
      </div>
    </div>
  )
}

export default App;
