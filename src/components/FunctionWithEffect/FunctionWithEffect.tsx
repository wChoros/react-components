import {useEffect, useState} from "react";

export default function FunctionWithEffect({a}: {a: boolean}) {
  useEffect(() => {
    console.log('useEffect')

    return () => {
      console.log('Czyszczenie po useEffect')
    }
  }, [a])

  return <>Tu jest komponent funkcyjny</>

}
