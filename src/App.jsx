import { useState } from 'react'
import './App.css'
// import Student from './components/Student'

function App() {
  // const fruits = ['apple', 'banana', 'cherry', 'date']
  // const students = [
  //   {
  //     name: 'Abian',
  //     email: 'abian@gmail.com',
  //     profileImg: 'https://images.unsplash.com/photo-1719603785926-84d214438120?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: true
  //   },
  //   {
  //     name: 'Craig',
  //     email: 'craig@gmail.com',
  //     profileImg: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: false
  //   },
  //   {
  //     name: 'Hassan',
  //     email: 'hassan@gmail.com',
  //     profileImg: 'https://images.unsplash.com/photo-1542909168-6296a31d7689?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: false
  //   },
  //   {
  //     name: 'John',
  //     email: 'john@gmail.com',
  //     profileImg: 'https://images.unsplash.com/photo-1633625576932-348e73c45e82?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: true
  //   },
  //   {
  //     name: 'Mouad',
  //     email: 'mouad@gmail.com',
  //     profileImg: 'https://plus.unsplash.com/premium_photo-1723600929036-568760ef9925?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: true
  //   },
  //   {
  //     name: 'Sharon',
  //     email: 'sharon@gmail.com',
  //     profileImg: 'https://plus.unsplash.com/premium_photo-1682089894837-e01e5cb8e471?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: false
  //   },
  //   {
  //     name: 'Sonal',
  //     email: 'sonal@gmail.com',
  //     profileImg: 'https://images.unsplash.com/photo-1768247695735-e10baa73e917?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  //     hasGraduated: false
  //   }
  // ]

  // function handleClick() {
  //   console.log('This was clicked')
  // }

  // function test(number) {
  //   alert(number)
  // }

  let [count, setCount] = useState(0)

  function incrementCount() {
    setCount(count + 1)
  }

  function decrementCount() {
    setCount(count - 1)
  }

  function incrementCount5() {
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1)
  }

  return (
    <div>
      {/* <h1>Welcome to University Management System</h1>
      {students.map((student, index) => (
        <Student 
          key={index}
          name={student.name} 
          email={student.email}
          profileImg={student.profileImg}
          hasGraduated={student.hasGraduated}
        />
      ))} */}


      {/* <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul> */}

      {/* <button onClick={handleClick}>Click me</button>
      <button onClick={() => test(1)}>Test 1</button>
      <button onClick={() => test(2)}>Test 2</button> */}

      <h1>Counter: {count}</h1>
      <button onClick={incrementCount}>Increment</button>
      <button onClick={decrementCount}>Decrement</button>

      <button onClick={incrementCount5}>Increment 5</button>


      <p>{count}</p>

      <hr />

      <ul>
        <li>{count}</li>
      </ul>

      <h2>{count}</h2>

      <h3>{count}</h3>
    </div>
  )
}

export default App