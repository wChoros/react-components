import React, {Fragment} from "react";

export default class MyClassComponent extends React.Component<any, any> {

  constructor(props: any) {
    super(props);
    this.state = {
      hello: 'world',
      key: '',
      value: '',
    }
  }

  onSubmit = (e: any) =>  {
    e.preventDefault()

    this.setState({
      [this.state.key]: this.state.value,
      key: '',
      value: ''
    })
  }

  render() {
    return <div>
      <h2>Klasowy</h2>
      <pre>
        {Object.keys(this.state)
          .filter(k => k !== 'key' && k !== 'value')
          .map(key => (
            <Fragment key={key}>
              {key}: {this.state[key]} <br />
            </Fragment>
          ))}
      </pre>
      <hr/>
      <form onSubmit={this.onSubmit}>
        <div>
          <label htmlFor="key">Klucz</label>
          <input
            type="text"
            id="key"
            value={this.state.key}
            onChange={(e) => this.setState({key: e.target.value})}
          />
        </div>
        <div>
          <label htmlFor="value">Wartość</label>
          <input
            type="text"
            id="value"
            value={this.state.value}
            onChange={(e) => this.setState({value: e.target.value})}
          />
        </div>
        <button>
          Dodaj
        </button>
      </form>
    </div>
  }
}
