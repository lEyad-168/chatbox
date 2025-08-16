import './input.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home';
import Service from './pages/Service';
import Login,{action as LoginAction}from './pages/Login';
import Signup,{action as SignupAction} from './pages/Signup';
import HomeChat from './pages/HomeChat';
import Info from './pages/Info';
import Settings from './pages/Settings';
import NotFoundPage from './pages/404Page';

import Root,{loader as loadingAction} from './pages/Root';
import Search from './pages/Search';

const router = createBrowserRouter([
  { path:'*', element: <NotFoundPage/> },
  { path: "/", element: <Home/> },
  { path:'service', element: <Service/> },
  { path:'login', element: <Login/>, action: LoginAction },
  { path:'signup', element: <Signup/>, action: SignupAction },
  { path: 'app', element: <Root/>, loader: loadingAction, 
    children:[
      { path:'message', element: <HomeChat/> },
      { path:'dashboard', element: <Info/> },
      { path:"settings", element: <Settings/> },
      { path:"search", element: <Search/> }
    ]
  }
]);

function App() {
  return (<RouterProvider router={router} />);
}

export default App;