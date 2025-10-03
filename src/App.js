import React, { Component } from 'react';
import { Provider } from "react-redux";
import PropTypes from 'prop-types';
// importing bootstraps
import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import store from './store/configureStore';
import './App.css'
import {BrowserRouter} from 'react-router-dom';

// importing files
import Routes from './routes';
import Header from './common/Header'
import Footer from './common/Footer'

class App extends Component {
    static defaultProps = {
        store: PropTypes.object.isRequired,
        history: PropTypes.object.isRequired
      };
    
  render = () =>  (
      <div>
        <Provider store={store}>
            <BrowserRouter>
                    <div>
                    <Header />
                        <Routes />
                    <Footer />
                    </div>
            </BrowserRouter>
        </Provider>
    </div>

  )
}

export default App;
