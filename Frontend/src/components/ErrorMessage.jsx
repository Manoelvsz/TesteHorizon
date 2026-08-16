function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg bg-red-50 px-6 py-8 text-center">
      <p className="text-red-600">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;