import {Component} from 'react'
import Clock from './components/Clock'

import './App.css'

class App extends Component {
  state = {showColok: false}

  onToggleClock = () => {
    this.setState(prevState => {
      const {showColok} = prevState

      return {
        showColok: !showColok,
      }
    })
  }

  render() {
    const {showColok} = this.state
    return (
      <div className="app-container">
        <button
          type="button"
          className="toggle-button"
          onClick={this.onToggleClock}
        >
          {showColok ? 'Hide Clock' : 'Show Clock'}
        </button>
        {showColok && <Clock />}
      </div>
    )
  }
}

export default App


//see Live output here :- https://cbrshowclock.ccbp.tech