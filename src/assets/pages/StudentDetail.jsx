import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function StudentDetail() {
  const { id } = useParams();
  const student = useSelector((state) =>
    state.students.list.find((s) => s.id.toString() === id)
  );

  if (!student) {
    return <p className="p-6">Student not found.</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">{student.name}</h2>
      <p>Email: {student.email}</p>
      <p>Phone: {student.phone}</p>
      <Link to="/students" className="mt-4 inline-block bg-gray-600 text-white px-4 py-2 rounded">
        Back to List
      </Link>
    </div>
  );
}
