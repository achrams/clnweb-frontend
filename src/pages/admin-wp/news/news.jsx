import { useNavigate } from "react-router-dom";
import BaseButton from "../../../components/BaseButton";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { deleteNews, getNews } from "./clients/action";

export default function NewsPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data: rows, pagination } = useSelector((state) => state.news);

  const [pagging, setPagging] = useState({ page: 1, limit: 20 });

  useEffect(() => {
    dispatch(getNews(pagging));
  }, []);

  /**
   * @param {import("../../../utils/function").ActionType} type
   * @param {number} [param]
   */
  const handleAction = (type, param) => {
    if (type == "add") {
      navigate("add", { replace: false });
    } else if (type == "edit") {
      navigate("edit/" + param, { replace: false });
    } else if (type == "delete") {
      const confirmDelete = confirm("Yakin ingin menghapus ini?");
      if (confirmDelete) {
        dispatch(deleteNews(param)).then((response) => {
          if (response.status == 200) {
            dispatch(getNews(pagging));
          }
        });
      }
    }
  };

  return (
    <>
      <section className="bg-slate-50 h-full">
        <div className="flex justify-between p-5">
          <h2 className="text-2xl font-semibold">News</h2>
          <div>
            <BaseButton text="Add" handleClick={() => handleAction("add")} />
          </div>
        </div>
        <div className="px-4">
          <table className="w-full border border-collapse [&_tr,&_td,&_th]:border">
            <thead>
              <tr>
                <th>Foto</th>
                <th>Title</th>
                <th className="w-[18%]">Action</th>
              </tr>
            </thead>
            <tbody>
              {rows?.map((news) => {
                return (
                  <>
                    <tr>
                      <td className="px-2 py-1.5">
                        <div className="size-20 flex justify-center">
                          <img
                            src={news.imgUrl}
                            alt={news.title}
                            className="w-full h-full object-cover aspect-video"
                          />
                        </div>
                      </td>
                      <td className="px-2 py-1.5">
                        <p className="text-xl font-semibold">{news.title}</p>
                      </td>
                      <td className="">
                        <div className="w-full grid grid-cols-2 gap-2 px-1.5">
                          <button
                            type="button"
                            onClick={() => handleAction("edit", news.id)}
                            className="bg-green-400 text-white font-semibold text-md py-1.5 px-2.5 hover:cursor-pointer hover:scale-105 rounded-md"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleAction("delete", news.id)}
                            className="bg-red-500 text-white font-semibold text-md py-1.5 px-2.5 hover:cursor-pointer hover:scale-105 rounded-md"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  </>
                );
              })}
              <tr></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
