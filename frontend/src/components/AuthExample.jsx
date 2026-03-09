import React from 'react';
import ProtectedRoute from './ProtectedRoute';

// Example of how to use the authentication components
const AuthExample = () => {
    return (
        <div>
            {/* Public routes - accessible to everyone */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            {/* Protected routes - only accessible to authenticated users */}
            <Route path="/profile" element={
                <ProtectedRoute>
                    <Profile />
                </ProtectedRoute>
            } />
            
            <Route path="/settings" element={
                <ProtectedRoute>
                    <Settings />
                </ProtectedRoute>
            } />
        </div>
    );
};

// Usage in App.js:
// import { AuthProvider } from './contexts/AuthContext';
// 
// function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <Routes>
//           {/* Your routes here */}
//         </Routes>
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

export default AuthExample;
