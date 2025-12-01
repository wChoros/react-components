import {Fragment, useState} from "react";

export default function MyFunctionComponent() {
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')

  const [state, setState] = useState<any>({
    hello: 'world'
  })

  const onSubmit = (e: any) => {
    e.preventDefault()

    setState((prev: any) => ({
      ...prev,
      [key]: value
    }))

    setKey('')
    setValue('')
  }

  return <div>
    <h2>
      Funkcyjny
    </h2>
    <pre>
      {Object.keys(state).map(key => (
        <Fragment key={key}>
          {key}: {state[key]} <br />
        </Fragment>
      ))}
    </pre>
    <hr/>
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="key">Klucz</label>
        <input
          type="text"
          id="key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="value">Wartość</label>
        <input
          type="text"
          id="value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
      <button>
        Dodaj
      </button>
    </form>
  </div>
}
