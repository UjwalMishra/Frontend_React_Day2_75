import { RouterProvider } from "react-router";
import { SocketProvider } from "./context/SocketContext";
import { TaskProvider } from "./context/TaskContext";
import { router } from "./router";


const App = () => {
  return (
    <SocketProvider>
      <TaskProvider>
        <RouterProvider router={router} />
      </TaskProvider>
    </SocketProvider>
  );
};

export default App;
