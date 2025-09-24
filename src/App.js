import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './view/Login';
import SignIn from './view/Sign-in';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<SignIn />}></Route>
        <Route path='/login' element={<Login />}></Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;