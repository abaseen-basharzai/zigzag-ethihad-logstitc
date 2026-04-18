import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const schema = yup.object().shape({
  name: yup.string().required("Your name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  message: yup.string().required("Message is required"),
});

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  async function onSubmit(data) {
    try {
      await axios.post("http://127.0.0.1:8000/api/contact", data);
      toast.success("Email Sent Succesfully");
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }

    reset();
  }

  return (
    <motion.div
      className="p-10 max-w-2xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      id="contactForm"
    >
      <h2 className="text-3xl font-semibold text-blue-900 mb-6 text-center">
        Contact Us
      </h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 bg-blue-50 p-6 rounded-xl shadow-md"
      >
        <div>
          <input
            type="text"
            {...register("name")}
            placeholder="Your Name"
            className="w-full p-3 border rounded"
          />
          <p className="text-red-500 text-sm">{errors.name?.message}</p>
        </div>

        <div>
          <input
            type="email"
            {...register("email")}
            placeholder="Your Email"
            className="w-full p-3 border rounded"
          />
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        <div>
          <textarea
            {...register("message")}
            placeholder="Your Message"
            className="w-full p-3 border rounded h-32"
          />
          <p className="text-red-500 text-sm">{errors.message?.message}</p>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-3 rounded hover:bg-blue-800 transition"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
}

export default Contact;
