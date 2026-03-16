import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Suspense, lazy } from 'react';
import { loadWithDelay } from './utils/loadWithDelay';
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import HomeComponent from './components/HomeComponent';
import MainComponent from './components/MainComponent';
import { FoodContextProvider } from './context/FoodContext';


const LoginForm = lazy(() => loadWithDelay(() => import('./components/LoginForm'), 2000));
function App() {
  return (
    <FoodContextProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <HeaderComponent />
          <main className="flex-grow-1">
            <Suspense fallback={<p className='alert alert-danger'>Loading...</p>}>
              <Routes>
                <Route path="/" element={<HomeComponent />} />
                <Route path="/store" element={<MainComponent />} />
                <Route path="/login" element={
                  <div className="col-lg-6 mx-auto">
                    <LoginForm />
                  </div>
                } />
              </Routes>
            </Suspense>
          </main>
          <FooterComponent />
        </div>
      </Router>
    </FoodContextProvider>
  );
}

export default App;
