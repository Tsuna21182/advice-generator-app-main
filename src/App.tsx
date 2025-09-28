import Btn from "./components/Btn";
import { useQuery } from "@tanstack/react-query";
import { getAdvice } from "./api/getAdvice";
import { useEffect } from "react";
import Swal from "sweetalert2";
import Spinner from "./components/Spinner";

function App() {
  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ["advice"],
    queryFn: getAdvice,
    enabled: false,
  });

  useEffect(() => {
    if (error) {
      Swal.fire({
        text: error.message,
        icon: "error",
      });
    }
  }, [error]);

  if (isLoading) return <Spinner />;
  return (
    <main className="flex flex-col items-center justify-center h-dvh">
      {isLoading || isFetching ? (
        <Spinner />
      ) : data ? (
        <div className="relative flex flex-col items-center justify-center p-5 m-3 space-y-4 font-bold rounded-lg bg-Blue600 md:max-w-96">
          <p className="text-sm font-bold tracking-widest uppercase text-Green300">
            advice #{data.slip.id}
          </p>
          <p className="text-2xl text-center text-Blue200">
            "{data.slip.advice}"
          </p>
          <img
            src="/images/pattern-divider-mobile.svg"
            alt="imagen linea"
            className="mb-10"
          />

          <div className="absolute -bottom-7">
            <Btn onClick={() => refetch()} />{" "}
          </div>
        </div>
      ) : (
        <div className="relative flex flex-col items-center justify-center">
          <p className="p-5 m-5 text-2xl text-center text-white rounded-lg bg-Blue600">
            Haz click en el botón para obtener la frase ✨
          </p>
          <div className="absolute -bottom-7">
            <Btn onClick={() => refetch()} />{" "}
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
