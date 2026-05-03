import { Component } from "react";

class LifecycleLogger extends Component {
    constructor(props) {
    super(props);
    console.log('LifecycleLogger constructor');
    this.state = {
       count:0
    };
  }
  
  componentDidMount() {
    console.log('LifecycleLogger mounted');
  }
incrementCount = () => {
    this.setState(prevState=>{
        return {count: prevState.count + 1}
    });
  }
  componentDidUpdate(prevProps, prevState) {
    if(prevState.count !== this.state.count){
        console.log(`Count changed from ${prevState.count} to ${this.state.count}`);
    }
  }
  componentWillUnmount() {
    console.log('LifecycleLogger will unmount');
  }
  render() {
    return (
    <div className="logger-container">
        <h2>Lifecycle logger component</h2>
        <p>Count: {this.state.count}</p>
        <button className="secondary-btn" onClick={this.incrementCount}>Update</button>
    </div>
);
  }
}
export default LifecycleLogger;