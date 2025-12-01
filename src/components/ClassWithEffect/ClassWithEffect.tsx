import React from "react";

export default class ClassWithEffect extends React.Component<any, any> {
  constructor(props: {a: boolean}) {
    super(props);
    this.state = {
      x: false
    }
  }


  componentDidMount() {
    console.log('componentDidMount - odpowiednik useEffect w klasie')
    this.setState({
      x: !this.state.x
    })
  }

  componentDidUpdate(prevProps: Readonly<any>, prevState: Readonly<any>, snapshot?: any) {
    console.log('componentDidUpdate - odpowiednik useEffect w klasie')
  }

  componentWillUnmount() {
    console.log('componentWillUnmount - prawie odpowiednik czyszczenia po useEffect')
  }

  render() {
    return <>Tu jest komponent klasowy</>
  }
}
