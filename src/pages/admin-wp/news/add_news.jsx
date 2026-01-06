import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bitToMegabyte } from "../../../utils/function";
import { useDispatch } from "react-redux";
import { addNews } from "./clients/action";

export default function AddNews() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const imageInputRef = useRef(null);

  const initialForm = () => ({
    title: "",
    post_date: "",
    img_figure: "",
    source: "",
    desc: "",
    image: null,
  });

  const [formValues, setFormValues] = useState(initialForm);
  const [errors, setErrors] = useState(initialForm);

  // useEffect(() => {
  //   console.log(formValues);
  // }, [formValues]);

  const validateFile = (/**@type {File} */ file) => {
    let valid = "";
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedExt = ["png", "jpg", "jpeg", "png", "webp"];
    const extFile = file.name.split(".").pop();
    if (!allowedExt.includes(extFile)) {
      // BUkan extension yang dibolehkan
      valid = "Extension tidak diperbolehkan";
    }

    if (file.size > maxSize) {
      valid = "Ukuran terlalu besar, max 10MB";
    }

    return valid;
  };
  /**
   *
   * @param {import("react").SyntheticEvent} e
   */
  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    const prevFormValues = { ...formValues };
    const prevError = { ...errors };
    if (type == "file" && e.target.files instanceof FileList) {
      if (e.target.files.length) {
        const file = e.target.files[0];
        const fileValidated = validateFile(file);
        if (!fileValidated) {
          prevFormValues[name] = file;
        }
      } else {
        //do something
      }
    } else {
      prevFormValues[name] = value;
    }

    setFormValues(prevFormValues);
    setErrors(prevError);
  };

  const handleBack = () => navigate(-1);

  const handleClickImageInput = (e) => {
    if (imageInputRef.current) {
      imageInputRef.current.click();
    }
  };

  const validateField = () => {
    let valid = true;
    const newError = { ...errors };
    Object.keys(initialForm()).forEach((fieldName) => {
      let val = formValues[fieldName];
      if (typeof val === "string") {
        val = val.trim();
      }
      if (!val) {
        let errorName = fieldName.split("_").join(" ");
        newError[fieldName] = `${errorName} is required`;
        valid = false;
      }
    });
    setErrors(newError);
    return valid;
  };

  const handleRemoveImage = () => {
    setFormValues((prev) => ({ ...prev, image: null }));
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (validateField()) {
      console.log("Valid");
      dispatch(addNews(formValues))
        .then((response) => {
          if (response.status == 200) {
            navigate(-1);
          }
        })
        .catch((err) => {
          console.log({ err });
        });
    } else {
      console.log("tidak valid ", errors);
    }
  };
  const handleResetForm = () => {
    setFormValues(initialForm);
  };

  const renderImage = (value) => {
    let url = null;
    if (value instanceof File) {
      url = URL.createObjectURL(value);
    } else {
      url = value;
    }
    return url;
  };

  const ErrorView = ({ text }) => (
    <>
      <span className="text-base text-red-500 font-normal capitalize">
        {text}
      </span>
    </>
  );

  return (
    <>
      <div className="bg-slate-50 h-full p-2">
        <div>
          <button
            onClick={handleBack}
            className="px-5 py-1 bg-slate-500 rounded-md text-white font-medium cursor-pointer"
          >
            Back
          </button>
        </div>
        <div>
          <form
            action=""
            className="grid grid-cols-2 gap-2"
            onReset={handleResetForm}
            onSubmit={handleSubmitForm}
          >
            <div className="flex-col flex">
              <label
                htmlFor="title"
                className="capitalize inline-block font-medium"
              >
                title
              </label>
              <input
                id="title"
                type="text"
                required
                value={formValues["title"]}
                multiple={false}
                name="title"
                placeholder="Title"
                onChange={handleInputChange}
                className="inline-block w-full border focus:outline-none rounded-md px-2 py-1.5"
              />
              {errors["title"] && <ErrorView text={errors["title"]} />}
              <span></span>
            </div>
            <div className="row-span-4 h-full">
              <label
                htmlFor="image"
                className="capitalize inline-block font-medium"
              >
                Image
              </label>
              <input
                type="file"
                id="image"
                name="image"
                ref={imageInputRef}
                onChange={handleInputChange}
                className="hidden w-full border focus:outline-none rounded-md px-2 py-1.5"
              />
              <div className="grid place-items-center border rounded-md p-5 h-full">
                {formValues["image"] ? (
                  <div className="relative">
                    <img
                      src={renderImage(formValues["image"])}
                      alt=""
                      className="object-cover"
                    />
                    <button
                      className="absolute top-0 right-0 rounded-full size-9 p-1 border cursor-pointer bg-red-400"
                      onClick={handleRemoveImage}
                      title="Remove images"
                    >
                      <span className="font-bold">&times;</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleClickImageInput}
                    className="px-3 py-2 bg-blue-400 rounded-md text-white font-medium cursor-pointer"
                  >
                    Add Image
                  </button>
                )}
                {errors["image"] && <ErrorView text={errors["image"]} />}
              </div>
              {/* <img src="" alt="" /> */}
            </div>
            <div className="flex-col flex">
              <label
                htmlFor="post_date"
                className="capitalize inline-block font-medium"
              >
                post date
              </label>
              <input
                id="post_date"
                type="date"
                required
                onChange={handleInputChange}
                value={formValues["post_date"]}
                name="post_date"
                placeholder="Title"
                className="inline-block w-full border focus:outline-none rounded-md px-2 py-1.5"
              />
              {errors["date"] && <ErrorView text={errors["date"]} />}
            </div>
            <div className="flex-col flex">
              <label
                htmlFor="img_figure"
                className="capitalize inline-block font-medium"
              >
                Figure Caption
              </label>
              <textarea
                id="img_figure"
                // type="text"
                required
                onChange={handleInputChange}
                name="img_figure"
                rows={4}
                value={formValues["img_figure"]}
                placeholder="Figure caption"
                className="inline-block w-full border focus:outline-none rounded-md px-2 py-1.5"
              />
              {errors["img_figure"] && (
                <ErrorView text={errors["img_figure"]} />
              )}
            </div>
            <div className="flex-col flex col-span-2">
              <label
                htmlFor="img_figure"
                className="capitalize inline-block font-medium"
              >
                Source
              </label>
              <input
                id="source"
                required
                type="text"
                onChange={handleInputChange}
                value={formValues["source"]}
                name="source"
                placeholder="https://...."
                className="inline-block w-full border focus:outline-none rounded-md px-2 py-1.5"
              />
              {errors["source"] && <ErrorView text={errors["source"]} />}
            </div>
            <div className="col-span-2">
              <label
                htmlFor="desc"
                className="capitalize inline-block font-medium"
              >
                Description
              </label>
              <textarea
                name="desc"
                id=""
                onChange={handleInputChange}
                value={formValues["desc"]}
                required
                rows={9}
                placeholder="desc"
                className="inline-block w-full border focus:outline-none rounded-md px-2 py-1.5"
              ></textarea>
              {errors["desc"] && <ErrorView text={errors["desc"]} />}
            </div>
            <div className="flex gap-2 col-span-2">
              <button className="px-3 py-2 w-full bg-blue-400 rounded-md text-white font-medium cursor-pointer">
                Save
              </button>
              <button
                type="reset"
                className="px-3 py-2 w-full border-red-400 border-2 rounded-md text-black font-medium cursor-pointer"
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
