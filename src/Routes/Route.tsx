import FormTemplate from "@/Components/Form/FormTemplate";
import GlobalLayout from "@/Layout/GlobalLayout";
import { useRoutes } from "react-router";

const Route = () => {
  return useRoutes([
    {
      path: "/",
      element: <GlobalLayout />,
      children: [
        {
          index: true,
          element: <FormTemplate />,
        },
      ],
    },
  ]);
};

export default Route;
