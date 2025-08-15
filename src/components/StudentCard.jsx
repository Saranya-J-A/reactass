import { Link } from 'react-router-dom';

export default function StudentCard({ student, onDelete }) {
  return (
    <div className="border p-4 rounded mb-2 flex justify-between items-center">
      <div>
        <h3 className="font-bold">{student.name}</h3>
        <p>{student.email}</p>
      </div>
      <div>
        <Link
          to={`/students/${student.id}`}
          className="bg-green-500 text-white px-3 py-1 rounded mr-2"
        >
          View
        </Link>
        <button
          onClick={() => onDelete(student.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
