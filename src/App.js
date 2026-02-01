import './App.css';
import { lazy, Suspense, useState } from 'react';
import TodoList from './components/UI/todo';
import { Route, Routes } from 'react-router-dom';
import UserList from './components/UI/userList';
import Parent from './components/UI/callback/Parent';
import InputFocus from './components/UI/ref';
import CreateProfile from './components/UI/Forms/createProfile';  
const Chart = lazy(()=> import('./components/UI/Chart/analytics')) 
const LineChar = lazy(()=> import('./components/UI/Chart/Line'))

function App() {
  return (
    <div style={{marginTop:"50px", justifyContent:"center", alignItems:"center", display:"flex"}}>
      <Suspense fallback ={<p>Loading...</p>}>
      <Routes>
     <Route path='/' element={<TodoList/>}></Route>
      <Route path='/userList' element={<UserList/>}></Route>
      <Route path='/Parent' element ={<Parent/>}></Route>
      <Route path='/ref' element ={<InputFocus/>}></Route>
      <Route path='/profile' element={<CreateProfile/>} ></Route>
     
      <Route path='/Chart' element={<Chart/>} ></Route>
      <Route path='/LineChart' element={<LineChar/>} ></Route>
      </Routes>
       </Suspense>

    </div>
  );
}

export default App;
