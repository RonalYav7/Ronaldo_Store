import React, { useContext } from "react";
import { StudentContext } from "./StudentContext";

const StudentComponent = () => {
  const { students, setStudents } = useContext(StudentContext);

  const updateStudent = () => {
    setStudents({
      id: 2,
      name: "Tommy",
      age: 31,
      address: "Birmingham"
    });
  };

  const resetStudent = () => {
    setStudents({
      id: 1,
      name: "John",
      age: 25,
      address: "London"
    });
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
        <h2 className="text-2xl font-bold text-white text-center">
          Student Profile
        </h2>
        <div className="w-16 h-1 bg-white mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Student Info Card */}
      <div className="p-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">
                {students.id}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                {students.name}
              </h3>
              <p className="text-gray-600">Student ID: #{students.id}</p>
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 gap-3 mt-4">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-green-600">👤</span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Age</p>
                <p className="font-semibold text-gray-800">{students.age} years</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                <span className="text-orange-600">📍</span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-semibold text-gray-800">{students.address}</p>
              </div>
            </div>
          </div>

          {/* Status Indicator */}
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">Profile Status</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex space-x-3">
          <button
            onClick={updateStudent}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Update Profile
          </button>
          <button
            onClick={resetStudent}
            className="px-4 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default StudentComponent;