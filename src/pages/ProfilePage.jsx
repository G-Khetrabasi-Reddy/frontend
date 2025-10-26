import { updateCustomer } from "../api/customerApi";
import UpdateCustomerForm from "../components/customer/UpdateCustomerForm";
import useAuth from "../hooks/useAuth"; // Import useAuth

const ProfilePage = () => {
  // Get the new 'updateUser' function
  const { user, updateUser } = useAuth();
  
  const handleUpdateProfile = async (updatedCustomer) => {
    try {
      // This calls the MOCKED updateCustomer API
      const res = await updateCustomer(updatedCustomer);
      alert(res.message);
      
      // This now calls the new context function
      updateUser(updatedCustomer);

    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  if (!user) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">My Profile</h1>
      <UpdateCustomerForm 
        existingCustomer={user} 
        onUpdate={handleUpdateProfile} 
      />
    </div>
  );
};

export default ProfilePage;