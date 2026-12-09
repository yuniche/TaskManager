import React, { useState } from 'react'
import "./Search.css"
import Input from '../Input/Input'

const Search = (props) => {
    const {}=props

    const [text, setText] = useState('')

  return (
    <Input 
    name="search"
    placeholder="Поиск..."
    value={text}
    onChange={(e) => setText(e.current.value)}
    />
  )
}

export default Search