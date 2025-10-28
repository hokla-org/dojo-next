import "./ErrorMessage.css";

interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return <div className="container error">Error: {message}</div>;
}

