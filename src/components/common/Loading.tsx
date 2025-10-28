import "./Loading.css";

interface LoadingProps {
  message?: string;
}

export function Loading({ message = "Loading..." }: LoadingProps) {
  return <div className="container loading">{message}</div>;
}

