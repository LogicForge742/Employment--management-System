import "./AddEmployee.css";

export const AddEmployee = ({
  userName, setUserName,
  firstName, setFirstName,
  lastName, setLastName,
  email, setEmail,
  phone, setPhone,
  password, setPassword,
  street, setStreet,
  number, setNumber,
  city, setCity,
  zipcode, setZipcode,
  lat, setLat,
  long, setLong,
  onAddEmployee
}) => {
  
  const handleAddEmployee = (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    const newEmployee = {
      username: userName,
      password: password,
      name: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      phone: phone,
      address: {
        street: street,
        number: number ? Number(number) : null,
        city: city,
        zipcode: zipcode,
        geolocation: {
          lat: lat,
          long: long
        }
      }
    };
    
    onAddEmployee(newEmployee);

    // Clear the form fields after adding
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
  };

  return (
    <div className="add-employee-container">
      <h2>Add New Employee</h2>
      <form onSubmit={handleAddEmployee}>
        <input
          type="text"
          placeholder="Username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Street"
          value={street}
          onChange={(e) => setStreet(e.target.value)}
        />

        <input
          type="number"
          placeholder="Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Zipcode"
          value={zipcode}
          onChange={(e) => setZipcode(e.target.value)}
        />

        <input
          type="text"
          placeholder="Latitude"
          value={lat}
          onChange={(e) => setLat(e.target.value)}
        />

        <input
          type="text"
          placeholder="Longitude"
          value={long}
          onChange={(e) => setLong(e.target.value)}
        />

        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
};
