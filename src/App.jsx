import { useEffect, useState } from 'react';
import './App.css';
import { useDispatch,useSelector } from 'react-redux';
import {getAllTodos,addTodos} from '../src/store/todoReducer.js';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  const {data: todos} = useSelector(state => state.todos);
  const [inputValue ,setInputValue] = useState('');
  const [errors, setErrors] = useState('');


  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllTodos())
  },[]);

  const handleClickAdd = () => {
    if (!inputValue.trim()) {
      setErrors('Поле має бути заповненим!');
      return;
    }

    dispatch(addTodos(inputValue));
    setInputValue('');
    setErrors('');
  }

  return (
    <>
     <h2>Todo List</h2>
     {!todos.length && <span>Поки немає пунктів списку справ</span>}

     <div className='input-group mb-3'>
      <label > 
        <input type="text" 
          className={`form-control ${errors ? 'is-invalid' : ''}`}
          aria-label="Recipient’s username" 
          aria-describedby="button-addon2"
          value={inputValue} 
          placeholder='Введіть пункти справ' 
          onChange={(e) => { setInputValue(e.target.value);
            if (errors)  setErrors('');
          }}
        />
      </label>
      
      <button type="button" className='btn btn-outline-secondary' onClick={handleClickAdd}>Save</button>
      </div>
      {errors && <div className='error'>{errors}</div>}
      <div>
        <ul className='list-group list-group-flush'>
          {todos.map(item => <li className='list-group-item' key={item.id}>
            <input class="form-check-input me-1" type="checkbox" value="" id="secondCheckbox" />
            <label class="form-check-label" for="secondCheckbox">{item.title || item}</label>
          </li>)}
        
        </ul>
      </div>
    </>
  )
}

export default App
