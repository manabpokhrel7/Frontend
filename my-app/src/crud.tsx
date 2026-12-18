import './crud.css';
import 'reactjs-popup/dist/index.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Popup } from 'reactjs-popup';
import Auth from './auth';

// Define the shape of a User object
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// Define the shape of a User object to send to the backend
interface UserDelete {
  name: string;
  email: string;
  password: string;
}

// Define the shape of a User object to edit
interface UserEdit {
  name: string;
  email: string;
  password: string;
}

// Define the shape of a UserError object
interface UserError {
  message: string;
}

export default function Crud() {
  const [users, setUsers] = useState({name: '', email: '', password: ''});
  const [response, setResponse] = useState<User[]>([]);
  const [error, setError] = useState<UserError>({message: ''});


  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/api/insert', users);
      console.log(res);
      fetchUsers();
    } catch (error: any) {
      console.error('Error adding user:', error);
      setError({message: error.response?.data?.message});
    }
  }


  // Handle error
  const handleError = () => {
    return (
      <Popup
        open={Boolean(error.message)}
        onClose={() => setError({ message: '' })}
        modal
      >
        <div style={{ padding: '20px', textAlign: 'center', color: '#333' }}>
          <p>{error.message}</p>
          <button type="button" onClick={() => setError({ message: '' })}>
            Close
          </button>
        </div>
      </Popup>
    );
  };

  // Fetch users from the backend
  const fetchUsers = async () => {
    const responsebackend = await axios.get('http://localhost:8000/api/get');
    setResponse(responsebackend.data);
  }
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsers({...users, [e.target.name]: e.target.value});
    console.log(users);
  }

  // Handle delete
  const handleDelete = async (user: UserDelete) => {
    await axios.delete('http://localhost:8000/api/delete', { data: user });
    fetchUsers();
  }

  // Handle edit
  const handleEdit = async (users: UserEdit) => {
    await axios.put('http://localhost:8000/api/update', users);
    fetchUsers();  
  }



  // Render the component
  return (
    <div>
      <Auth />
      {handleError()}
      <div className="crud-container">
        <h1>User Management</h1>
        {/* Form to add a user */}
        <form className="user-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              onChange={handleChange}
              placeholder="Enter name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

            <button type="submit" className="add-btn">
              Add User
            </button>
          </form>

        {/* Table to display users */}
        <h2>Users</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
                {response.map((user) => (
                  <tr key={user.id.toString()}>
                    <td>{ user.name }</td>
                    <td>{ user.email }</td>
                    <td>{ user.password }</td>
                    <td className="actions">
                      <button type="button" className="edit-btn" onClick={() => handleEdit({name: users.name, email: user.email, password: users.password } as UserEdit)}>
                        Edit
                      </button>
                      <button type="button" className="delete-btn" onClick={() => handleDelete({ name: user.name, email: user.email, password: user.password } as UserDelete)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


