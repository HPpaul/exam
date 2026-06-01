import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProductPage from './pages/ProductPage';
import WarehousePage from './pages/WarehousePage';
import TransactionPage from './pages/TransactionPage';
import ReportPage from './pages/ReportPage';
import Layout from './components/Layout';

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductPage />} />
          <Route path="warehouses" element={<WarehousePage />} />
          <Route path="transactions" element={<TransactionPage />} />
          <Route path="reports" element={<ReportPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
