import React, { useRef } from "react";
import UserHeader from "../components/UserHeader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import emailjs from '@emailjs/browser';
import { toast,ToastContainer } from 'react-toastify'

function Contact() {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(import.meta.env.VITE_SERVICE_ID,import.meta.env.VITE_TEMPLATE_ID, form.current, {
        publicKey: import.meta.env.VITE_PUBLIC_KEY,
      })
      .then(
        () => {
          console.log('SUCCESS!');
          toast.success("Thank you for contacting with us")
        },
        (error) => {
          console.log('FAILED...', error.text);
          toast.error("failed to send mail")
        },
      );
  };
  return (
    <>
      <UserHeader />
      <div>
        <div className="flex flex-col items-center justify-center mt-5">
          <h1 className="text-2xl">Contacts</h1>
          <p className="text-center mt-3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor
            voluptates tempora accusamus. Obcaecati itaque id animi, quidem
            provident vitae omnis velit quia voluptatem maiores ratione quae
            nemo tempore ut excepturi! Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Fugiat repellat commodi repudiandae, tempore
            provident similique id sit in obcaecati aut. Consectetur in
            aspernatur non recusandae voluptatum aut enim fuga incidunt!
          </p>
        </div>
        <div className="md:grid grid-cols-3 p-5">
          <div className="flex mx-5">
            <img
              className="mx-3"
              src="https://i.pinimg.com/1200x/c7/c3/5d/c7c35d0a6e5e504f4e4a4761fe2b6f45.jpg"
              alt=""
              height={"30px"}
              width={"30px"}
              style={{ borderRadius: "50%" }}
            />
            <p className="text-justify">
              {" "}
              123 Main street,apt 4B Anytown 91234
            </p>
          </div>
          <div className="flex mx-5">
            <img
              className="mx-3"
              src="https://i.pinimg.com/736x/7a/bc/cc/7abccc8b895f22d919418860325385d6.jpg"
              alt=""
              height={"30px"}
              width={"30px"}
              style={{ borderRadius: "50%" }}
            />
            <h3>+91 9876543210</h3>
          </div>
          <div className="flex mx-5">
            <img
              className="mx-3"
              src="https://i.pinimg.com/736x/e1/03/fb/e103fba09de3c08d8cec649e4a584130.jpg"
              alt=""
              height={"30px"}
              width={"30px"}
              style={{ borderRadius: "50%" }}
            />
            <h3>Bookstore@gmail.com</h3>
          </div>
        </div>
        <div className="md:grid grid-cols-2 p-5 ">
          <form ref={form} onSubmit={sendEmail} className="bg-gray-300 w-3/4 p-5 mx-5 my-5 ml-30">
            <div className="flex flex-col items-center justify-center">
              <h1 className=" font-bold-200">Send Me Message</h1>
              <input className=" mt-5 bg-white w-full rounded p-2" type="text" name="name"  placeholder="name"
                required
              />
              <input
                className=" mt-5 bg-white w-full p-2  rounded"
                type="email"
                name="email"
                placeholder="Email ID"
                required
              />
              <textarea
                className=" mt-5 bg-white w-full p-2 rounded"
                name="message"
                placeholder="Message"
                rows={6}
                required
              ></textarea>
              <button type="submit" className="mt-5 bg-blue-900 w-full rounded text-white">Send    <FontAwesomeIcon icon={faPaperPlane}/></button>
            </div>
          </form>

          <div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d125218.47077534569!2d75.87744778461915!3d11.255730408320867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1790792532423!5m2!1sen!2sin"
              width="600"
              height="450"
              // style="border:0;"
              // allowfullscreen=""
              loading="lazy"
              className="p-5"
              // referrerpolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      </div>
      <ToastContainer position="top-center" theme="colored" autoClose={3000}></ToastContainer>
    </>

    
  );
}

export default Contact;
