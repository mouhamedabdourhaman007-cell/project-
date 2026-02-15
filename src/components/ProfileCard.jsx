export default function ProfileCard({ name, job, age }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-4">
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-600">{job}</p>
      <p>Age: {age}</p>
      {age >= 18 ? (
        <p className="text-green-500">Adult</p>
      ) : (
        <p className="text-red-500">Minor</p>
      )}
    </div>
  )
}
