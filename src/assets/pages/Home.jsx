import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold mb-4">Welcome to the Student Management Portal</h1>
      <Link to="/students" className="bg-blue-600 text-white px-4 py-2 rounded">
        View Students
      </Link>
    </div>
  );
}
