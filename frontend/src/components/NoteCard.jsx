const NoteCard = ({ note, onEdit, onDelete }) => (
  <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition border border-gray-100">
    <h3 className="font-semibold text-lg mb-1 text-gray-800">{note.title}</h3>
    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{note.content}</p>
    <div className="flex justify-between items-center text-xs mt-2 text-gray-400">
      <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
      <div className="space-x-3">
        <button
          className="font-medium text-blue-500 hover:text-blue-700"
          onClick={() => onEdit(note)}
        >
          Edit
        </button>
        <button
          className="font-medium text-red-500 hover:text-red-700"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

// const NoteCard = ({ note, onEdit, onDelete }) => (
//   <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition border border-gray-100">
//     <h3 className="font-semibold text-lg mb-1 text-gray-800">{note.title}</h3>
//     <p className="text-gray-600 text-sm mb-4 line-clamp-3">{note.content}</p>
//     <div className="flex justify-between items-center text-xs text-gray-400">
//       <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
//       <div className="space-x-3">
//         <button
//           onClick={() => onEdit(note)}
//           className="text-blue-500 hover:text-blue-700 font-medium"
//         >
//           Edit
//         </button>
//         <button
//           onClick={() => onDelete(note.id)}
//           className="text-red-500 hover:text-red-700 font-medium"
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   </div>
// );

export default NoteCard;
