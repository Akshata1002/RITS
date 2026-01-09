import React, { useState } from "react";

const EmployeeProfile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [employee, setEmployee] = useState({
    name: "Akshata karkale",
    role: "Software Developer",
    department: "IT",
    email: "akshata.karkale@revappayyaitservices.com",
    phone: "+1 9036030880",
    location: "Banglore",
    joiningdate: "Oct 6, 2025",
    dob: "March 02, 2001",
    gender: "Female",
    status: "Active",
    skills: ["React", "Node.js", "Tailwind CSS", "TypeScript"],
  });

  const [tempEmployee, setTempEmployee] = useState(employee);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempEmployee({ ...tempEmployee, [name]: value });
  };

  const handleSave = () => {
    setEmployee(tempEmployee);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempEmployee(employee);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
          <h1 className="text-3xl font-bold">
            {isEditing ? (
              <input
                name="name"
                value={tempEmployee.name}
                onChange={handleChange}
                className="text-black px-2 py-1 rounded w-full md:w-auto"
              />
            ) : (
              employee.name
            )}
          </h1>

          <p className="text-lg mt-1">
            {isEditing ? (
              <input
                name="role"
                value={tempEmployee.role}
                onChange={handleChange}
                className="text-black px-2 py-1 rounded w-full md:w-auto"
              />
            ) : (
              employee.role
            )}
          </p>

          <p className="text-sm opacity-90">{employee.department}</p>

          <span className="inline-block mt-3 px-3 py-1 text-sm rounded-full bg-green-500">
            {employee.status}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            <ul className="space-y-3 text-gray-700">
              {[
                { label: "Email", name: "email" },
                { label: "Phone", name: "phone" },
                { label: "Location", name: "location" },
                { label: "Gender", name: "gender" },
                { label: "Date of Birth", name: "dob" },
                { label: "Joiningdate", name: "joiningdate" },
              ].map((field) => (
                <li key={field.name}>
                  <span className="font-medium">{field.label}: </span>
                  {isEditing ? (
                    <input
                      name={field.name}
                      value={tempEmployee[field.name]}
                      onChange={handleChange}
                      className="border px-2 py-1 rounded w-full mt-1"
                    />
                  ) : (
                    employee[field.name]
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {employee.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t flex justify-end gap-3">
          {isEditing ? (
            <>
              <button
                onClick={handleCancel}
                className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
