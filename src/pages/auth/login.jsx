import { useEffect, useState } from "react";
import { logo_ladara } from "../../assets";
import { useDispatch, useSelector } from "react-redux";
import { authLogin } from "./client/action";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (user != null && token != null) {
      navigate("/admin-wp/", { replace: true });
    }
  }, [user, token]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    let valid = true;
    const newError = { ...error };
    for (const key in form) {
      const val = form[key];
      console.log({ val });
      if (val == "" || val == undefined || val == null) {
        valid = false;
        newError[key] = `Mohon isi ${key}`;
      }
    }
    setError(newError);
    return valid;
  };
  const handleSumbit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      dispatch(authLogin(form)).then((response) => {
        if (response.status == 200) {
          window.location.reload();
        }
      });
      // console.log("Valid");
      // console.log(form);
    }
  };

  return (
    <section className="h-dvh grid place-items-center">
      <form
        onSubmit={handleSumbit}
        className="bg-slate-50 rounded-md border border-black py-5 px-4 space-y-3"
      >
        <div className="flex flex-col justify-center items-center gap-2 my-3">
          <img src={logo_ladara} alt="Logo" className="size-10" />
          <h3 className="text-2xl font-semibold">Ladara Admin panel</h3>
        </div>
        <div className="w-lg">
          <label htmlFor="" className="inline-block text-lg">
            Email
          </label>
          <input
            onChange={handleInputChange}
            type="email"
            placeholder="Email"
            name="email"
            required
            className="w-full rounded-md focus:outline-none focus:border-gray-300 py-2 px-3 border border-gray-400"
          />
          {error["email"] && (
            <span className="text-red-400 text-sm font-semibold">
              {error?.email}
            </span>
          )}
        </div>
        <div className="">
          <label htmlFor="" className="inline-block text-lg">
            Password
          </label>
          <input
            onChange={handleInputChange}
            type="password"
            placeholder="**********"
            name="password"
            required
            className="w-full rounded-md focus:outline-none focus:border-gray-300 py-2 px-3 border border-gray-400"
          />
          {error["password"] && (
            <span className="text-red-400 text-sm font-semibold">
              {error?.password}
            </span>
          )}
        </div>
        <div>
          <button
            className="bg-blue-400 rounded-md w-full py-2 font-semibold text-lg text-white hover:scale-105 cursor-pointer"
            type="submit"
          >
            Submit
          </button>
        </div>
      </form>
    </section>
  );
}
