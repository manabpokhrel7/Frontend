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
  axios.defaults.withCredentials = true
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
        <div className="error-modal">
          <p>{error.message}</p>
          <button type="button" className="btn btn-primary" onClick={() => setError({ message: '' })}>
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
    <div className="app-shell">
      <div className="app-main">
        <Auth onAuthChange={fetchUsers} />
        {handleError()}

        <section className="panel">
          <div className="panel-header">
            <div>
              <h1>User Management</h1>
              <p>Add people to the desk and keep their records current.</p>
            </div>
          </div>

          <form className="user-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="crud-name">Name</label>
              <input
                type="text"
                id="crud-name"
                name="name"
                onChange={handleChange}
                placeholder="Enter name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="crud-email">Email</label>
              <input
                type="email"
                id="crud-email"
                name="email"
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="crud-password">Password</label>
              <input
                type="password"
                id="crud-password"
                name="password"
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary add-btn">
              Add User
            </button>
          </form>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="section-title">Users</h2>
              <p>{response.length} record{response.length === 1 ? '' : 's'} loaded</p>
            </div>
          </div>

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
                {response.length === 0 ? (
                  <tr>
                    <td colSpan={4}>
                      <p className="empty-state">No users yet. Add one above or sign in first.</p>
                    </td>
                  </tr>
                ) : (
                  response.map((user) => (
                    <tr key={user.id.toString()}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.password}</td>
                      <td className="actions">
                        <button
                          type="button"
                          className="btn btn-edit"
                          onClick={() =>
                            handleEdit({
                              name: users.name,
                              email: user.email,
                              password: users.password,
                            } as UserEdit)
                          }
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-delete"
                          onClick={() =>
                            handleDelete({
                              name: user.name,
                              email: user.email,
                              password: user.password,
                            } as UserDelete)
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}


