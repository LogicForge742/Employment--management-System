import React, { useState } from "react";
import { AddEmployee } from "../components/AddEmployee";
import { EmployeeStore } from "../store/UseEmployeeStore";

export const AddEmployeeScreen = () => {
  const addEmployee = EmployeeStore((state) => state.addEmployee);
  // You can import fetchEmployees if you want to refetch or rely on addEmployee state update

  // Form state variables
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [street, setStreet] = useState("");
  const [number, setNumber] = useState("");
  const [city, setCity] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [lat, setLat] = useState("");
  const [long, setLong] = useState("");

  const handleAddEmployee = async (newEmployee) => {
    const addedEmployee = await addEmployee(newEmployee);
    if (addedEmployee) {
      // Clear form fields on success
      setUserName("");
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setStreet("");
      setNumber("");
      setCity("");
      setZipcode("");
      setLat("");
      setLong("");
    } else {
      alert("Failed to add employee");
    }
  };

  return (
    <div>
      <AddEmployee
        userName={userName} setUserName={setUserName}
        firstName={firstName} setFirstName={setFirstName}
        lastName={lastName} setLastName={setLastName}
        email={email} setEmail={setEmail}
        phone={phone} setPhone={setPhone}
        password={password} setPassword={setPassword}
        street={street} setStreet={setStreet}
        number={number} setNumber={setNumber}
        city={city} setCity={setCity}
        zipcode={zipcode} setZipcode={setZipcode}
        lat={lat} setLat={setLat}
        long={long} setLong={setLong}
        onAddEmployee={handleAddEmployee}
      />
    </div>
  );
};
