import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);

  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);
  const [image, setImage] = useState("");
  useEffect(() => {
    fetch("https://reqres.in/api/users?page=2")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.data);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = {
      first_name,
      last_name,
      email,
      ...(image ? { avatar: image } : {}),
    };
    if (editId === null) {
      fetch("https://reqres.in/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      })
        .then((res) => res.json())
        .then((data) => {
          setUsers([...users, { ...data, ...userData }]);
        });
    } else {
      fetch(`https://reqres.in/api/users/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      })
        .then((res) => res.json())
        .then((data) => {
          const updatedUsers = users.map((user) =>
            user.id === editId ? { ...user, ...data, ...userData } : user,
          );
          setUsers(updatedUsers);
          setEditId(null);
        });
    }

    setFirstName("");
    setLastName("");
    setEmail("");
    setImage("");
  };
  const handleEdit = (user) => {
    setFirstName(user.first_name);
    setLastName(user.last_name);
    setEmail(user.email);
    setImage(user.avatar || "");
    setEditId(user.id);
  };
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };
  const handleDelete = (id) => {
    fetch(`https://reqres.in/api/users/${id}`, {
      method: "DELETE",
    }).then(() => {
      const remainingUsers = users.filter((user) => user.id !== id);

      setUsers(remainingUsers);
    });
  };
  return (<div>
    <div className="p-5 bg-blue-700">
      <h1 className="text-3xl text-white text-center font-bold mb-5">
        EMPLOYEE DATA
      </h1>
      </div>
      <form onSubmit={handleSubmit} className="mb-8 text-center bg-blue-500 p-3">
        <input
          type="text"
          placeholder="First Name"
          value={first_name}
          onChange={(e) => setFirstName(e.target.value)}
          className="border-2 p-2 mr-2 rounded-2xl bg-olive-300 text-black"
          required
        />
        <input
          type="text"
          placeholder="Last Name"
          value={last_name}
          onChange={(e) => setLastName(e.target.value)}
          className="border-2 p-2 mr-2 rounded-2xl bg-olive-300 text-black"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 p-2 mr-2 rounded-2xl bg-olive-300 text-black"
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="border-2 p-2 mr-2 rounded-2xl bg-white text-black"
        />
        {image && (
          <img
            src={image}
            alt="Selected profile preview"
            className="inline-block w-10 h-10 rounded-full object-cover mr-2 "
          />
        )}
        <button
          type="submit"
          className="bg-orange-400 border-white border-2 text-black rounded-4xl p-2"
        >
          {editId === null ? "Add User" : "Update User"}
        </button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-blue-200">
        {users.map((user) => (
          <div key={user.id} className="border p-4 rounded-lg bg-green-500 m-3">
            <img
              src={user.avatar}
              alt={user.first_name}
              className="w-20 h-20 rounded-full mb-3"
            />
            <h2 className="font-bold">
              {user.first_name} {user.last_name}
            </h2>
            <p>{user.email}</p>
            <button
              onClick={() => handleEdit(user)}
              className="bg-yellow-500 text-white p-2 mr-2 mt-3"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(user.id)}
              className="bg-red-600 text-white p-2 mt-3"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    
    </div>
  );
}

export default App;
