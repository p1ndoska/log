import { useGetHealthQuery } from "@/app/services/api";

export default function App() {
  const { data, isLoading, isError } = useGetHealthQuery();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold">Log</h1>
      <p className="mt-2 text-gray-600">
        Backend: {isLoading ? "проверка..." : isError ? "недоступен" : `${data?.status}, БД: ${data?.database}`}
      </p>
    </div>
  );
}
