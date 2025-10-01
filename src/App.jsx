import React, { useState,useEffect } from 'react'
import ThemeBtn from './components/ThemeBtn'
import Card from './components/Card'
import { ThemeProvider } from './context/Theme'

function App() {

const [themeMode,setThemeMode]= useState('light');

// new
  const lightTheme = () => {
    setThemeMode("light")
  }

  const darkTheme = () => {
    setThemeMode("dark")
  }

useEffect(() => {
  let root = document.querySelector('html');
  root.classList.remove("light","dark");
  root.classList.add(themeMode)

  
}, [themeMode])




  return (
    <>
    <ThemeProvider value={{themeMode,darkTheme,lightTheme}}>
<div className="flex flex-wrap min-h-screen items-center bg-white  dark:bg-gray-900 transition-colors duration-300">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn />
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                        <Card />
                    </div>
                </div>
            </div>
</ThemeProvider>
    </>
  )
}

export default App