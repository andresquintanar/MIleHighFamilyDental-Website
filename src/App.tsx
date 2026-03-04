import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={
            <div className="container mx-auto py-20 text-center">
              <h1 className="text-4xl font-bold font-heading text-brand mb-4">Mile High Family Dental</h1>
              <p className="text-lg text-secondary">Page under construction</p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
