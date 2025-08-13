export function Button({ type, children, className, onClick }) {
    return (
      <button
        type={type}
        onClick={onClick}
        className={`bg-blue-500 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-600 ${className}`}
      >
        {children}
      </button>
    );
  }
  