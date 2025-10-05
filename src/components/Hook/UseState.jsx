import React, { useState } from 'react';

const UseState = () => {
  const [name, setName] = useState('Uch Lyyav');
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('Male');
  const [isStudent, setIsStudent] = useState(true);
  const [hobbies, setHobbies] = useState(['Reading', 'Traveling', 'Gaming']);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Profile Form
        </h2>

        <div>
          <label htmlFor="name" className="block font-medium text-gray-700">
            Name:
          </label>
          <input
            className="w-full border border-gray-300 rounded-md p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none"
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="age" className="block font-medium text-gray-700">
            Age:
          </label>
          <input
            className="w-full border border-gray-300 rounded-md p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none"
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(parseInt(e.target.value))}
          />
        </div>

        <div>
          <label htmlFor="gender" className="block font-medium text-gray-700">
            Gender:
          </label>
          <select
            className="w-full border border-gray-300 rounded-md p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none"
            id="gender"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isStudent"
            checked={isStudent}
            onChange={(e) => setIsStudent(e.target.checked)}
          />
          <label htmlFor="isStudent" className="font-medium text-gray-700">
            Are you a student?
          </label>
        </div>

        <div>
          <label htmlFor="hobbies" className="block font-medium text-gray-700">
            Hobbies (comma separated):
          </label>
          <input
            className="w-full border border-gray-300 rounded-md p-2 mt-1 focus:ring-2 focus:ring-blue-400 outline-none"
            type="text"
            id="hobbies"
            value={hobbies.join(', ')}
            onChange={(e) => setHobbies(e.target.value.split(', '))}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default UseState;
