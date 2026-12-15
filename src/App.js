import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import TokenExpiryHandler from './components/TokenExpiryHandler';
import Navbar from './components/Navbar';
import PatientList from './pages/patients/PatientList';
import DoctorList from './pages/doctors/DoctorList';
import AppointmentList from './pages/appointments/AppointmentList';
import VisitList from './pages/visits/VisitList';
import LoginPage from './pages/auth/LoginPage';
import CreateUserPage from './pages/auth/CreateUserPage';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<CreateUserPage />} />
                    <Route
                        path="/*"
                        element={
                            <PrivateRoute>
                                <TokenExpiryHandler>
                                    <div className="app-layout">
                                        <Navbar />
                                        <div className="main-content">
                                            <Routes>
                                                <Route path="/" element={<PatientList />} />
                                                <Route path="/doctors" element={
                                                    <PrivateRoute roles={['ADMIN']}>
                                                        <DoctorList />
                                                    </PrivateRoute>
                                                } />
                                                <Route path="/appointments" element={<AppointmentList />} />
                                                <Route path="/visits" element={<VisitList />} />
                                            </Routes>
                                        </div>
                                    </div>
                                </TokenExpiryHandler>
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
