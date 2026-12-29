export default function Mark({ className = '' }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 48 48">
      <path
        fill="currentColor"
        d="M14 3H47L39 13H18L14 18H28L20 27H6C1 27 0 24 3 19ZM34 21H42C47 21 48 24 45 29L34 45H1L9 35H30L34 30H20L28 21Z"
      />
    </svg>
  )
}
