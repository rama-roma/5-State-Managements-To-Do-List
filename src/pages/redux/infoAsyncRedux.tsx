import React, { useEffect } from "react";
import LinkButton from "../../components/linkButton";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { getById } from "../../store/redux/reducers/todos";

const InfoAsyncRedux = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { dataById } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getById(id));
  }, [dispatch]);

  return (
    <>
      <main>
        <div onClick={() => navigate(-1)}>
          <LinkButton text="Back" />
        </div>
        <div className="mt-10  max-w-sm w-90 p-4 rounded-2xl bg-pink-50 border border-pink-200 shadow-md hover:shadow-pink-200 transition">
          <h1 className="text-xl font-semibold text-pink-600 mb-1">
            {dataById?.name}
          </h1>
          <p
            className={`inline-block px-3 py-1 text-sm rounded-full font-medium ${
              dataById?.status
                ? "bg-pink-200 text-green-700"
                : "bg-pink-100 text-red-400"
            }`}
          >
            {dataById?.status ? "Active" : "Inactive"}
          </p>
        </div>
      </main>
    </>
  );
};

export default InfoAsyncRedux;
