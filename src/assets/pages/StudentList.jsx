import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchStudents, deleteStudent } from '../../redux/studentSlice.js';
import Spinner from '../../components/Spinner';
import StudentCard from '../../components/StudentCard';
import { Link } from 'react-router-dom';

export default function StudentList() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      dispatch(deleteStudent(id));
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Student List</h2>
      <Link to="/students/add" className="bg-blue-600 text-white px-4 py-2 rounded mb-4 inline-block">
        Add Student
      </Link>

      {loading && <Spinner />}
      {error && <p className="text-red-500">{error}</p>}
      {list.map((student) => (
        <StudentCard key={student.id} student={student} onDelete={handleDelete} />
      ))}
    </div>
  );
}
