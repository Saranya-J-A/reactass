import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addStudent, updateStudent } from '../../redux/studentSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const existingStudent = useSelector((state) =>
    state.students.list.find((s) => s.id.toString() === id)
  );

  const [name, setName] = useState(existingStudent ? existingStudent.name : '');
  const [email, setEmail] = useState(existingStudent ? existingStudent.email : '');
  const [phone, setPhone] = useState(existingStudent ? existingStudent.phone : '');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !phone) {
      alert('All fields are required!');
      return;
    }

    if (id) {
      dispatch(updateStudent({ id: parseInt(id), name, email, phone }));
    } else {
      dispatch(addStudent({ name, email, phone }));
    }
    navigate('/students');
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">{id ? 'Edit Student' : 'Add Student'}</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Full Name"
          className="border p-2 w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          placeholder="Phone"
          className="border p-2 w-full"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {id ? 'Update' : 'Add'}
        </button>
      </form>
    </div>
  );
}
