import MainUsers from "../pages/MainUsers";
import { editUserRouter } from "./editUserRouter";
import { usersRouter } from "./usersRouter";

 export const mainUsersRouter = [
    {
        path: "users",
        element: <MainUsers />,
        children:[
            ...usersRouter,
            ...editUserRouter
        ]
    }
 ]