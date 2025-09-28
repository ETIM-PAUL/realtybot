import React, { useState } from 'react';
import { Dialog, DialogPanel, Tab } from '@headlessui/react';
import toast, { Toaster } from 'react-hot-toast';



const AccountModal = ({ setUserDetails, isOpen, onClose }) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginId, setLoginId] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupId, setSignupId] = useState('');
  const [signupName, setSignupName] = useState('');

  const handleLogin = async () => {
    if (loginEmail==="" || loginId==="") {
      toast.error("Please enter all details");
      return;
    }
    try {
      setIsLoading(true);
      // Replace with your actual API endpoint
      const response = await fetch(`https://api.sensay.io/v1/users/${loginId}`, {
        method: 'GET', // HTTP method
        headers: {
          'Content-Type': 'application/json',
          'X-ORGANIZATION-SECRET':import.meta.env.VITE_SENSY_API_KEY,
          'X-API-Version':"2025-03-25"
        },
      });

      // Parse the JSON response
      const data = await response.json();
      // Check if the response is successful
      if (!data.success) {
        throw new Error(`HTTP error! Status: ${response.success}`);
      }
      // Return the data in a consistent format
      localStorage.setItem("user_details", JSON.stringify({
        "name": data?.name,
        "email": data?.email,
        "id": data?.id,
        "linkedAccounts": data?.linkedAccounts
    }))
    setUserDetails({
      "name": data?.name,
      "email": data?.email,
      "id": data?.id,
      "linkedAccounts": data?.linkedAccounts
  })
    toast.success('Login successful!');
    onClose();
    } catch (error) {
      // Handle errors
      toast.error('Login failed. Please try again.');
      return {
        success: false,
        error: error.message,
      };
    }
  };


  const handleSignUp = async () => {
    if (signupName==="" || signupEmail==="" || signupId==="") {
      toast.error("Please enter all details");
      return;
    }
    try {
      // Replace with your actual API endpoint
      const response = await fetch(`https://api.sensay.io/v1/users/${this.baseUrl}`, {
        method: 'POST', // HTTP method
        headers: {
          'Content-Type': 'application/json',
          'X-ORGANIZATION-SECRET':import.meta.env.VITE_SENSY_API_KEY,
          'X-API-Version':"2025-03-25"
        },
        body: JSON.stringify(
          {
          "name":signupName,
          "email":signupEmail,
          "id":signupId,
          }
        )
      });
      
      // Parse the JSON response
      const data = await response.json();
      // Check if the response is successful
      if (!data.success) {
        throw new Error(`HTTP error! Status: ${response.success}`);
      }
      setSelectedTab(0);
      toast.success('Signup successful!, Please Login');
      onClose();
    } catch (error) {
      // Handle errors
      toast.error('Signup failed. Please try again.');
      return {
        success: false,
        error: error.message,
      };
    }
  };

  return (
    <>
      <Toaster />
        <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={onClose}>
          <div className="fixed inset-0 z-10 bg-black opacity-70 w-screen overflow-y-auto">
          <div className="flex min-h-full w-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <div className="inline-block w-full max-w-md p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
                <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
                  <Tab.List className="flex space-x-1 rounded-xl bg-blue-900/20 p-1">
                    <Tab
                      className={({ selected }) =>
                        `w-full cursor-pointer rounded-lg py-2.5 text-sm font-medium leading-5 text-blue-700 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2 ${
                          selected ? 'bg-white shadow' : 'text-blue-100 hover:bg-white/[0.12] hover:text-black'
                        }`
                      }
                    >
                      Login
                    </Tab>
                    <Tab
                      className={({ selected }) =>
                        `w-full cursor-pointer rounded-lg py-2.5 text-sm font-medium leading-5 text-blue-700 ring-white ring-opacity-60 ring-offset-2 ring-offset-blue-400 focus:outline-none focus:ring-2 ${
                          selected ? 'bg-white shadow' : 'text-blue-100 hover:bg-white/[0.12] hover:text-black'
                        }`
                      }
                    >
                      Sign Up
                    </Tab>
                  </Tab.List>
                  <Tab.Panels className="mt-2">
                    <Tab.Panel>
                      <div className="space-y-4 text-black">
                        <input
                          type="email"
                          placeholder="Email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="ID"
                          value={loginId}
                          onChange={(e) => setLoginId(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none"
                        />

                        <div className='flex justify-between gap-2'>
                        <button
                          onClick={() => onClose()}
                          className="w-full cursor-pointer px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                        >
                          Close
                        </button>
                        <button
                          onClick={handleLogin}
                          className="w-full cursor-pointer px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Login
                        </button>

                        </div>
                      </div>
                    </Tab.Panel>
                    <Tab.Panel>
                      <div className="space-y-4">
                        <input
                          type="email"
                          placeholder="Email"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="ID"
                          value={signupId}
                          onChange={(e) => setSignupId(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Name"
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none"
                        />
                        <button
                          onClick={handleSignUp}
                          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Sign Up
                        </button>
                      </div>
                    </Tab.Panel>
                  </Tab.Panels>
                </Tab.Group>
                
              </div>
            </DialogPanel>
          </div>
          </div>
        </Dialog>
    </>
  );
};

export default AccountModal;
