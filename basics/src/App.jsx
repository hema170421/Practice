// import './App.css'
import React, { useState } from 'react'
import ClassState from './ClassState'
import List from './List'
import Example from './example'
import Func from './func'
import GreetingFunc from './FuncState'
import FuncState from './FuncState'
import Props from './props'
import Maps from './maps'
import Task from './task'
import Toggle from './toggle'
import Email from './email'
import FormData from './components/FormData'
import FormClass from './components/FormClass'
import Web from './components/web'
import Render from './components/Render'
import RenderFunc from './components/RenderFunc'
import Counter from './components/Count'
import FinalRen from './components/higher order comp/FinalRen'
import CounterComp from './components/higher order comp/CounterComp'

import { UserProvider } from './components/context/UseContext'
import ContextA from './components/context/ContextA'
import Networkcalls from './components/http request/NetworkCalls'
import Ref from './components/Ref'
import Useeff from './components/Hooks/Useeff'
import Usesta from './components/Hooks/Usesta'


function App() {
  let [show, update] = useState(false)
  return (
    <>
      <div>
        {/* <Example />
        <Props name='Hema' location='tirupati' age='678' />
        <Func name="kothi" location="kadapa" age="90"/> 
        <ClassState/>
        <FuncState/>  */}
        {/* <GreetingFunc/> */} 
        {/* <List/> */}
        {/* <Maps/> */}
        {/* <Task/> */}
        {/* <Toggle/> */}
        {/* <Email/> */}
        {/* <FormData/> */}
        {/* <FormClass/> */}
        {/* <Render movie='kingdom' hero='VD' />
        <RenderFunc  movie={()=> 'Sayiraa'} language={()=> 'Hindi'}/> */}
        {/* <Counter/> */}
        {/* <FinalRen render={(count,handler)=> <Counter count={count} handler={handler}/>}/> */}
        {/* <CounterComp/> */}
        {/* <Networkcalls/> */}
        {/* <Ref/> */}

        {/* <button onClick={() => {
        update(
          show == false ? true : false
        )
      }}>Show</button>
       
        {show == true &&  <Useeff/>}  */}
        <Usesta/>

      </div>
    </>
  )
} 
export default App
