import { createHashRouter } from "react-router-dom";
import App from "./App";
import { mainProductsRouter } from "./Modules/Products/routes/mainProductsRouter";
import { categoriesRouter } from "./Modules/Categories/routes/categoreisRouter";
import { mainCommentsRouter } from "./Modules/Comments/routes/mainCommentsRouter";
import { mainContactRouter } from "./Modules/Contact/routes/mainContactRouter";
import { logInRouter } from "./pages/Authentication/routes/logInRouter";
import { mainUsersRouter } from "./Modules/users/routes/mainUsersRouter";
import { socialRouter } from "./Modules/socialLinks/routes/socialRouter";
import { dashboardRouter } from "./pages/dashboard/routes/dashboardRouter";


export const router = createHashRouter ([
    {
      path: "/main",
      element: <App />,
      children:[
        ...dashboardRouter,
        ...categoriesRouter,
        ...mainProductsRouter,
        ...mainCommentsRouter,
        ...mainContactRouter,
        ...mainUsersRouter,
        ...socialRouter
      ]
    },
    ...logInRouter
  ]);