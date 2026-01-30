import React, { useEffect, useState } from "react";
import Button from "./ui/Button";
import { MdMessage } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import axios from "axios";

function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [succuss, setSuccuss] = useState(false);

  const fetchData = async (e) => {
    e.preventDefault();
    setEmail("");
    setName("");
    setText("");
    setSuccuss("");
    setSuccuss(false);
    setTimeout(() => {
      setSuccuss(true);
    }, 10000);

    if (!name || !email || !text) {
      setError("All Field Is Require");
      return;
    }

    try {
      const res = await axios
        .post("https://jsonplaceholder.typicode.com/posts", {
          email,
          name,
          text,
        })
        .then((res) => {
          console.log(res);
        });
      console.log(res);
      setSuccuss("Form Submitted Successfully!");
    } catch (error) {
      setError("Api Failed !");
    }
  };

  return (
    <section className="w-full flex flex-col px-8 m-0 mx-auto items-center justify-around mt-10  md:flex-row lg:flex-row">
      <div className="flex items-center justify-center mb-10 sm:mb-0">
        <img
          src="/public/images/Service 24_7-pana 1.svg"
          alt="loading"
          className="w-md"
        />
      </div>
      <div className=" flex  gap-5 flex-col w-full md:w-1/2 lg:w-1/2 ">
        {succuss && (
          <p className="text-green-600 text-3xl font-semibold">{succuss}</p>
        )}
        <div className="flex flex-col   gap-6 w-full max-w-md">
          <div className="flex flex-col  gap-6 sm:gap-8 sm:flex-row max-w-1/2 md:max-w-full">
            <Button text="VIA SUPPORT CHAT" icon={<MdMessage />}/>
            <Button text="VIA CALL" icon={<IoCall />} />
          </div>
          <button className=" border-black border p-2 text-black rounded-md flex items-center gap-2 text-base justify-center  bg-transparent">
            <MdEmail />
            VIA EMAIL FORM
          </button>
        </div>
        <form className="flex flex-col gap-8" onSubmit={fetchData}>
          {error && <p className="text-red-600">{error}</p>}
          <div className="flex flex-col w-full relative border">
            <label
              htmlFor="name"
              className="absolute -top-3.5 bg-white p-0 pr-2 left-2"
            >
              Name
            </label>
            <input
              type="text"
              className="h-9 border-none outline p-1"
              placeholder="Enter Your Name "
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="flex flex-col w-full relative border">
            <label
              htmlFor="email"
              className="absolute -top-3.5 bg-white p-0 pr-2 left-2"
            >
              Email
            </label>
            <input
              type="email"
              className="h-9 border-none outline p-1"
              placeholder="Enter Your Email "
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col w-full relative border">
            <label
              htmlFor="email"
              className="absolute -top-3.5 bg-white p-0 pr-2 left-2"
            >
              TEXT
            </label>
            <textarea
              name="text"
              className="h-9 border-none outline p-1"
              placeholder="Enter Your Text "
              rows="40"
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-black text-white p-2 w-1/3 rounded-md"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactUs;
