import LinkButton from "../../components/linkButton";
import { useNavigate, useParams } from "react-router";
import { useAtom } from "jotai";
import { dataById, getbyId } from "../../store/jotai/todos";
import { useEffect } from "react";



const InfoAsyncJotai = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user] = useAtom(dataById);
  const [, fetchUserById] = useAtom(getbyId);

  useEffect(() => {
    fetchUserById(id);
  }, [id]);
  
  return (
    <>
      <main>
        <div onClick={() => navigate(-1)}>
          <LinkButton text="Back" />
        </div>
        <div className="mt-10  max-w-sm w-90 p-4 rounded-2xl bg-pink-50 border border-pink-200 shadow-md hover:shadow-pink-200 transition">
          <h1 className="text-xl font-semibold text-pink-600 mb-1">{user?.name}</h1>
          <p
            className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
              user?.status
                ? "bg-pink-200 text-green-700"
                : "bg-pink-100 text-red-400"
            }`}
          >
            {user?.status ? "Active" : "Inactive"}
          </p>
        </div>
      </main>
    </>
  );
};

export default InfoAsyncJotai;
