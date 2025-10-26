import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import AddCustomerForm from '../components/customer/AddCustomerForm'; //

const SignupPage = () => {
    const auth = useAuth();
    const navigate = useNavigate();

    const handleSignup = async (customerData) => {
        try {
            // We will modify AddCustomerForm in the next step
            // to pass the new 'password' field.
            await auth.signup(customerData);
            navigate('/'); // On success, log in and go to homepage
        } catch (err) {
            console.error(err);
            alert("Signup Failed: " + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="w-full max-w-4xl">
            {/* We will modify AddCustomerForm to accept 'onAdd' and 'isSignup' */}
            <AddCustomerForm onAdd={handleSignup} isSignup={true} />
            
            <p className="text-center text-sm mt-4">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-blue-600 hover:underline">
                    Log In
                </Link>
            </p>
        </div>
    );
};

export default SignupPage;