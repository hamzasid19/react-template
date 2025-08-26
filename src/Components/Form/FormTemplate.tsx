import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginFormSchema, type LoginFormType } from "@/Schema/FormSchema";
import Input from "../Global/Input";
import Button from "../Global/Button";

const FormTemplate = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormType>({ resolver: zodResolver(loginFormSchema) });

  const onSubmit = (data: LoginFormType) => {
    console.log(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        type="email"
        placeholderText="Enter your email"
        label="email"
        name="email"
        parentClasses="max-w-80"
        error={errors.email?.message}
        register={register("email")}
      />

      <Input
        type="password"
        placeholderText="Enter your password"
        label="password"
        name="password"
        parentClasses="max-w-80"
        error={errors.password?.message}
        register={register("password")}
      />

      <Button
        type="submit"
        variant="primary"
        btnText="Login"
        extraClasses="px-7.5 py-2.5"
      />
    </form>
  );
};

export default FormTemplate;
